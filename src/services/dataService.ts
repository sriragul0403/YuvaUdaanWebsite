import {
  collection,
  doc,
  addDoc,
  updateDoc,
  deleteDoc,
  setDoc,
  onSnapshot,
  query,
  orderBy,
  getDocs,
  where,
  serverTimestamp,
} from 'firebase/firestore';
import {
  signInWithEmailAndPassword,
  signOut as firebaseSignOut,
  onAuthStateChanged,
  User,
} from 'firebase/auth';
import { auth, db, isFirebaseConfigured } from '../config/firebase';
import { AppSettings, Registration } from '../types';
import { DEMO_SEED_REGISTRATIONS } from '../data/demoSeed';
import { EVENT_CONFIG, getContestByNumber } from '../data/contests';

const LOCAL_REG_KEY = 'yuva_udaan_2027_registrations';
const LOCAL_SETTINGS_KEY = 'yuva_udaan_2027_settings';
const LOCAL_AUTH_KEY = 'yuva_udaan_2027_organiser_session';

export const DEFAULT_SETTINGS: AppSettings = {
  registrationOpen: true,
  announcementBanner: '',
  registrationCloseDate: EVENT_CONFIG.registrationCloseISO,
};

export interface AuthUserLite {
  uid: string;
  email: string;
  isDemo?: boolean;
}

// Local reactive bus for demo mode
const regListeners = new Set<(items: Registration[]) => void>();
const settingsListeners = new Set<(settings: AppSettings) => void>();
const authListeners = new Set<(user: AuthUserLite | null) => void>();

function readLocalRegs(): Registration[] {
  try {
    const raw = localStorage.getItem(LOCAL_REG_KEY);
    if (!raw) {
      localStorage.setItem(LOCAL_REG_KEY, JSON.stringify(DEMO_SEED_REGISTRATIONS));
      return [...DEMO_SEED_REGISTRATIONS];
    }
    return JSON.parse(raw);
  } catch {
    return [...DEMO_SEED_REGISTRATIONS];
  }
}

function writeLocalRegs(items: Registration[]) {
  localStorage.setItem(LOCAL_REG_KEY, JSON.stringify(items));
  regListeners.forEach((cb) => cb(items));
}

function readLocalSettings(): AppSettings {
  try {
    const raw = localStorage.getItem(LOCAL_SETTINGS_KEY);
    if (!raw) return DEFAULT_SETTINGS;
    return { ...DEFAULT_SETTINGS, ...JSON.parse(raw) };
  } catch {
    return DEFAULT_SETTINGS;
  }
}

function writeLocalSettings(settings: AppSettings) {
  localStorage.setItem(LOCAL_SETTINGS_KEY, JSON.stringify(settings));
  settingsListeners.forEach((cb) => cb(settings));
}

export function deriveUniqueBranches(reg: Pick<Registration, 'leader' | 'members'>): string[] {
  const set = new Set<string>();
  if (reg.leader?.department) set.add(reg.leader.department);
  for (const m of reg.members || []) {
    if (m?.department) set.add(m.department);
  }
  return Array.from(set);
}

// Firestore rejects objects containing explicit `undefined` values.
function stripUndefined<T>(value: T): T {
  if (Array.isArray(value)) {
    return value.map((item) => stripUndefined(item)) as unknown as T;
  }
  if (value !== null && typeof value === 'object') {
    const out: Record<string, unknown> = {};
    for (const [k, v] of Object.entries(value as Record<string, unknown>)) {
      if (v !== undefined) {
        out[k] = stripUndefined(v);
      }
    }
    return out as T;
  }
  return value;
}

export function generateTeamId(contestCode: string, existingRegs: Registration[]): string {
  const prefix = `YU27-${contestCode.toUpperCase()}-`;
  let maxNum = 0;
  for (const r of existingRegs) {
    if (r.teamId && r.teamId.startsWith(prefix)) {
      const tail = parseInt(r.teamId.slice(prefix.length), 10);
      if (!Number.isNaN(tail) && tail > maxNum) maxNum = tail;
    }
  }
  return `${prefix}${String(maxNum + 1).padStart(3, '0')}`;
}

