import { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  Plus,
  Trash2,
  Lock,
  GitBranch,
  AlertTriangle,
  Sparkles,
  Home,
  Users,
  FileCheck2,
  Award,
  ClipboardList,
} from 'lucide-react';
import {
  ADDON_CONTESTS,
  EVENT_CONFIG,
  FASHION_THEMES,
  KALA_SUB_EVENTS,
  PRIMARY_CONTESTS,
  getContestByNumber,
} from '../data/contests';
import {
  CAMPUS_PLACES,
  COMMUNITY_TYPES,
  ContestSpecificData,
  DEPARTMENTS,
  PRICE_RANGES,
  PRODUCT_CATEGORIES,
  Registration,
  TeamLeader,
  TeamMember,
  WASTE_CATEGORIES,
  YEARS,
} from '../types';
import { DynamicIcon } from '../components/ContestIcon';
import { TalentPassportCard } from '../components/TalentPassportCard';
import { useApp } from '../context/AppContext';
import { createRegistration, deriveUniqueBranches } from '../services/dataService';

const STEPS = [
  { num: 1, title: 'Choose Contest', icon: Award },
  { num: 2, title: 'Contest Details', icon: ClipboardList },
  { num: 3, title: 'Team Info', icon: Users },
  { num: 4, title: 'Review & Submit', icon: FileCheck2 },
  { num: 5, title: 'Talent Passport', icon: Sparkles },
];

const EMPTY_LEADER: TeamLeader = {
  fullName: '',
  registerNumber: '',
  department: '',
  year: '',
  email: '',
  phone: '',
};

const EMPTY_MEMBER = (): TeamMember => ({
  fullName: '',
  registerNumber: '',
  department: '',
  year: '',
});

