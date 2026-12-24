import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { X, Plus, Trash2, Save } from 'lucide-react';
import {
  DEPARTMENTS,
  Registration,
  RegistrationStatus,
  TeamMember,
  YEARS,
} from '../../types';
import {
  FASHION_THEMES,
  PRIMARY_CONTESTS,
  getContestByNumber,
} from '../../data/contests';

const STATUSES: RegistrationStatus[] = ['Confirmed', 'Checked-In', 'Waitlist', 'Disqualified'];

interface Props {
  open: boolean;
  mode: 'add' | 'edit';
  initialTeam?: Registration | null;
  onClose: () => void;
  onSave: (
    data: Omit<Registration, 'id' | 'teamId' | 'createdAt' | 'branches'>,
    editId?: string
  ) => Promise<void>;
}

export function TeamEditModal({ open, mode, initialTeam, onClose, onSave }: Props) {
  const [primaryContest, setPrimaryContest] = useState(11);
  const [problemStatementId, setProblemStatementId] = useState('');
  const [fashionTheme, setFashionTheme] = useState('');
  const [communityName, setCommunityName] = useState('');
  const [teamName, setTeamName] = useState('');
  const [status, setStatus] = useState<RegistrationStatus>('Confirmed');
  const [leaderName, setLeaderName] = useState('');
  const [leaderReg, setLeaderReg] = useState('');
  const [leaderDept, setLeaderDept] = useState('CSE');
  const [leaderYear, setLeaderYear] = useState('3rd Year');
  const [leaderEmail, setLeaderEmail] = useState('');
  const [leaderPhone, setLeaderPhone] = useState('');
  const [members, setMembers] = useState<TeamMember[]>([]);
  const [saving, setSaving] = useState(false);
  const [err, setErr] = useState('');

  useEffect(() => {
    if (!open) return;
    setErr('');
    if (mode === 'edit' && initialTeam) {
      setPrimaryContest(initialTeam.primaryContest);
      setProblemStatementId(initialTeam.problemStatementId || '');
      setFashionTheme(initialTeam.contestSpecificData?.fashionTheme || '');
      setCommunityName(initialTeam.contestSpecificData?.communityName || '');
      setTeamName(initialTeam.teamName);
      setStatus(initialTeam.status);
      setLeaderName(initialTeam.leader.fullName);
      setLeaderReg(initialTeam.leader.registerNumber);
      setLeaderDept(initialTeam.leader.department);
      setLeaderYear(initialTeam.leader.year);
      setLeaderEmail(initialTeam.leader.email);
      setLeaderPhone(initialTeam.leader.phone);
      setMembers(initialTeam.members ? [...initialTeam.members] : []);
    } else {
      setPrimaryContest(11);
      setProblemStatementId('');
      setFashionTheme('');
      setCommunityName('');
      setTeamName('');
      setStatus('Confirmed');
      setLeaderName('');
      setLeaderReg('');
      setLeaderDept('CSE');
      setLeaderYear('3rd Year');
      setLeaderEmail('');
      setLeaderPhone('');
      setMembers([
        { fullName: '', registerNumber: '', department: 'ECE', year: '3rd Year' },
        { fullName: '', registerNumber: '', department: 'MECH', year: '3rd Year' },
      ]);
    }
  }, [open, mode, initialTeam]);

  const contest = getContestByNumber(primaryContest);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!teamName.trim() || !leaderName.trim() || !leaderReg.trim() || !leaderPhone.trim()) {
      setErr('Team Name, Leader Name, Register Number, and Phone are required.');
      return;
    }
    if (!/^\d{12}$/.test(leaderReg.replace(/\D/g, ''))) {
      setErr('Leader Register Number must be exactly 12 digits.');
      return;
    }
    if (!/^\d{10}$/.test(leaderPhone.replace(/\D/g, ''))) {
      setErr('Leader Mobile Number must be exactly 10 digits.');
      return;
    }
    for (let i = 0; i < members.length; i++) {
      if (members[i].fullName.trim() && !/^\d{12}$/.test(members[i].registerNumber.replace(/\D/g, ''))) {
        setErr(`Member ${i + 2} Register Number must be exactly 12 digits.`);
        return;
      }
    }
    setSaving(true);
    setErr('');
    try {
      await onSave(
        {
          primaryContest,
          contestCode: contest?.code || 'YU',
          addOnContests: initialTeam?.addOnContests || [],
          problemStatementId: contest?.problemStatements ? problemStatementId || undefined : undefined,
          contestSpecificData: {
            ...(initialTeam?.contestSpecificData || {}),
            ...(fashionTheme ? { fashionTheme } : {}),
            ...(communityName ? { communityName } : {}),
          },
          teamName: teamName.trim(),
          leader: {
            fullName: leaderName.trim(),
            registerNumber: leaderReg.trim().toUpperCase(),
            department: leaderDept,
            year: leaderYear,
            email: leaderEmail.trim() || 'spotentry@srmtrp.edu.in',
            phone: leaderPhone.trim(),
          },
          members: members.filter((m) => m.fullName.trim()),
          status,
        },
        mode === 'edit' ? initialTeam?.id : undefined
      );
      onClose();
    } catch (error) {
      setErr(error instanceof Error ? error.message : 'Save failed.');
    } finally {
      setSaving(false);
    }
  };

  return createPortal(
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-[210] flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#141414]/45 backdrop-blur-sm"
          />
          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, scale: 0.94, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 20 }}
            className="glass-card-strong relative z-10 max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-3xl p-6 sm:p-7"
          >
            <div className="flex items-center justify-between border-b border-[#141414]/15 pb-4">
              <h2 className="font-display text-xl font-extrabold text-[#141414]">
                {mode === 'edit' ? `Edit Team • ${initialTeam?.teamId}` : '+ Add Spot Entry Team'}
              </h2>
              <button
                type="button"
                onClick={onClose}
                className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#141414]/15 bg-[#EDEBE6] text-[#141414]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-5 space-y-4">
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs text-[#141414]">Primary Contest</label>
                  <select
                    value={primaryContest}
                    onChange={(e) => {
                      setPrimaryContest(Number(e.target.value));
                      setProblemStatementId('');
                    }}
                    className="glass-input w-full rounded-xl px-3 py-2.5 text-sm"
                  >
                    {PRIMARY_CONTESTS.map((c) => (
                      <option key={c.number} value={c.number}>
                        #{c.number} {c.title}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="mb-1 block text-xs text-[#141414]">Status</label>
                  <select
                    value={status}
                    onChange={(e) => setStatus(e.target.value as RegistrationStatus)}
                    className="glass-input w-full rounded-xl px-3 py-2.5 text-sm"
                  >
                    {STATUSES.map((s) => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </select>
                </div>

                <div className="sm:col-span-2">
                  <label className="mb-1 block text-xs text-[#141414]">Team Name *</label>
                  <input
                    value={teamName}
                    onChange={(e) => setTeamName(e.target.value)}
                    className="glass-input w-full rounded-xl px-3 py-2.5 text-sm"
                  />
                </div>

                {contest?.problemStatements && (
                  <div className="sm:col-span-2">
                    <label className="mb-1 block text-xs text-[#141414]">Problem Statement ID</label>
                    <select
                      value={problemStatementId}
                      onChange={(e) => setProblemStatementId(e.target.value)}
                      className="glass-input w-full rounded-xl px-3 py-2.5 text-sm"
                    >
                      <option value="">Select ID...</option>
                      {contest.problemStatements.map((ps) => (
                        <option key={ps.id} value={ps.id}>
                          {ps.id} — {ps.title}
                        </option>
                      ))}
                    </select>
                  </div>
                )}

                {contest?.number === 9 && (
                  <div className="sm:col-span-2">
                    <label className="mb-1 block text-xs text-[#141414]">Fashion Theme</label>
                    <select
                      value={fashionTheme}
                      onChange={(e) => setFashionTheme(e.target.value)}
                      className="glass-input w-full rounded-xl px-3 py-2.5 text-sm"
                    >
                      <option value="">Select theme...</option>
                      {FASHION_THEMES.map((t) => (
                        <option key={t} value={t}>{t}</option>
                      ))}
                    </select>
                  </div>
                )}

                {contest?.number === 1 && (
                  <div className="sm:col-span-2">
                    <label className="mb-1 block text-xs text-[#141414]">Community Name</label>
                    <input
                      value={communityName}
                      onChange={(e) => setCommunityName(e.target.value)}
                      className="glass-input w-full rounded-xl px-3 py-2.5 text-sm"
                    />
                  </div>
                )}
              </div>

              {/* Leader */}
              <div className="rounded-2xl border border-[#141414]/20 bg-[#EDEBE6]/80 p-4">
                <div className="mb-2.5 text-xs font-bold text-[#1F3FB0] uppercase">Leader Info</div>
                <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  <input placeholder="Full Name *" value={leaderName} onChange={(e) => setLeaderName(e.target.value)} className="glass-input rounded-xl px-3 py-2 text-sm" />
                  <input inputMode="numeric" maxLength={12} placeholder="12-digit Register No *" value={leaderReg} onChange={(e) => setLeaderReg(e.target.value.replace(/\D/g, '').slice(0, 12))} className="glass-input rounded-xl px-3 py-2 text-sm tabular-nums" />
                  <select value={leaderDept} onChange={(e) => setLeaderDept(e.target.value)} className="glass-input rounded-xl px-3 py-2 text-sm">
                    {DEPARTMENTS.map((d) => <option key={d} value={d}>{d}</option>)}
                  </select>
                  <select value={leaderYear} onChange={(e) => setLeaderYear(e.target.value)} className="glass-input rounded-xl px-3 py-2 text-sm">
                    {YEARS.map((y) => <option key={y} value={y}>{y}</option>)}
                  </select>
                  <input type="email" placeholder="Email" value={leaderEmail} onChange={(e) => setLeaderEmail(e.target.value)} className="glass-input rounded-xl px-3 py-2 text-sm" />
                  <input type="tel" inputMode="numeric" maxLength={10} placeholder="10-digit Phone *" value={leaderPhone} onChange={(e) => setLeaderPhone(e.target.value.replace(/\D/g, '').slice(0, 10))} className="glass-input rounded-xl px-3 py-2 text-sm tabular-nums" />
                </div>
              </div>

              {/* Members */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-[#141414] uppercase">
                    Additional Members ({members.length})
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      setMembers((p) => [
                        ...p,
                        { fullName: '', registerNumber: '', department: 'CSE', year: '3rd Year' },
                      ])
                    }
                    className="inline-flex items-center gap-1 rounded-lg border border-[#1F3FB0]/45 bg-[#1F3FB0]/8 px-2.5 py-1 text-xs font-semibold text-[#141414]"
                  >
                    <Plus className="h-3.5 w-3.5" /> Add
                  </button>
                </div>
                {members.map((m, idx) => (
                  <div key={idx} className="grid grid-cols-12 gap-2 rounded-xl border border-[#141414]/12 bg-[#EDEBE6]/60 p-2.5">
                    <input
                      placeholder="Name"
                      value={m.fullName}
                      onChange={(e) => setMembers((p) => p.map((x, i) => (i === idx ? { ...x, fullName: e.target.value } : x)))}
                      className="glass-input col-span-5 rounded-lg px-2.5 py-1.5 text-xs"
                    />
                    <input
                      inputMode="numeric"
                      maxLength={12}
                      placeholder="12-digit Reg No"
                      value={m.registerNumber}
                      onChange={(e) => setMembers((p) => p.map((x, i) => (i === idx ? { ...x, registerNumber: e.target.value.replace(/\D/g, '').slice(0, 12) } : x)))}
                      className="glass-input col-span-3 rounded-lg px-2.5 py-1.5 text-xs tabular-nums"
                    />
                    <select
                      value={m.department}
                      onChange={(e) => setMembers((p) => p.map((x, i) => (i === idx ? { ...x, department: e.target.value } : x)))}
                      className="glass-input col-span-3 rounded-lg px-2 py-1.5 text-xs"
                    >
                      {DEPARTMENTS.map((d) => <option key={d} value={d}>{d}</option>)}
                    </select>
                    <button
                      type="button"
                      onClick={() => setMembers((p) => p.filter((_, i) => i !== idx))}
                      className="col-span-1 flex items-center justify-center text-[#B83A26] hover:text-[#B83A26]"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                ))}
              </div>

              {err && <div className="rounded-xl bg-[#FAF4F2] px-3 py-2 text-xs text-[#7A1E12]">{err}</div>}
            </div>

            <div className="mt-6 flex items-center justify-end gap-3 border-t border-[#141414]/15 pt-4">
              <button type="button" onClick={onClose} className="btn-glass rounded-xl px-4 py-2.5 text-xs">
                Cancel
              </button>
              <button type="submit" disabled={saving} className="btn-gold inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-xs">
                <Save className="h-4 w-4" />
                {saving ? 'Saving...' : mode === 'edit' ? 'Update Team' : 'Add Team'}
              </button>
            </div>
          </motion.form>
        </div>
      )}
    </AnimatePresence>,
    document.body
  );
}