export function subscribeRegistrations(callback: (items: Registration[]) => void): () => void {
  if (isFirebaseConfigured && db) {
    const q = query(collection(db, 'registrations'), orderBy('createdAt', 'desc'));
    return onSnapshot(
      q,
      (snapshot) => {
        const items: Registration[] = snapshot.docs.map((d) => {
          const data = d.data() as Record<string, unknown>;
          const createdRaw = data.createdAt as { toDate?: () => Date } | string | undefined;
          const createdAt =
            typeof createdRaw === 'string'
              ? createdRaw
              : createdRaw?.toDate
              ? createdRaw.toDate().toISOString()
              : new Date().toISOString();
          return {
            ...(data as Omit<Registration, 'id' | 'createdAt'>),
            id: d.id,
            createdAt,
          };
        });
        callback(items);
      },
      (err) => {
        console.error('[Firestore] registrations subscription error:', err);
        callback([]);
      }
    );
  }

  regListeners.add(callback);
  callback(readLocalRegs());
  const onStorage = (e: StorageEvent) => {
    if (e.key === LOCAL_REG_KEY) callback(readLocalRegs());
  };
  window.addEventListener('storage', onStorage);
  return () => {
    regListeners.delete(callback);
    window.removeEventListener('storage', onStorage);
  };
}

export function subscribeSettings(callback: (settings: AppSettings) => void): () => void {
  if (isFirebaseConfigured && db) {
    const ref = doc(db, 'settings', 'event');
    return onSnapshot(
      ref,
      (snap) => {
        if (snap.exists()) {
          callback({ ...DEFAULT_SETTINGS, ...(snap.data() as Partial<AppSettings>) });
        } else {
          callback(DEFAULT_SETTINGS);
        }
      },
      (err) => {
        console.error('[Firestore] settings subscription error:', err);
        callback(DEFAULT_SETTINGS);
      }
    );
  }

  settingsListeners.add(callback);
  callback(readLocalSettings());
  const onStorage = (e: StorageEvent) => {
    if (e.key === LOCAL_SETTINGS_KEY) callback(readLocalSettings());
  };
  window.addEventListener('storage', onStorage);
  return () => {
    settingsListeners.delete(callback);
    window.removeEventListener('storage', onStorage);
  };
}

function withTimeout<T>(promise: Promise<T>, ms: number, message: string): Promise<T> {
  return new Promise<T>((resolve, reject) => {
    const timer = window.setTimeout(() => reject(new Error(message)), ms);
    promise.then(
      (val) => {
        window.clearTimeout(timer);
        resolve(val);
      },
      (err) => {
        window.clearTimeout(timer);
        reject(err);
      }
    );
  });
}

