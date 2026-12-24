import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { X, Users, Mail, Phone, GitBranch, Sparkles } from 'lucide-react';
import { Registration } from '../../types';
import { getContestByNumber } from '../../data/contests';
import { TalentPassportCard } from '../TalentPassportCard';

export function TeamViewModal({
  team,
  onClose,
}: {
  team: Registration | null;
  onClose: () => void;
}) {
  const contest = team ? getContestByNumber(team.primaryContest) : undefined;

  return createPortal(
    <AnimatePresence>
      {team && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-slate-900/40 backdrop-blur-xs"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 16 }}
            className="glass-card-strong relative z-10 max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-3xl p-6 sm:p-8"
          >
            <div className="flex items-start justify-between gap-4 border-b border-slate-200 pb-4">
              <div>
                <span className="rounded-full border border-slate-200 bg-slate-100 px-3 py-1 font-display text-xs font-bold text-[#0F172A]">
                  {team.teamId}
                </span>
                <h2 className="mt-2 font-display text-2xl font-extrabold text-[#0F172A]">
                  {team.teamName}
                </h2>
                <p className="text-xs text-slate-600">
                  Contest {team.primaryContest} • {contest?.title}
                  {team.problemStatementId ? ` • ${team.problemStatementId}` : ''}
                </p>
              </div>
              <button
                onClick={onClose}
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-600 hover:bg-slate-900 hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-2">
              <div className="space-y-4">
                <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 text-sm">
                  <div className="mb-2 flex items-center gap-2 font-display text-xs font-bold tracking-wider text-[#0F172A] uppercase">
                    <Sparkles className="h-3.5 w-3.5 text-amber-600" /> Contest-Specific Data
                  </div>
                  <div className="space-y-1.5 text-xs text-slate-700">
                    <div><strong>Primary:</strong> #{team.primaryContest} {contest?.title}</div>
                    {team.addOnContests?.length > 0 && (
                      <div>
                        <strong>Add-Ons:</strong>{' '}
                        {team.addOnContests.map((n) => getContestByNumber(n)?.shortTitle).join(', ')}
                      </div>
                    )}
                    {team.problemStatementId && (
                      <div><strong>Problem ID:</strong> {team.problemStatementId}</div>
                    )}
                    {Object.entries(team.contestSpecificData || {}).map(([k, v]) => {
                      if (v === undefined || v === '' || v === false) return null;
                      return (
                        <div key={k}>
                          <strong className="capitalize">{k.replace(/([A-Z])/g, ' $1')}:</strong>{' '}
                          {typeof v === 'boolean' ? 'Yes' : String(v)}
                        </div>
                      );
                    })}
                  </div>
                </div>

                <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 text-xs">
                  <div className="mb-2 flex items-center justify-between">
                    <span className="flex items-center gap-1.5 font-display font-bold tracking-wider text-blue-700 uppercase">
                      <Users className="h-3.5 w-3.5" /> Team Roster ({1 + (team.members?.length || 0)})
                    </span>
                    <span className="inline-flex items-center gap-1 text-slate-600">
                      <GitBranch className="h-3 w-3" /> {(team.branches || []).join(', ')}
                    </span>
                  </div>
                  <div className="space-y-2">
                    <div className="rounded-xl border border-blue-200 bg-blue-50/70 p-2.5">
                      <div className="flex items-center justify-between">
                        <strong className="text-[#0F172A]">{team.leader.fullName}</strong>
                        <span className="rounded bg-[#0F172A] px-1.5 py-0.5 text-[9px] font-bold text-white">
                          LEADER
                        </span>
                      </div>
                      <div className="mt-0.5 text-slate-700">
                        {team.leader.registerNumber} • {team.leader.department} • {team.leader.year}
                      </div>
                      <div className="mt-1 flex flex-wrap gap-3 text-slate-700">
                        <span className="inline-flex items-center gap-1">
                          <Mail className="h-3 w-3 text-blue-600" /> {team.leader.email}
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <Phone className="h-3 w-3 text-emerald-600" /> {team.leader.phone}
                        </span>
                      </div>
                    </div>

                    {(team.members || []).map((m, idx) => (
                      <div key={idx} className="rounded-xl border border-slate-200 bg-white p-2.5">
                        <div className="font-semibold text-[#0F172A]">{idx + 2}. {m.fullName}</div>
                        <div className="text-slate-500">
                          {m.registerNumber} • {m.department} • {m.year}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex flex-col items-center justify-start">
                <TalentPassportCard registration={team} />
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>,
    document.body
  );
}