export function RegisterPage() {
  const [searchParams] = useSearchParams();
  const {
    registrations,
    settings,
    getContestTeamCount,
    getProblemStatementCount,
    getCommunityCount,
    showToast,
  } = useApp();

  const [step, setStep] = useState(1);
  const [direction, setDirection] = useState(1);
  const [primaryContest, setPrimaryContest] = useState<number | null>(null);
  const [addOnContests, setAddOnContests] = useState<number[]>([]);
  const [problemStatementId, setProblemStatementId] = useState('');
  const [specificData, setSpecificData] = useState<ContestSpecificData>({});
  const [teamName, setTeamName] = useState('');
  const [leader, setLeader] = useState<TeamLeader>(EMPTY_LEADER);
  const [members, setMembers] = useState<TeamMember[]>([]);
  const [agreed, setAgreed] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [completedReg, setCompletedReg] = useState<Registration | null>(null);

  // Pre-select contest/problem from query params (e.g. from Contest Detail Modal or Problem Bank)
  useEffect(() => {
    const cParam = Number(searchParams.get('contest'));
    const pParam = searchParams.get('problem');
    if (cParam) {
      const c = getContestByNumber(cParam);
      if (c?.type === 'primary') {
        setPrimaryContest(c.number);
      } else if (c?.type === 'addon') {
        setAddOnContests([c.number]);
      }
    }
    if (pParam) {
      setProblemStatementId(pParam);
    }
  }, [searchParams]);

  const selectedContest = primaryContest ? getContestByNumber(primaryContest) : undefined;

  // Keep dynamic member rows inside min/max bounds whenever contest changes
  useEffect(() => {
    if (!selectedContest) return;
    const minExtra = Math.max(0, selectedContest.minTeamSize - 1);
    const maxExtra = Math.max(0, selectedContest.maxTeamSize - 1);
    setMembers((prev) => {
      if (prev.length < minExtra) {
        return [...prev, ...Array.from({ length: minExtra - prev.length }, EMPTY_MEMBER)];
      }
      if (prev.length > maxExtra) {
        return prev.slice(0, maxExtra);
      }
      return prev;
    });
  }, [selectedContest?.number]); // eslint-disable-line react-hooks/exhaustive-deps

  const uniqueBranches = useMemo(
    () => deriveUniqueBranches({ leader, members }),
    [leader, members]
  );

  const communityTakenCount = useMemo(
    () =>
      primaryContest === 1 && specificData.communityName
        ? getCommunityCount(specificData.communityName)
        : 0,
    [primaryContest, specificData.communityName, getCommunityCount]
  );

  // Build real-time duplicate lookup maps across ALL active registrations
  const existingLookup = useMemo(() => {
    const regNos = new Map<string, { teamId: string; teamName: string }>();
    const phones = new Map<string, { teamId: string; teamName: string }>();
    const emails = new Map<string, { teamId: string; teamName: string }>();

    for (const r of registrations) {
      if (r.status === 'Disqualified') continue;
      const meta = { teamId: r.teamId, teamName: r.teamName };
      const lReg = (r.leader?.registerNumber || '').replace(/\D/g, '');
      if (lReg) regNos.set(lReg, meta);
      for (const m of r.members || []) {
        const mReg = (m.registerNumber || '').replace(/\D/g, '');
        if (mReg) regNos.set(mReg, meta);
      }
      const lPhone = (r.leader?.phone || '').replace(/\D/g, '');
      if (lPhone) phones.set(lPhone, meta);
      const lEmail = (r.leader?.email || '').trim().toLowerCase();
      if (lEmail && lEmail !== 'spotentry@srmtrp.edu.in') emails.set(lEmail, meta);
    }
    return { regNos, phones, emails };
  }, [registrations]);

  // Helper: sanitize strictly to digits + max length
  const onlyDigits = (val: string, maxLen: number) => val.replace(/\D/g, '').slice(0, maxLen);

  // Count occurrences inside current form to catch intra-team duplicates
  const inTeamRegCounts = useMemo(() => {
    const map = new Map<string, number>();
    const all = [leader.registerNumber, ...members.map((m) => m.registerNumber)];
    for (const raw of all) {
      const clean = (raw || '').replace(/\D/g, '');
      if (!clean) continue;
      map.set(clean, (map.get(clean) || 0) + 1);
    }
    return map;
  }, [leader.registerNumber, members]);

  const getRegNoError = (raw: string): string => {
    const clean = (raw || '').replace(/\D/g, '');
    if (!clean) return '';
    if (clean.length < 12) return `Must be exactly 12 digits (${clean.length}/12).`;
    if ((inTeamRegCounts.get(clean) || 0) > 1) {
      return 'Duplicate inside this team — each member needs a unique register number.';
    }
    const existing = existingLookup.regNos.get(clean);
    if (existing) {
      return `Already registered in ${existing.teamId} (${existing.teamName}).`;
    }
    return '';
  };

  const getPhoneError = (raw: string, checkDuplicate = true): string => {
    const clean = (raw || '').replace(/\D/g, '');
    if (!clean) return '';
    if (clean.length < 10) return `Must be exactly 10 digits (${clean.length}/10).`;
    if (checkDuplicate) {
      const existing = existingLookup.phones.get(clean);
      if (existing) {
        return `Already registered in ${existing.teamId} (${existing.teamName}).`;
      }
    }
    return '';
  };

  const getEmailError = (raw: string): string => {
    const clean = (raw || '').trim().toLowerCase();
    if (!clean) return '';
    if (!/^\S+@\S+\.\S+$/.test(clean)) return 'Enter a valid email address.';
    const existing = existingLookup.emails.get(clean);
    if (existing) {
      return `Already registered in ${existing.teamId} (${existing.teamName}).`;
    }
    return '';
  };

  const leaderRegError = getRegNoError(leader.registerNumber);
  const leaderEmailError = getEmailError(leader.email);
  const leaderPhoneError = getPhoneError(leader.phone, true);
  const contactPhoneError = getPhoneError(specificData.contactPersonPhone || '', false);

  // Single-select optional add-on (0 or 1 only) — also clears stale fields from previous add-on
  const toggleAddOn = (num: number) => {
    setAddOnContests((prev) => {
      const next = prev.includes(num) ? [] : [num];
      setSpecificData((sd) => {
        const cleaned = { ...sd };
        if (!next.includes(2)) {
          delete cleaned.stallName;
          delete cleaned.productCategory;
          delete cleaned.priceRange;
          delete cleaned.lyricsCornerSlot;
        }
        if (!next.includes(7)) {
          delete cleaned.wasteCategory;
          delete cleaned.wasteMaterialNote;
        }
        if (!next.includes(10)) {
          delete cleaned.subEvent;
        }
        return cleaned;
      });
      return next;
    });
  };

  const updateSpecific = <K extends keyof ContestSpecificData>(
    key: K,
    val: ContestSpecificData[K]
  ) => {
    setSpecificData((prev) => ({ ...prev, [key]: val }));
  };

  const updateMember = (idx: number, field: keyof TeamMember, val: string) => {
    setMembers((prev) => prev.map((m, i) => (i === idx ? { ...m, [field]: val } : m)));
  };

  const addMember = () => {
    if (!selectedContest) return;
    const maxExtra = selectedContest.maxTeamSize - 1;
    if (members.length < maxExtra) {
      setMembers((prev) => [...prev, EMPTY_MEMBER()]);
    }
  };

  const removeMember = (idx: number) => {
    if (!selectedContest) return;
    const minExtra = selectedContest.minTeamSize - 1;
    if (members.length > minExtra) {
      setMembers((prev) => prev.filter((_, i) => i !== idx));
    }
  };

// Exact Official Rule Book time-clash checker (Primary vs Add-On)
function getScheduleClash(
  primaryNum: number | null,
  addOnNum: number | null,
  subEvent?: string
): { hasClash: boolean; reason: string } {
  if (!primaryNum || !addOnNum) return { hasClash: false, reason: '' };
  const primary = getContestByNumber(primaryNum);
  const pName = primary ? `Contest ${primary.number} (${primary.shortTitle})` : `Contest ${primaryNum}`;
  const pWindow = primaryNum === 8 ? '11:00 AM–2:00 PM' : '11:00 AM–1:00 PM';

  if (addOnNum === 7) {
    return {
      hasClash: true,
      reason: `Time clash: Waste-to-Wonder builds on the spot from 11:00 AM–12:30 PM (judging 12:30–1:00 PM), which overlaps ${pName} (${pWindow}).`,
    };
  }

  if (addOnNum === 2) {
    return {
      hasClash: true,
      reason: `Time clash: Yuva Bazaar stalls run from 11:00 AM–4:00 PM, which overlaps ${pName} (${pWindow} & Finals 2:00–3:30 PM).`,
    };
  }

  if (addOnNum === 10 && subEvent) {
    const morningClash = [
      'Yuva Sansad (teams of 10)',
      'Vivekananda Voice (3-minute speech)',
      'Painting and Live Sketching (60 minutes)',
    ];
    if (morningClash.includes(subEvent)) {
      return {
        hasClash: true,
        reason: `Time clash: "${subEvent}" runs 11:00 AM–1:00 PM, which overlaps ${pName} (${pWindow}). Pick a clash-free item (60-Second Reel, 3-minute Short Film, or Photography Wall).`,
      };
    }
    if (subEvent === 'Nukkad Natak (8 minutes, up to 10 students)') {
      return {
        hasClash: true,
        reason: `Time clash: "Nukkad Natak" runs 2:00–3:30 PM, which overlaps ${pName} Finals (2:00–3:30 PM). Pick a clash-free item (60-Second Reel, 3-minute Short Film, or Photography Wall).`,
      };
    }
  }

  return { hasClash: false, reason: '' };
}

  // Step Validations
  const selectedAddOn = addOnContests.length === 1 ? addOnContests[0] : null;
  const step1Clash = useMemo(
    () => getScheduleClash(primaryContest, selectedAddOn),
    [primaryContest, selectedAddOn]
  );
  const step2Clash = useMemo(
    () => getScheduleClash(primaryContest, selectedAddOn, specificData.subEvent),
    [primaryContest, selectedAddOn, specificData.subEvent]
  );

  const step1Valid = useMemo(() => {
    if (!primaryContest) return false;
    const c = getContestByNumber(primaryContest);
    if (!c) return false;
    if (c.slotCap && getContestTeamCount(c.number) >= c.slotCap) return false;
    // Mandatory: must choose exactly 1 add-on contest
    if (addOnContests.length !== 1) return false;
    // Block proceeding when the chosen main + add-on contest timings clash
    if (step1Clash.hasClash) return false;
    return true;
  }, [primaryContest, addOnContests, getContestTeamCount, step1Clash.hasClash]);

  const step2Validation = useMemo(() => {
    if (!selectedContest) return { ok: false, msg: 'Select a primary contest first.' };

    if (selectedContest.number === 1) {
      if (!specificData.communityName?.trim()) return { ok: false, msg: 'Enter the community name.' };
      if (specificData.communityName.toLowerCase().includes('thathamangalam')) {
        return {
          ok: false,
          msg: 'Thathamangalam is reserved for Contest 11. Please pick another community or switch to Contest 11.',
        };
      }
      if (communityTakenCount >= 3) {
        return { ok: false, msg: 'This community already has 3/3 teams registered.' };
      }
      if (!specificData.communityType) return { ok: false, msg: 'Choose the community type.' };
      if (!specificData.contactPersonName?.trim() || !specificData.contactPersonPhone?.trim()) {
        return { ok: false, msg: 'Provide community contact person name and phone.' };
      }
      if (!/^\d{10}$/.test((specificData.contactPersonPhone || '').replace(/\D/g, ''))) {
        return { ok: false, msg: 'Contact Person Phone must be exactly 10 digits.' };
      }
    }

    if (selectedContest.problemStatements && selectedContest.problemStatements.length > 0) {
      if (!problemStatementId) {
        return { ok: false, msg: `Select a problem statement ID (${selectedContest.problemPrefix}).` };
      }
      const ps = selectedContest.problemStatements.find((p) => p.id === problemStatementId);
      if (ps?.maxTeams && getProblemStatementCount(ps.id) >= ps.maxTeams) {
        return { ok: false, msg: `${ps.id} is FULL (${ps.maxTeams}/${ps.maxTeams}). Pick another statement.` };
      }
      if (selectedContest.number === 4 && !specificData.preferredCampusPlace?.trim()) {
        return { ok: false, msg: 'Enter your preferred SRM TRP campus spot to audit.' };
      }
      if (selectedContest.number === 5 && problemStatementId === 'DS-6' && !specificData.ds6IdeaNote?.trim()) {
        return { ok: false, msg: 'Enter a short idea note for Open Track DS-6 (due 2 Jan 2027).' };
      }
    }

    if (selectedContest.number === 9 && !specificData.fashionTheme) {
      return { ok: false, msg: 'Select a sustainable runway theme.' };
    }

    if (addOnContests.includes(2)) {
      if (!specificData.stallName?.trim() || !specificData.productCategory || !specificData.priceRange?.trim()) {
        return { ok: false, msg: 'Complete Yuva Bazaar stall name, category, and price range.' };
      }
    }

    if (addOnContests.includes(7) && !specificData.wasteCategory) {
      return { ok: false, msg: 'Choose a category for Waste-to-Wonder.' };
    }

    if (addOnContests.includes(10) && !specificData.subEvent) {
      return { ok: false, msg: 'Select a sub-event for Yuva Sansad & Kala Utsav.' };
    }

    if (step2Clash.hasClash) {
      return { ok: false, msg: step2Clash.reason };
    }

    return { ok: true, msg: '' };
  }, [selectedContest, specificData, problemStatementId, addOnContests, communityTakenCount, getProblemStatementCount, step2Clash]);

  const step3Validation = useMemo(() => {
    if (!selectedContest) return { ok: false, msg: 'Select a contest.' };
    if (!teamName.trim()) return { ok: false, msg: 'Enter your Team Name.' };
    if (!leader.fullName.trim() || !leader.registerNumber.trim() || !leader.department || !leader.year) {
      return { ok: false, msg: 'Complete all required Team Leader fields.' };
    }
    if (!/^\d{12}$/.test(leader.registerNumber.replace(/\D/g, ''))) {
      return { ok: false, msg: 'Team Leader Register Number must be exactly 12 digits.' };
    }
    if (leaderRegError) {
      return { ok: false, msg: `Leader Register No: ${leaderRegError}` };
    }
    if (!/^\S+@\S+\.\S+$/.test(leader.email.trim())) {
      return { ok: false, msg: 'Enter a valid Team Leader Email ID.' };
    }
    if (leaderEmailError) {
      return { ok: false, msg: `Leader Email: ${leaderEmailError}` };
    }
    if (!/^\d{10}$/.test(leader.phone.replace(/\D/g, ''))) {
      return { ok: false, msg: 'Team Leader mobile number must be exactly 10 digits.' };
    }
    if (leaderPhoneError) {
      return { ok: false, msg: `Leader Mobile: ${leaderPhoneError}` };
    }
    const totalSize = 1 + members.length;
    if (totalSize < selectedContest.minTeamSize || totalSize > selectedContest.maxTeamSize) {
      return {
        ok: false,
        msg: `Team size must be ${selectedContest.minTeamSize}–${selectedContest.maxTeamSize} members (including leader).`,
      };
    }
    for (let i = 0; i < members.length; i++) {
      const m = members[i];
      if (!m.fullName.trim() || !m.registerNumber.trim() || !m.department || !m.year) {
        return { ok: false, msg: `Complete all fields for Member ${i + 2}.` };
      }
      if (!/^\d{12}$/.test(m.registerNumber.replace(/\D/g, ''))) {
        return { ok: false, msg: `Member ${i + 2} Register Number must be exactly 12 digits.` };
      }
      const mErr = getRegNoError(m.registerNumber);
      if (mErr) {
        return { ok: false, msg: `Member ${i + 2} Register No: ${mErr}` };
      }
    }
    if (selectedContest.crossBranchRequired && uniqueBranches.length < 2) {
      return {
        ok: false,
        msg: `Cross-branch required: Contest ${selectedContest.number} needs members from at least 2 different departments.`,
      };
    }
    return { ok: true, msg: '' };
  }, [selectedContest, teamName, leader, members, uniqueBranches, leaderRegError, leaderEmailError, leaderPhoneError, inTeamRegCounts, existingLookup]);

  const goNext = () => {
    setErrorMsg('');
    if (step === 1 && !step1Valid) {
      setErrorMsg('Please select an available primary contest to continue.');
      return;
    }
    if (step === 2 && !step2Validation.ok) {
      setErrorMsg(step2Validation.msg);
      return;
    }
    if (step === 3 && !step3Validation.ok) {
      setErrorMsg(step3Validation.msg);
      return;
    }
    setDirection(1);
    setStep((s) => Math.min(5, s + 1));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const goBack = () => {
    setErrorMsg('');
    setDirection(-1);
    setStep((s) => Math.max(1, s - 1));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSubmit = async () => {
    if (!selectedContest || !agreed) {
      setErrorMsg('Please confirm the rules declaration checkbox before submitting.');
      return;
    }
    setSubmitting(true);
    setErrorMsg('');
    try {
      const saved = await createRegistration(
        {
          primaryContest: selectedContest.number,
          contestCode: selectedContest.code,
          addOnContests,
          problemStatementId: selectedContest.problemStatements ? problemStatementId : undefined,
          contestSpecificData: specificData,
          teamName: teamName.trim(),
          leader: { ...leader, fullName: leader.fullName.trim(), email: leader.email.trim(), phone: leader.phone.trim() },
          members: members.map((m) => ({ ...m, fullName: m.fullName.trim(), registerNumber: m.registerNumber.trim().toUpperCase() })),
          status: 'Confirmed',
        },
        registrations
      );
      setCompletedReg(saved);
      setDirection(1);
      setStep(5);
      showToast(`Registered! Team ID: ${saved.teamId}`, 'success');
      window.scrollTo({ top: 0, behavior: 'smooth' });

      // Celebration confetti burst!
      confetti({
        particleCount: 110,
        spread: 75,
        origin: { y: 0.6 },
        colors: ['#FFFFFF', '#71717A', '#F4F4F5', '#38BDF8', '#FFFFFF'],
      });
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Registration failed. Please retry.';
      setErrorMsg(msg);
      showToast(msg, 'error');
    } finally {
      setSubmitting(false);
    }
  };

  // Closed Gate
  if (!settings.registrationOpen && step !== 5) {
    return (
      <main className="relative z-10 mx-auto flex min-h-screen max-w-2xl items-center justify-center px-4 pt-28 pb-16">
        <div className="glass-card-strong w-full rounded-3xl p-8 text-center">
          <Lock className="mx-auto h-12 w-12 text-[#141414]" />
          <h1 className="mt-4 font-display text-3xl font-extrabold text-[#141414]">
            Registrations Are Closed
          </h1>
          <p className="mt-2 text-sm text-[#141414]">
            The online registration portal for Yuva Udaan 2027 is currently paused by the organizers.
            For spot-entry queries, contact the SDG Cell &amp; NCC helpdesk.
          </p>
          <Link to="/" className="btn-gold mt-6 inline-flex items-center gap-2 rounded-2xl px-6 py-3 text-sm">
            <Home className="h-4 w-4" /> Back to Home
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="relative z-10 mx-auto min-h-screen max-w-5xl px-4 pt-28 pb-20 sm:px-6">
      {/* Header */}
      <div className="mb-8 flex flex-col items-center text-center">
        <Link
          to="/"
          className="mb-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#6D6A63] transition hover:text-[#1F3FB0]"
        >
          <ArrowLeft className="h-3.5 w-3.5" /> Back to Event Home
        </Link>
        <h1 className="font-display text-3xl font-extrabold tracking-tight text-[#141414] sm:text-4xl">
          Team Registration <span className="text-gold-gradient">• Free (₹0)</span>
        </h1>
        <p className="mt-1.5 text-sm text-[#141414]">
          No student login needed. Finish all steps to unlock your QR Digital Talent Passport.
        </p>
      </div>

      {/* Glowing 5-Step Progress Bar */}
      <div className="glass-card mb-8 rounded-3xl p-4 sm:p-5">
        <div className="relative flex items-center justify-between">
          <div className="pointer-events-none absolute top-5 right-6 left-6 h-[3px] rounded-full bg-[#1F3FB0]/8" />
          <motion.div
            animate={{ width: `${((step - 1) / (STEPS.length - 1)) * 100}%` }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="pointer-events-none absolute top-5 left-6 h-[3px] max-w-[calc(100%-3rem)] rounded-full bg-[#1F3FB0] "
          />

          {STEPS.map((s) => {
            const done = step > s.num;
            const active = step === s.num;
            const Icon = s.icon;
            return (
              <div key={s.num} className="relative z-10 flex flex-col items-center">
                <div
                  className={`flex h-10 w-10 items-center justify-center rounded-full border-2 transition-all duration-300 ${
                    done
                      ? 'border-[#1F3FB0] bg-[#1F3FB0] text-[#0F172A] shadow-sm'
                      : active
                      ? 'border-[#1F3FB0] bg-[#1F3FB0] text-[#0F172A] shadow-md scale-110'
                      : 'border-[#141414]/20 bg-[#EDEBE6] text-[#6D6A63]'
                  }`}
                >
                  {done ? <Check className="h-5 w-5" /> : <Icon className="h-4 w-4" />}
                </div>
                <span
                  className={`mt-2 hidden text-[11px] font-semibold sm:block ${
                    active ? 'text-[#141414]' : done ? 'text-[#1F3FB0]' : 'text-[#6D6A63]'
                  }`}
                >
                  {s.title}
                </span>
              </div>
            );
          })}
        </div>
        <div className="mt-2 text-center text-xs font-semibold text-[#141414] sm:hidden">
          Step {step} of 5 — {STEPS[step - 1].title}
        </div>
      </div>

      {/* Step Content Container */}
      <AnimatePresence mode="wait" custom={direction}>
        <motion.div
          key={step}
          custom={direction}
          initial={{ opacity: 0, x: direction > 0 ? 48 : -48 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: direction > 0 ? -48 : 48 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="glass-card-strong rounded-3xl p-5 sm:p-8"
        >
          {/* STEP 1: CHOOSE YOUR CONTEST */}
          {step === 1 && (
            <div className="space-y-8">
              <div>
                <h2 className="font-display text-2xl font-extrabold text-[#141414]">
                  1. Pick Your Primary Contest <span className="text-[#141414]">*</span>
                </h2>
                <p className="mt-1 text-sm text-[#141414]">
                  Choose exactly <strong>one</strong> primary team contest. Contest 1 and Contest 11
                  cannot be combined.
                </p>

                <div className="mt-5 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                  {PRIMARY_CONTESTS.map((c) => {
                    const selected = primaryContest === c.number;
                    const regCount = getContestTeamCount(c.number);
                    const slotsLeft = c.slotCap ? Math.max(0, c.slotCap - regCount) : null;
                    const isFull = c.slotCap ? slotsLeft === 0 : false;

                    return (
                      <button
                        key={c.number}
                        type="button"
                        disabled={isFull}
                        onClick={() => {
                          setPrimaryContest(c.number);
                          setProblemStatementId('');
                        }}
                        className={`group relative flex flex-col rounded-2xl border p-4 text-left transition-all ${
                          isFull
                            ? 'cursor-not-allowed border-[#B83A26]/50 bg-[#FAF4F2] opacity-60'
                            : selected
                            ? 'border-[#1F3FB0] bg-[#1F3FB0]/8 shadow-md'
                            : 'border-[#141414]/15 bg-[#EDEBE6]/80 hover:border-[#1F3FB0]'
                        }`}
                      >
                        <div className="flex items-start justify-between gap-2">
                          <div className="flex items-center gap-3">
                            <div
                              className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#141414]/15 bg-[#EDEBE6]"
                              style={{ color: c.accentColor }}
                            >
                              <DynamicIcon name={c.icon} className="h-5 w-5" />
                            </div>
                            <div>
                              <div className="text-[10px] font-bold tracking-wider text-[#6D6A63] uppercase">
                                Contest {c.number} • {c.code}
                              </div>
                              <div className="font-display text-base font-bold text-[#141414]">
                                {c.title}
                              </div>
                            </div>
                          </div>

                          <div
                            className={`mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 ${
                              selected ? 'border-[#1F3FB0] bg-[#1F3FB0]' : 'border-slate-300'
                            }`}
                          >
                            {selected && <div className="h-2 w-2 rounded-full bg-[#EDEBE6]" />}
                          </div>
                        </div>

                        <p className="mt-2.5 text-xs text-[#141414]">{c.tagline}</p>

                        <div className="mt-3 flex flex-wrap items-center gap-2 text-[10px] font-semibold">
                          <span className="rounded-md bg-[#EDEBE6] px-2 py-0.5 text-[#141414]">
                            {c.minTeamSize}–{c.maxTeamSize} Members
                          </span>
                          {c.crossBranchRequired && (
                            <span className="inline-flex items-center gap-1 rounded-md bg-[#141414]/10 px-2 py-0.5 text-[#141414]">
                              <GitBranch className="h-3 w-3" /> ≥2 Branches
                            </span>
                          )}
                          {c.slotCap ? (
                            <span
                              className={`ml-auto rounded-full px-2.5 py-0.5 font-bold ${
                                isFull
                                  ? 'bg-[#FAF4F2] text-[#B83A26]'
                                  : 'bg-[#1F3FB0]/12 text-[#141414]'
                              }`}
                            >
                              {isFull ? 'FULL (60/60)' : `${slotsLeft} / ${c.slotCap} Slots Left`}
                            </span>
                          ) : (
                            <span className="ml-auto text-[#6D6A63]">{regCount} teams in</span>
                          )}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Second Contest Selection (Mandatory — Must Pick 1 Without Time Clash) */}
              <div className="border-t border-[#141414]/15 pt-6">
                <h3 className="font-display text-lg font-bold text-[#141414]">
                  2. Pick Your Second Contest <span className="text-[#B83A26]">*</span>{' '}
                  <span className="text-xs font-normal text-[#6D6A63]">
                    (Mandatory — Pick 1, no time clash)
                  </span>
                </h3>
                <p className="mt-1 text-xs text-[#1F3FB0]">
                  You <strong>must</strong> pick one contest from below whose timing does <strong>not</strong> clash with your first contest.
                </p>

                <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
                  {ADDON_CONTESTS.map((c) => {
                    const checked = addOnContests.includes(c.number);
                    const clash = getScheduleClash(primaryContest, c.number);
                    return (
                      <button
                        key={c.number}
                        type="button"
                        onClick={() => toggleAddOn(c.number)}
                        aria-pressed={checked}
                        className={`flex flex-col rounded-2xl border p-4 text-left transition ${
                          checked && clash.hasClash
                            ? 'border-[#B83A26] bg-[#FAF4F2] shadow-sm'
                            : checked
                            ? 'border-[#1F3FB0] bg-[#1F3FB0]/8 shadow-sm'
                            : clash.hasClash
                            ? 'border-[#B83A26]/35 bg-[#FAF4F2]/60 hover:border-[#B83A26]'
                            : 'border-[#141414]/15 bg-[#EDEBE6]/80 hover:border-[#1F3FB0]/60'
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <span
                            className={`text-[10px] font-bold tracking-wider uppercase ${
                              clash.hasClash ? 'text-[#B83A26]' : 'text-[#1F3FB0]'
                            }`}
                          >
                            Contest {c.number}
                          </span>
                          <div
                            className={`flex h-5 w-5 items-center justify-center rounded-full border-2 ${
                              checked && clash.hasClash
                                ? 'border-[#B83A26] bg-[#B83A26]'
                                : checked
                                ? 'border-[#1F3FB0] bg-[#1F3FB0]'
                                : 'border-slate-300'
                            }`}
                          >
                            {checked && <div className="h-2 w-2 rounded-full bg-[#EDEBE6]" />}
                          </div>
                        </div>
                        <div className="mt-2 font-display text-sm font-bold text-[#141414]">
                          {c.title}
                        </div>
                        <div className="mt-1 text-[11px] text-[#6D6A63]">{c.timing}</div>
                        {primaryContest && (
                          <div
                            className={`mt-2 inline-flex w-fit items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-bold ${
                              clash.hasClash
                                ? 'bg-[#B83A26]/12 text-[#B83A26]'
                                : 'bg-emerald-100 text-emerald-800'
                            }`}
                          >
                            {clash.hasClash ? (
                              <>
                                <AlertTriangle className="h-3 w-3" /> Time Clash
                              </>
                            ) : (
                              <>
                                <Check className="h-3 w-3" /> Clash-free options available
                              </>
                            )}
                          </div>
                        )}
                      </button>
                    );
                  })}
                </div>

                {step1Clash.hasClash && (
                  <div className="mt-4 flex items-start gap-2.5 rounded-2xl border border-[#B83A26] bg-[#FAF4F2] px-4 py-3 text-xs font-semibold text-[#B83A26]">
                    <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />
                    <span>
                      {step1Clash.reason} <strong>You cannot proceed with a time clash</strong> — please choose a non-clashing contest (Contest 10 with Reel, Short Film, or Photography Wall).
                    </span>
                  </div>
                )}

                {primaryContest && addOnContests.length === 0 && (
                  <div className="mt-4 flex items-center gap-2 rounded-2xl border border-amber-300 bg-amber-50 px-4 py-2.5 text-xs font-medium text-amber-900">
                    <AlertTriangle className="h-4 w-4 shrink-0 text-amber-700" />
                    Please select 1 more contest from the list above to continue.
                  </div>
                )}
              </div>
            </div>
          )}

          {/* STEP 2: CONTEST-SPECIFIC DETAILS */}
          {step === 2 && selectedContest && (
            <div className="space-y-6">
              <div>
                <div className="text-xs font-bold tracking-widest text-[#1F3FB0] uppercase">
                  Contest {selectedContest.number} • {selectedContest.code}
                </div>
                <h2 className="mt-1 font-display text-2xl font-extrabold text-[#141414]">
                  2. Contest-Specific Details
                </h2>
                <p className="mt-1 text-sm text-[#141414]">
                  Fill in the dynamic fields tailored to <strong>{selectedContest.title}</strong>
                  {addOnContests.length > 0 && ' and your selected add-on(s)'}.
                </p>
              </div>

              {/* Contest 1: Community Connect */}
              {selectedContest.number === 1 && (
                <div className="grid grid-cols-1 gap-4 rounded-2xl border border-[#1F3FB0]/30 bg-[#EDEBE6] p-5 sm:grid-cols-2">
                  <div className="sm:col-span-2">
                    <label className="mb-1.5 block text-xs font-semibold text-[#141414]">
                      Community Name (Excluding Thathamangalam) *
                    </label>
                    <input
                      type="text"
                      value={specificData.communityName || ''}
                      onChange={(e) => updateSpecific('communityName', e.target.value)}
                      placeholder="e.g., Irungalur Panchayat School"
                      className="glass-input w-full rounded-xl px-4 py-3 text-sm"
                    />
                    {specificData.communityName?.trim() && (
                      <div
                        className={`mt-1.5 text-xs font-medium ${
                          communityTakenCount >= 3 ? 'text-[#B83A26]' : 'text-[#1F3FB0]'
                        }`}
                      >
                        {communityTakenCount >= 3
                          ? 'Limit reached: 3/3 teams already registered for this community.'
                          : `${3 - communityTakenCount} / 3 team slots available for this community.`}
                      </div>
                    )}
                  </div>
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-[#141414]">
                      Community Type *
                    </label>
                    <select
                      value={specificData.communityType || ''}
                      onChange={(e) => updateSpecific('communityType', e.target.value)}
                      className="glass-input w-full rounded-xl px-4 py-3 text-sm"
                    >
                      <option value="">Select type...</option>
                      {COMMUNITY_TYPES.map((t) => (
                        <option key={t} value={t}>{t}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-[#141414]">
                      Community Contact Person Name *
                    </label>
                    <input
                      type="text"
                      value={specificData.contactPersonName || ''}
                      onChange={(e) => updateSpecific('contactPersonName', e.target.value)}
                      placeholder="Headmaster / President / Coordinator"
                      className="glass-input w-full rounded-xl px-4 py-3 text-sm"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="mb-1.5 block text-xs font-semibold text-[#141414]">
                      Contact Person Phone * <span className="font-normal text-[#6D6A63]">(10 digits only)</span>
                    </label>
                    <input
                      type="tel"
                      inputMode="numeric"
                      maxLength={10}
                      value={specificData.contactPersonPhone || ''}
                      onChange={(e) => updateSpecific('contactPersonPhone', onlyDigits(e.target.value, 10))}
                      placeholder="10-digit mobile number"
                      className={`glass-input w-full rounded-xl px-4 py-3 text-sm tabular-nums ${
                        contactPhoneError ? 'border-rose-400 focus:border-rose-400' : ''
                      }`}
                    />
                    {contactPhoneError && (
                      <p className="mt-1 text-xs font-medium text-[#B83A26]">{contactPhoneError}</p>
                    )}
                  </div>
                </div>
              )}

              {/* Problem Statements Dropdown (Contests 3, 4, 5, 6, 8, 11) */}
              {selectedContest.problemStatements && (
                <div className="space-y-4 rounded-2xl border border-[#141414]/25 bg-[#EDEBE6]/80 p-5">
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-[#141414]">
                      Problem Statement ID ({selectedContest.problemPrefix}) *
                    </label>
                    <select
                      value={problemStatementId}
                      onChange={(e) => setProblemStatementId(e.target.value)}
                      className="glass-input w-full rounded-xl px-4 py-3 text-sm"
                    >
                      <option value="">Choose a problem statement...</option>
                      {selectedContest.problemStatements.map((ps) => {
                        const taken = getProblemStatementCount(ps.id);
                        const full = Boolean(ps.maxTeams && taken >= ps.maxTeams);
                        return (
                          <option key={ps.id} value={ps.id} disabled={full}>
                            {ps.id} — {ps.title}{' '}
                            {ps.maxTeams
                              ? full
                                ? `[FULL ${taken}/${ps.maxTeams}]`
                                : `(${taken}/${ps.maxTeams} taken)`
                              : ''}
                          </option>
                        );
                      })}
                    </select>
                    {selectedContest.number === 11 && (
                      <p className="mt-1.5 text-xs text-[#6D6A63]">
                        Statements marked FULL (4/4) are automatically disabled in real time.
                      </p>
                    )}
                  </div>

                  {/* Selected statement preview */}
                  {problemStatementId && (() => {
                    const chosen = selectedContest.problemStatements!.find(
                      (p) => p.id === problemStatementId
                    );
                    if (!chosen) return null;
                    return (
                      <div className="rounded-xl border border-[#141414]/25 bg-[#EDEBE6] p-3.5 text-xs">
                        <div className="flex flex-wrap items-center gap-2 font-bold text-[#1F3FB0]">
                          <span>{chosen.id} • {chosen.domain}</span>
                          {chosen.sdg && (
                            <span className="rounded bg-[#1F3FB0]/10 px-1.5 py-0.5 text-[10px] font-semibold text-[#1F3FB0]">
                              {chosen.sdg}
                            </span>
                          )}
                        </div>
                        <div className="mt-0.5 font-semibold text-[#141414]">{chosen.title}</div>
                        <div className="mt-1 text-[#141414]">{chosen.description}</div>
                        {chosen.surveyData && (
                          <div className="mt-1.5 text-[11px] text-[#6D6A63]">
                            <strong>Survey:</strong> {chosen.surveyData}
                          </div>
                        )}
                      </div>
                    );
                  })()}

                  {/* Contest 4: preferred campus place */}
                  {selectedContest.number === 4 && (
                    <div>
                      <label className="mb-1.5 block text-xs font-semibold text-[#141414]">
                        Campus Place to Audit (Estate Office permission required) *
                      </label>
                      <select
                        value={specificData.preferredCampusPlace || ''}
                        onChange={(e) => updateSpecific('preferredCampusPlace', e.target.value)}
                        className="glass-input w-full rounded-xl px-4 py-3 text-sm"
                      >
                        <option value="">Select campus place...</option>
                        {CAMPUS_PLACES.map((place) => (
                          <option key={place} value={place}>{place}</option>
                        ))}
                      </select>
                    </div>
                  )}

                  {/* Contest 5: DS-6 short idea note */}
                  {selectedContest.number === 5 && problemStatementId === 'DS-6' && (
                    <div>
                      <label className="mb-1.5 block text-xs font-semibold text-[#141414]">
                        DS-6 Open Track Idea Note (Finalized version due 2 Jan 2027) *
                      </label>
                      <textarea
                        rows={3}
                        value={specificData.ds6IdeaNote || ''}
                        onChange={(e) => updateSpecific('ds6IdeaNote', e.target.value)}
                        placeholder="Briefly describe your problem, target users, and proposed software solution..."
                        className="glass-input w-full rounded-xl px-4 py-3 text-sm"
                      />
                    </div>
                  )}
                </div>
              )}

              {/* Contest 9: Sustainable Fashion Theme */}
              {selectedContest.number === 9 && (
                <div className="rounded-2xl border border-[#141414]/35 bg-[#EDEBE6] p-5">
                  <label className="mb-1 block text-xs font-semibold text-[#141414]">
                    Choose Your Sustainable Runway Theme *
                  </label>
                  <p className="mb-3 text-[11px] text-[#141414]/75">
                    Theme: <strong>Reuse the Past, Redesign the Future</strong> (SDG 12, 13, 14, 15) • ≥80% reused/recycled • Submit photo, Material Declaration &amp; music by 5 Jan.
                  </p>
                  <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                    {FASHION_THEMES.map((theme) => {
                      const active = specificData.fashionTheme === theme;
                      return (
                        <button
                          key={theme}
                          type="button"
                          onClick={() => updateSpecific('fashionTheme', theme)}
                          className={`rounded-xl border px-4 py-3 text-left text-sm font-semibold transition ${
                            active
                              ? 'border-[#1F3FB0] bg-[#1F3FB0]/12 text-[#141414]'
                              : 'border-[#141414]/15 bg-[#EDEBE6] text-[#141414] hover:border-[#1F3FB0]'
                          }`}
                        >
                          {theme}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Add-On 2: Yuva Bazaar */}
              {addOnContests.includes(2) && (
                <div className="grid grid-cols-1 gap-4 rounded-2xl border border-[#141414]/35 bg-[#EDEBE6] p-5 sm:grid-cols-2">
                  <div className="sm:col-span-2">
                    <div className="font-display text-sm font-bold text-[#1F3FB0]">
                      Yuva Bazaar Stall Details
                    </div>
                    <p className="mt-0.5 text-[11px] text-[#6D6A63]">
                      Original handmade creations only (no resale). <strong>Strictly NO food items.</strong> Bring price card, UPI QR, tablecloth &amp; change.
                    </p>
                  </div>
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-[#141414]">
                      Stall Name *
                    </label>
                    <input
                      type="text"
                      value={specificData.stallName || ''}
                      onChange={(e) => updateSpecific('stallName', e.target.value)}
                      placeholder="e.g., CraftNest Studio"
                      className="glass-input w-full rounded-xl px-4 py-3 text-sm"
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-[#141414]">
                      Product Category *
                    </label>
                    <select
                      value={specificData.productCategory || ''}
                      onChange={(e) => updateSpecific('productCategory', e.target.value)}
                      className="glass-input w-full rounded-xl px-4 py-3 text-sm"
                    >
                      <option value="">Select category...</option>
                      {PRODUCT_CATEGORIES.map((p) => (
                        <option key={p} value={p}>{p}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-[#141414]">
                      Price Range *
                    </label>
                    <select
                      value={specificData.priceRange || ''}
                      onChange={(e) => updateSpecific('priceRange', e.target.value)}
                      className="glass-input w-full rounded-xl px-4 py-3 text-sm"
                    >
                      <option value="">Select price range...</option>
                      {PRICE_RANGES.map((range) => (
                        <option key={range} value={range}>{range}</option>
                      ))}
                    </select>
                  </div>
                  <div className="flex items-end">
                    <label className="flex w-full cursor-pointer items-center gap-2.5 rounded-xl border border-[#141414]/25 bg-[#EDEBE6] px-4 py-3 text-xs font-medium text-[#141414]">
                      <input
                        type="checkbox"
                        checked={Boolean(specificData.lyricsCornerSlot)}
                        onChange={(e) => updateSpecific('lyricsCornerSlot', e.target.checked)}
                        className="h-4 w-4 accent-[#1F3FB0]"
                      />
                      Request optional 5-min Lyrics Corner slot
                    </label>
                  </div>
                </div>
              )}

              {/* Add-On 7: Waste-to-Wonder category + note */}
              {addOnContests.includes(7) && (
                <div className="grid grid-cols-1 gap-4 rounded-2xl border border-[#1F3FB0]/35 bg-[#EDEBE6] p-5 sm:grid-cols-2">
                  <div className="sm:col-span-2 font-display text-sm font-bold text-[#1F3FB0]">
                    Waste-to-Wonder Details
                  </div>
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-[#141414]">
                      Category *
                    </label>
                    <select
                      value={specificData.wasteCategory || ''}
                      onChange={(e) => updateSpecific('wasteCategory', e.target.value)}
                      className="glass-input w-full rounded-xl px-4 py-3 text-sm"
                    >
                      <option value="">Select category...</option>
                      {WASTE_CATEGORIES.map((cat) => (
                        <option key={cat} value={cat}>{cat}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-[#141414]">
                      Waste Material Note (Optional)
                    </label>
                    <input
                      type="text"
                      value={specificData.wasteMaterialNote || ''}
                      onChange={(e) => updateSpecific('wasteMaterialNote', e.target.value)}
                      placeholder="e.g., Clean PET bottles, cardboard"
                      className="glass-input w-full rounded-xl px-4 py-3 text-sm"
                    />
                  </div>
                  <p className="sm:col-span-2 text-[11px] text-[#6D6A63]">
                    ≥80% clean dry waste • Hand tools only • New items up to ₹100–200 • Build on the spot (11:00 AM–12:30 PM, Chemistry Lab, 4th Floor).
                  </p>
                </div>
              )}

              {/* Add-On 10: Yuva Sansad & Kala Utsav */}
              {addOnContests.includes(10) && (
                <div className="rounded-2xl border border-[#141414]/25 bg-[#EDEBE6]/80 p-5">
                  <label className="mb-1.5 block text-xs font-semibold text-[#141414]">
                    Yuva Sansad &amp; Kala Utsav Sub-Event *
                  </label>
                  <select
                    value={specificData.subEvent || ''}
                    onChange={(e) => updateSpecific('subEvent', e.target.value)}
                    className={`glass-input w-full rounded-xl px-4 py-3 text-sm ${
                      step2Clash.hasClash ? 'border-[#B83A26]' : ''
                    }`}
                  >
                    <option value="">Select item...</option>
                    {KALA_SUB_EVENTS.map((ev) => {
                      const evClash = getScheduleClash(primaryContest, 10, ev);
                      return (
                        <option key={ev} value={ev}>
                          {ev} {evClash.hasClash ? '— [TIME CLASH]' : '— [No Clash]'}
                        </option>
                      );
                    })}
                  </select>
                  {step2Clash.hasClash ? (
                    <div className="mt-3 flex items-start gap-2 rounded-xl border border-[#B83A26] bg-[#FAF4F2] px-3.5 py-2.5 text-xs font-semibold text-[#B83A26]">
                      <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />
                      <span>{step2Clash.reason}</span>
                    </div>
                  ) : (
                    <p className="mt-2 text-[11px] text-[#6D6A63]">
                      Clash-free options: <strong>60-Second Reel</strong>, <strong>3-minute Short Film</strong> (upload due 5 Jan), and <strong>Photography Wall</strong> (walk-in).
                    </p>
                  )}
                </div>
              )}
            </div>
          )}

          {/* STEP 3: TEAM LEADER & MEMBERS */}
          {step === 3 && selectedContest && (
            <div className="space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2 className="font-display text-2xl font-extrabold text-[#141414]">
                    3. Team Leader &amp; Members
                  </h2>
                  <p className="mt-1 text-sm text-[#141414]">
                    {selectedContest.title} requires{' '}
                    <strong className="text-[#1F3FB0]">
                      {selectedContest.minTeamSize}–{selectedContest.maxTeamSize} members
                    </strong>{' '}
                    (including leader).
                  </p>
                </div>
                <div className="rounded-xl border border-[#1F3FB0]/45 bg-[#1F3FB0]/8 px-3.5 py-2 text-xs font-bold text-[#141414]">
                  Branches: {uniqueBranches.length} {selectedContest.crossBranchRequired ? '/ ≥2 required' : 'unique'}
                </div>
              </div>

              {/* Team Name */}
              <div>
                <label className="mb-1.5 block text-xs font-semibold text-[#141414]">
                  Team Name *
                </label>
                <input
                  type="text"
                  value={teamName}
                  onChange={(e) => setTeamName(e.target.value)}
                  placeholder="e.g., Cauvery Innovators"
                  className="glass-input w-full rounded-xl px-4 py-3 text-sm font-medium"
                />
              </div>

              {/* Leader Details */}
              <div className="rounded-2xl border border-[#141414]/25 bg-[#EDEBE6]/80 p-5">
                <h3 className="mb-4 font-display text-sm font-bold tracking-wider text-[#1F3FB0] uppercase">
                  Team Leader (Member 1)
                </h3>
                <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                  <div>
                    <label className="mb-1 block text-xs text-[#141414]">Full Name *</label>
                    <input
                      type="text"
                      value={leader.fullName}
                      onChange={(e) => setLeader((p) => ({ ...p, fullName: e.target.value }))}
                      placeholder="Leader full name"
                      className="glass-input w-full rounded-xl px-3.5 py-2.5 text-sm"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs text-[#141414]">
                      Register Number * <span className="text-[#6D6A63]">(12 digits only)</span>
                    </label>
                    <input
                      type="text"
                      inputMode="numeric"
                      maxLength={12}
                      value={leader.registerNumber}
                      onChange={(e) =>
                        setLeader((p) => ({ ...p, registerNumber: onlyDigits(e.target.value, 12) }))
                      }
                      placeholder="e.g., 814724104147"
                      className={`glass-input w-full rounded-xl px-3.5 py-2.5 text-sm tabular-nums ${
                        leaderRegError ? 'border-rose-400 focus:border-rose-400' : ''
                      }`}
                    />
                    {leaderRegError && (
                      <p className="mt-1 text-[11px] font-medium text-[#B83A26]">{leaderRegError}</p>
                    )}
                  </div>
                  <div>
                    <label className="mb-1 block text-xs text-[#141414]">Department / Branch *</label>
                    <select
                      value={leader.department}
                      onChange={(e) => setLeader((p) => ({ ...p, department: e.target.value }))}
                      className="glass-input w-full rounded-xl px-3.5 py-2.5 text-sm"
                    >
                      <option value="">Select branch...</option>
                      {DEPARTMENTS.map((d) => (
                        <option key={d} value={d}>{d}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="mb-1 block text-xs text-[#141414]">Year *</label>
                    <select
                      value={leader.year}
                      onChange={(e) => setLeader((p) => ({ ...p, year: e.target.value }))}
                      className="glass-input w-full rounded-xl px-3.5 py-2.5 text-sm"
                    >
                      <option value="">Select year...</option>
                      {YEARS.map((y) => (
                        <option key={y} value={y}>{y}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="mb-1 block text-xs text-[#141414]">Email ID *</label>
                    <input
                      type="email"
                      value={leader.email}
                      onChange={(e) => setLeader((p) => ({ ...p, email: e.target.value }))}
                      placeholder="leader@srmtrp.edu.in"
                      className={`glass-input w-full rounded-xl px-3.5 py-2.5 text-sm ${
                        leaderEmailError ? 'border-rose-400 focus:border-rose-400' : ''
                      }`}
                    />
                    {leaderEmailError && (
                      <p className="mt-1 text-[11px] font-medium text-[#B83A26]">{leaderEmailError}</p>
                    )}
                  </div>
                  <div>
                    <label className="mb-1 block text-xs text-[#141414]">
                      WhatsApp / Phone * <span className="text-[#6D6A63]">(10 digits only)</span>
                    </label>
                    <input
                      type="tel"
                      inputMode="numeric"
                      maxLength={10}
                      value={leader.phone}
                      onChange={(e) =>
                        setLeader((p) => ({ ...p, phone: onlyDigits(e.target.value, 10) }))
                      }
                      placeholder="10-digit mobile number"
                      className={`glass-input w-full rounded-xl px-3.5 py-2.5 text-sm tabular-nums ${
                        leaderPhoneError ? 'border-rose-400 focus:border-rose-400' : ''
                      }`}
                    />
                    {leaderPhoneError && (
                      <p className="mt-1 text-[11px] font-medium text-[#B83A26]">{leaderPhoneError}</p>
                    )}
                  </div>
                </div>
              </div>

              {/* Additional Team Members */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <h3 className="font-display text-sm font-bold tracking-wider text-[#141414] uppercase">
                    Team Members ({1 + members.length} / {selectedContest.maxTeamSize})
                  </h3>
                  {1 + members.length < selectedContest.maxTeamSize && (
                    <button
                      type="button"
                      onClick={addMember}
                      className="btn-glass inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs"
                    >
                      <Plus className="h-4 w-4 text-[#1F3FB0]" /> Add Member
                    </button>
                  )}
                </div>

                {members.map((m, idx) => {
                  const mRegError = getRegNoError(m.registerNumber);
                  return (
                  <div
                    key={idx}
                    className="rounded-2xl border border-[#141414]/15 bg-[#EDEBE6]/70 p-4"
                  >
                    <div className="mb-3 flex items-center justify-between">
                      <span className="text-xs font-bold text-[#141414]">Member {idx + 2}</span>
                      {1 + members.length > selectedContest.minTeamSize && (
                        <button
                          type="button"
                          onClick={() => removeMember(idx)}
                          className="inline-flex items-center gap-1 text-xs text-[#B83A26] hover:text-[#7A1E12]"
                        >
                          <Trash2 className="h-3.5 w-3.5" /> Remove
                        </button>
                      )}
                    </div>
                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-4">
                      <input
                        type="text"
                        value={m.fullName}
                        onChange={(e) => updateMember(idx, 'fullName', e.target.value)}
                        placeholder="Full Name *"
                        className="glass-input rounded-xl px-3 py-2.5 text-sm sm:col-span-2"
                      />
                      <div className="sm:col-span-2">
                        <input
                          type="text"
                          inputMode="numeric"
                          maxLength={12}
                          value={m.registerNumber}
                          onChange={(e) =>
                            updateMember(idx, 'registerNumber', onlyDigits(e.target.value, 12))
                          }
                          placeholder="12-digit Register No *"
                          className={`glass-input w-full rounded-xl px-3 py-2.5 text-sm tabular-nums ${
                            mRegError ? 'border-rose-400 focus:border-rose-400' : ''
                          }`}
                        />
                        {mRegError && (
                          <p className="mt-1 text-[11px] font-medium text-[#B83A26]">{mRegError}</p>
                        )}
                      </div>
                      <select
                        value={m.department}
                        onChange={(e) => updateMember(idx, 'department', e.target.value)}
                        className="glass-input rounded-xl px-3 py-2.5 text-sm sm:col-span-2"
                      >
                        <option value="">Department / Branch *</option>
                        {DEPARTMENTS.map((d) => (
                          <option key={d} value={d}>{d}</option>
                        ))}
                      </select>
                      <select
                        value={m.year}
                        onChange={(e) => updateMember(idx, 'year', e.target.value)}
                        className="glass-input rounded-xl px-3 py-2.5 text-sm sm:col-span-2"
                      >
                        <option value="">Year *</option>
                        {YEARS.map((y) => (
                          <option key={y} value={y}>{y}</option>
                        ))}
                      </select>
                    </div>
                  </div>
                  );
                })}
              </div>

              {/* Live Cross-Branch Validation Banner */}
              {selectedContest.crossBranchRequired && (
                <div
                  className={`flex items-center gap-2.5 rounded-2xl border px-4 py-3 text-xs font-semibold ${
                    uniqueBranches.length >= 2
                      ? 'border-[#1F3FB0]/60 bg-[#1F3FB0]/8 text-[#1F3FB0]'
                      : 'border-[#141414]/40 bg-[#141414]/8 text-[#141414]'
                  }`}
                >
                  <GitBranch className="h-4 w-4 shrink-0" />
                  {uniqueBranches.length >= 2
                    ? `Cross-branch verified! Branches: ${uniqueBranches.join(', ')}`
                    : `Cross-branch required for Contest ${selectedContest.number}: add at least 2 different departments (currently ${uniqueBranches.length}).`}
                </div>
              )}
            </div>
          )}

          {/* STEP 4: REVIEW & CONFIRMATION */}
          {step === 4 && selectedContest && (
            <div className="space-y-6">
              <div>
                <h2 className="font-display text-2xl font-extrabold text-[#141414]">
                  4. Review &amp; Confirm Registration
                </h2>
                <p className="mt-1 text-sm text-[#141414]">
                  Double-check every detail before locking your Team ID and QR Talent Passport.
                </p>
              </div>

              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                <div className="rounded-2xl border border-[#141414]/25 bg-[#EDEBE6]/80 p-5">
                  <div className="text-[11px] font-bold tracking-wider text-[#1F3FB0] uppercase">
                    Contest Selection
                  </div>
                  <div className="mt-1.5 font-display text-lg font-bold text-[#141414]">
                    #{selectedContest.number} • {selectedContest.title}
                  </div>
                  {problemStatementId && (
                    <div className="mt-1 text-sm font-semibold text-[#141414]">
                      Problem ID: {problemStatementId}
                    </div>
                  )}
                  {specificData.fashionTheme && (
                    <div className="mt-1 text-sm font-semibold text-[#141414]">
                      Theme: {specificData.fashionTheme}
                    </div>
                  )}
                  {specificData.communityName && (
                    <div className="mt-1 text-xs text-[#141414]">
                      Community: {specificData.communityName} ({specificData.communityType})
                    </div>
                  )}
                  {specificData.preferredCampusPlace && (
                    <div className="mt-1 text-xs text-[#141414]">
                      Campus Spot: {specificData.preferredCampusPlace}
                    </div>
                  )}
                  {addOnContests.length > 0 && (
                    <div className="mt-2 border-t border-[#141414]/15 pt-2 text-xs text-[#1F3FB0]">
                      Add-Ons:{' '}
                      {addOnContests.map((n) => getContestByNumber(n)?.shortTitle).join(', ')}
                    </div>
                  )}
                </div>

                <div className="rounded-2xl border border-[#141414]/15 bg-[#EDEBE6]/80 p-5">
                  <div className="text-[11px] font-bold tracking-wider text-[#1F3FB0] uppercase">
                    Team &amp; Leader
                  </div>
                  <div className="mt-1.5 font-display text-lg font-bold text-[#141414]">{teamName}</div>
                  <div className="mt-1 text-sm text-[#141414]">
                    {leader.fullName} ({leader.registerNumber})
                  </div>
                  <div className="text-xs text-[#141414]">
                    {leader.department} • {leader.year}
                  </div>
                  <div className="mt-1 text-xs text-[#6D6A63]">
                    {leader.email} • {leader.phone}
                  </div>
                </div>
              </div>

              {/* Members Table */}
              <div className="overflow-hidden rounded-2xl border border-[#141414]/15 bg-[#EDEBE6]/70">
                <div className="border-b border-[#141414]/15 px-4 py-2.5 text-xs font-bold tracking-wider text-[#141414] uppercase">
                  All Team Members ({1 + members.length}) • Branches: {uniqueBranches.join(', ')}
                </div>
                <div className="divide-y divide-[#141414]/12 text-sm">
                  <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-2.5">
                    <span className="font-semibold text-[#141414]">
                      1. {leader.fullName}{' '}
                      <span className="ml-1 rounded bg-[#1F3FB0]/14 px-1.5 py-0.5 text-[10px] text-[#141414]">
                        LEADER
                      </span>
                    </span>
                    <span className="text-xs text-[#141414]">
                      {leader.registerNumber} • {leader.department} • {leader.year}
                    </span>
                  </div>
                  {members.map((m, idx) => (
                    <div
                      key={idx}
                      className="flex flex-wrap items-center justify-between gap-2 px-4 py-2.5"
                    >
                      <span className="text-[#141414]">
                        {idx + 2}. {m.fullName}
                      </span>
                      <span className="text-xs text-[#141414]">
                        {m.registerNumber} • {m.department} • {m.year}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Reminders */}
              <div className="space-y-1 rounded-2xl border border-[#141414]/25 bg-[#1F3FB0]/6 p-4 text-xs text-[#141414]">
                <div>
                  <strong>Key Reminders:</strong>{' '}
                  <span>
                    Submission required: <strong>{selectedContest.submissionRequired}</strong>.
                  </span>{' '}
                  {selectedContest.budgetLimit && (
                    <span>Budget limit: <strong>{selectedContest.budgetLimit}</strong>. </span>
                  )}
                  Reach <strong>{selectedContest.venue}</strong> 30 minutes early on{' '}
                  <strong>{EVENT_CONFIG.eventDayFullLabel}</strong> (Check-in starts{' '}
                  <strong>{EVENT_CONFIG.reportingTimeLabel}</strong>). More than 15 minutes late may mean disqualification.
                </div>
                <div>
                  <strong>Faculty Coordinator:</strong> {selectedContest.facultyCoordinator}
                  {selectedContest.facultyPhone ? ` (${selectedContest.facultyPhone})` : ''}
                </div>
                <div>
                  <strong>Student Coordinator(s):</strong>{' '}
                  {selectedContest.studentCoordinatorList?.length
                    ? selectedContest.studentCoordinatorList
                        .map((sc) => (sc.phone ? `${sc.name} (${sc.phone})` : sc.name))
                        .join(' • ')
                    : selectedContest.studentCoordinators}
                </div>
              </div>

              {/* Mandatory Declaration */}
              <label className="flex cursor-pointer items-start gap-3 rounded-2xl border border-[#141414]/20 bg-[#EDEBE6] p-4 text-sm text-[#141414] transition hover:border-[#1F3FB0]">
                <input
                  type="checkbox"
                  checked={agreed}
                  onChange={(e) => setAgreed(e.target.checked)}
                  className="mt-0.5 h-5 w-5 shrink-0 accent-[#1F3FB0]"
                />
                <span>
                  I confirm that all team details are accurate and we agree to{' '}
                  <strong className="text-[#141414]">Yuva Udaan 2027</strong> rules &amp; code of conduct.
                </span>
              </label>
            </div>
          )}

          {/* STEP 5: SUCCESS & DIGITAL TALENT PASSPORT */}
          {step === 5 && completedReg && (
            <div className="space-y-8 text-center">
              <div>
                <motion.div
                  initial={{ scale: 0, rotate: -20 }}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={{ type: 'spring', stiffness: 260, damping: 18 }}
                  className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border-2 border-[#1F3FB0] bg-[#1F3FB0]/12 shadow-md"
                >
                  <CheckCircle2 className="h-9 w-9 text-[#1F3FB0]" />
                </motion.div>
                <h2 className="mt-4 font-display text-3xl font-extrabold text-[#141414] sm:text-4xl">
                  You’re In, <span className="text-gold-gradient">{completedReg.teamName}!</span>
                </h2>
                <p className="mt-1.5 text-sm text-[#141414]">
                  Save your Digital Talent Passport below and show the QR code at check-in on 8
                  January 2027 (9:00 AM).
                </p>
              </div>

              <TalentPassportCard registration={completedReg} />

              <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                <Link
                  to="/"
                  className="btn-glass inline-flex items-center gap-2 rounded-2xl px-6 py-3 text-sm"
                >
                  <Home className="h-4 w-4" /> Back to Home
                </Link>
                <button
                  type="button"
                  onClick={() => {
                    setStep(1);
                    setCompletedReg(null);
                    setPrimaryContest(null);
                    setAddOnContests([]);
                    setProblemStatementId('');
                    setSpecificData({});
                    setTeamName('');
                    setLeader(EMPTY_LEADER);
                    setMembers([]);
                    setAgreed(false);
                  }}
                  className="text-xs font-semibold text-[#6D6A63] hover:text-[#1F3FB0]"
                >
                  Register another team
                </button>
              </div>
            </div>
          )}

          {/* Error Banner */}
          {errorMsg && step < 5 && (
            <div className="mt-6 flex items-center gap-2.5 rounded-2xl border border-[#B83A26]/70 bg-[#FAF4F2] px-4 py-3 text-sm text-[#7A1E12]">
              <AlertTriangle className="h-4 w-4 shrink-0 text-[#B83A26]" />
              {errorMsg}
            </div>
          )}

          {/* Wizard Navigation Buttons */}
          {step < 5 && (
            <div className="mt-8 flex items-center justify-between gap-3 border-t border-[#141414]/15 pt-6">
              {step > 1 ? (
                <button
                  type="button"
                  onClick={goBack}
                  className="btn-glass inline-flex items-center gap-2 rounded-2xl px-5 py-3 text-sm"
                >
                  <ArrowLeft className="h-4 w-4" /> Previous
                </button>
              ) : (
                <Link
                  to="/"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-[#6D6A63] hover:text-[#1F3FB0]"
                >
                  Cancel
                </Link>
              )}

              {step < 4 ? (
                <button
                  type="button"
                  onClick={goNext}
                  disabled={
                    (step === 1 && !step1Valid) ||
                    (step === 2 && !step2Validation.ok) ||
                    (step === 3 && !step3Validation.ok)
                  }
                  className="btn-gold inline-flex items-center gap-2 rounded-2xl px-7 py-3 text-sm"
                >
                  Next Step <ArrowRight className="h-4 w-4" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handleSubmit}
                  disabled={submitting || !agreed}
                  className="btn-gold inline-flex items-center gap-2 rounded-2xl px-7 py-3 text-sm"
                >
                  {submitting ? 'Submitting...' : 'Confirm & Submit Registration'}
                  <Sparkles className="h-4 w-4" />
                </button>
              )}
            </div>
          )}
        </motion.div>
      </AnimatePresence>
    </main>
  );
}