export async function createRegistration(
  payload: Omit<Registration, 'id' | 'teamId' | 'createdAt' | 'branches'>,
  existingRegistrations: Registration[]
): Promise<Registration> {
  const contest = getContestByNumber(payload.primaryContest);
  const contestCode = payload.contestCode || contest?.code || 'YU';
  const branches = deriveUniqueBranches(payload);
  const nowISO = new Date().toISOString();

  // Fetch ALL active registrations from Firestore to enforce global duplicate checks & slot caps
  let allActiveRegs = existingRegistrations.filter((r) => r.status !== 'Disqualified');
  let contestScopedRegs = allActiveRegs.filter((r) => r.primaryContest === payload.primaryContest);
  if (isFirebaseConfigured && db) {
    const snap = await withTimeout(
      getDocs(collection(db, 'registrations')),
      15000,
      'Could not reach the registration database. Please check your internet connection and try again.'
    );
    const allDocs = snap.docs.map((d) => ({
      id: d.id,
      ...(d.data() as Omit<Registration, 'id'>),
    }));
    allActiveRegs = allDocs.filter((r) => r.status !== 'Disqualified');
    contestScopedRegs = allDocs.filter((r) => r.primaryContest === payload.primaryContest);
  }

  // Validate formats (10-digit phone, 12-digit register numbers)
  const normPhone = (p?: string) => (p || '').replace(/\D/g, '');
  const normReg = (r?: string) => (r || '').replace(/\D/g, '');
  const normEmail = (e?: string) => (e || '').trim().toLowerCase();

  const leaderPhone = normPhone(payload.leader.phone);
  if (!/^\d{10}$/.test(leaderPhone)) {
    throw new Error('Leader mobile number must be exactly 10 digits.');
  }
  const leaderReg = normReg(payload.leader.registerNumber);
  if (!/^\d{12}$/.test(leaderReg)) {
    throw new Error('Leader register number must be exactly 12 digits.');
  }
  const leaderEmail = normEmail(payload.leader.email);

  // Within-team duplicate register numbers
  const incomingRegs = [leaderReg, ...(payload.members || []).map((m) => normReg(m.registerNumber))];
  const seenRegs = new Set<string>();
  for (const reg of incomingRegs) {
    if (!/^\d{12}$/.test(reg)) {
      throw new Error(`Register number "${reg}" must be exactly 12 digits.`);
    }
    if (seenRegs.has(reg)) {
      throw new Error(`Duplicate register number ${reg} found inside the same team.`);
    }
    seenRegs.add(reg);
  }

  // Cross-registration duplicate checks (Register Numbers, Mobile Number, Email)
  for (const existing of allActiveRegs) {
    const exRegs = [
      normReg(existing.leader?.registerNumber),
      ...(existing.members || []).map((m) => normReg(m.registerNumber)),
    ];
    for (const reg of incomingRegs) {
      if (reg && exRegs.includes(reg)) {
        throw new Error(
          `Register number ${reg} is already registered in team ${existing.teamId} (${existing.teamName}).`
        );
      }
    }
    if (leaderPhone && normPhone(existing.leader?.phone) === leaderPhone) {
      throw new Error(
        `Mobile number ${leaderPhone} is already registered in team ${existing.teamId} (${existing.teamName}).`
      );
    }
    if (leaderEmail && leaderEmail !== 'spotentry@srmtrp.edu.in' && normEmail(existing.leader?.email) === leaderEmail) {
      throw new Error(
        `Email "${payload.leader.email}" is already registered in team ${existing.teamId} (${existing.teamName}).`
      );
    }
  }

  const currentList = contestScopedRegs;

  // Contest 9 slot cap check (60 teams)
  if (contest?.slotCap) {
    const activeCount = currentList.filter(
      (r) => r.primaryContest === contest.number && r.status !== 'Disqualified'
    ).length;
    if (activeCount >= contest.slotCap) {
      throw new Error(`Sorry! ${contest.title} has reached its maximum limit of ${contest.slotCap} teams.`);
    }
  }

  // Contest 11 problem statement cap check (4 teams per statement)
  if (payload.primaryContest === 11 && payload.problemStatementId) {
    const stmtCount = currentList.filter(
      (r) =>
        r.primaryContest === 11 &&
        r.problemStatementId === payload.problemStatementId &&
        r.status !== 'Disqualified'
    ).length;
    if (stmtCount >= 4) {
      throw new Error(
        `Problem Statement ${payload.problemStatementId} is now FULL (4/4). Please pick another statement.`
      );
    }
  }

  // Contest 1 community cap check (3 teams per community)
  if (payload.primaryContest === 1 && payload.contestSpecificData?.communityName) {
    const norm = payload.contestSpecificData.communityName.trim().toLowerCase();
    const commCount = currentList.filter(
      (r) =>
        r.primaryContest === 1 &&
        r.status !== 'Disqualified' &&
        (r.contestSpecificData?.communityName || '').trim().toLowerCase() === norm
    ).length;
    if (commCount >= 3) {
      throw new Error(
        `Community "${payload.contestSpecificData.communityName}" already has the maximum 3 registered teams.`
      );
    }
  }

  const teamId = generateTeamId(contestCode, currentList);
  const fullRecord: Registration = {
    ...payload,
    teamId,
    contestCode,
    branches,
    createdAt: nowISO,
  };

  if (isFirebaseConfigured && db) {
    const cleanPayload = stripUndefined({
      ...fullRecord,
      createdAtISO: nowISO,
    });
    const docRef = await withTimeout(
      addDoc(collection(db, 'registrations'), {
        ...cleanPayload,
        createdAt: serverTimestamp(),
      }),
      15000,
      'Registration submission timed out. Please try again in a moment.'
    );
    return { ...fullRecord, id: docRef.id };
  }

  const localItems = readLocalRegs();
  const withId: Registration = { ...fullRecord, id: `local-${Date.now()}-${Math.random().toString(36).slice(2, 6)}` };
  writeLocalRegs([withId, ...localItems]);
  return withId;
}

export async function updateRegistration(id: string, updates: Partial<Registration>): Promise<void> {
  const patch: Record<string, unknown> = { ...updates };
  if (updates.leader && updates.members) {
    patch.branches = deriveUniqueBranches({ leader: updates.leader, members: updates.members });
  }
  delete patch.id;

  if (isFirebaseConfigured && db) {
    await updateDoc(doc(db, 'registrations', id), stripUndefined(patch));
    return;
  }

  const list = readLocalRegs();
  const updated = list.map((r) => (r.id === id ? { ...r, ...(patch as Partial<Registration>) } : r));
  writeLocalRegs(updated);
}

export async function deleteRegistration(id: string): Promise<void> {
  if (isFirebaseConfigured && db) {
    await deleteDoc(doc(db, 'registrations', id));
    return;
  }

  const list = readLocalRegs().filter((r) => r.id !== id);
  writeLocalRegs(list);
}

export async function updateSettings(partial: Partial<AppSettings>): Promise<void> {
  const merged = { ...partial, updatedAt: new Date().toISOString() };
  if (isFirebaseConfigured && db) {
    await setDoc(doc(db, 'settings', 'event'), merged, { merge: true });
    return;
  }
  writeLocalSettings({ ...readLocalSettings(), ...merged });
}

export function subscribeAuth(callback: (user: AuthUserLite | null) => void): () => void {
  authListeners.add(callback);

  const raw = sessionStorage.getItem(LOCAL_AUTH_KEY);
  if (raw) {
    try {
      callback(JSON.parse(raw));
    } catch {
      sessionStorage.removeItem(LOCAL_AUTH_KEY);
      callback(null);
    }
  } else if (isFirebaseConfigured && auth) {
    return onAuthStateChanged(auth, (fbUser: User | null) => {
      if (fbUser) {
        callback({ uid: fbUser.uid, email: fbUser.email || 'organiser', isDemo: false });
      } else {
        const sessionRaw = sessionStorage.getItem(LOCAL_AUTH_KEY);
        callback(sessionRaw ? JSON.parse(sessionRaw) : null);
      }
    });
  } else {
    callback(null);
  }

  return () => {
    authListeners.delete(callback);
  };
}

const ORGANISER_LOCK_KEY = 'yuva_udaan_2027_organiser_lock';
const MAX_PIN_ATTEMPTS = 5;
const LOCKOUT_MS = 15 * 60 * 1000;

async function sha256Hex(input: string): Promise<string> {
  const bytes = new TextEncoder().encode(input);
  const hashBuf = await crypto.subtle.digest('SHA-256', bytes);
  return Array.from(new Uint8Array(hashBuf))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

function timingSafeEqual(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) {
    diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  }
  return diff === 0;
}

export async function signInOrganiserWithPin(pin: string): Promise<AuthUserLite> {
  const expectedSalt = String(import.meta.env.VITE_ORGANISER_PIN_SALT || '').trim();
  const expectedHash = String(import.meta.env.VITE_ORGANISER_PIN_HASH || '').trim().toLowerCase();
  if (!expectedSalt || !expectedHash) {
    throw new Error('Organiser PIN is not configured yet.');
  }

  // Check rate-limit lockout
  let lockState = { attempts: 0, lockedUntil: 0 };
  try {
    const raw = localStorage.getItem(ORGANISER_LOCK_KEY);
    if (raw) lockState = { ...lockState, ...JSON.parse(raw) };
  } catch {
    // ignore storage errors
  }

  const now = Date.now();
  if (lockState.lockedUntil > now) {
    const minsLeft = Math.ceil((lockState.lockedUntil - now) / 60000);
    throw new Error(`Too many wrong attempts. Try again in ${minsLeft} min.`);
  }

  const actualHash = await sha256Hex(`${expectedSalt}:${pin.trim()}`);
  if (!timingSafeEqual(actualHash, expectedHash)) {
    const nextAttempts = (lockState.lockedUntil && lockState.lockedUntil <= now ? 0 : lockState.attempts) + 1;
    if (nextAttempts >= MAX_PIN_ATTEMPTS) {
      localStorage.setItem(
        ORGANISER_LOCK_KEY,
        JSON.stringify({ attempts: 0, lockedUntil: now + LOCKOUT_MS })
      );
      throw new Error('Too many wrong attempts. Locked for 15 minutes.');
    }
    localStorage.setItem(
      ORGANISER_LOCK_KEY,
      JSON.stringify({ attempts: nextAttempts, lockedUntil: 0 })
    );
    const remaining = MAX_PIN_ATTEMPTS - nextAttempts;
    throw new Error(`Incorrect PIN. ${remaining} attempt${remaining === 1 ? '' : 's'} remaining.`);
  }

  // Clear lockout on success
  localStorage.removeItem(ORGANISER_LOCK_KEY);

  const user: AuthUserLite = {
    uid: 'organiser-pin',
    email: 'Organiser',
    isDemo: !isFirebaseConfigured,
  };
  sessionStorage.setItem(LOCAL_AUTH_KEY, JSON.stringify(user));
  authListeners.forEach((cb) => cb(user));
  return user;
}

export async function signInAdmin(email: string, password: string): Promise<AuthUserLite> {
  if (isFirebaseConfigured && auth) {
    const cred = await signInWithEmailAndPassword(auth, email.trim(), password);
    return { uid: cred.user.uid, email: cred.user.email || email, isDemo: false };
  }

  // Local preview mode only (when Firebase env keys are not set yet)
  if (email.trim().toLowerCase() === 'admin@srmtrp.edu' && password === 'Yuva2027!') {
    const user: AuthUserLite = { uid: 'demo-admin', email: 'admin@srmtrp.edu', isDemo: true };
    sessionStorage.setItem(LOCAL_AUTH_KEY, JSON.stringify(user));
    authListeners.forEach((cb) => cb(user));
    return user;
  }
  throw new Error('Invalid credentials. In demo preview mode use admin@srmtrp.edu / Yuva2027!');
}

export async function signOutAdmin(): Promise<void> {
  sessionStorage.removeItem(LOCAL_AUTH_KEY);
  if (isFirebaseConfigured && auth) {
    try {
      await firebaseSignOut(auth);
    } catch {
      // ignore if signed in via PIN session only
    }
  }
  authListeners.forEach((cb) => cb(null));
}

export function resetDemoData(): void {
  if (!isFirebaseConfigured) {
    writeLocalRegs([...DEMO_SEED_REGISTRATIONS]);
    writeLocalSettings(DEFAULT_SETTINGS);
  }
}
