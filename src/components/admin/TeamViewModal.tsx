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
            className="absolute inset-0 bg-[#09090B]/80 backdrop-blur-sm"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 20 }}
            className="glass-card-strong relative z-10 max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-3xl p-6 sm:p-8"
          >
            <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-4">
              <div>
                <span className="rounded-full bg-[#FFFFFF]/15 px-3 py-1 font-display text-xs font-bold text-[#FFFFFF]">
                  {team.teamId}
                </span>
                <h2 className="mt-2 font-display text-2xl font-extrabold text-white">
                  {team.teamName}
                </h2>
                <p className="text-xs text-[#F4F4F5]">
                  Contest {team.primaryContest} • {contest?.title}
                  {team.problemStatementId ? ` • ${team.problemStatementId}` : ''}
                </p>
              </div>
              <button
                onClick={onClose}
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-[#F4F4F5] hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-2">
              <div className="space-y-4">
                <div className="rounded-2xl border border-white/10 bg-[#121215]/55 p-4 text-sm">
                  <div className="mb-2 flex items-center gap-2 font-display text-xs font-bold tracking-wider text-[#FFFFFF] uppercase">
                    <Sparkles className="h-3.5 w-3.5" /> Contest-Specific Data
                  </div>
                  <div className="space-y-1.5 text-xs text-[#F4F4F5]">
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

                <div className="rounded-2xl border border-white/10 bg-[#121215]/55 p-4 text-xs">
                  <div className="mb-2 flex items-center justify-between">
                    <span className="flex items-center gap-1.5 font-display font-bold tracking-wider text-sky-300 uppercase">
                      <Users className="h-3.5 w-3.5" /> Team Roster ({1 + (team.members?.length || 0)})
                    </span>
                    <span className="inline-flex items-center gap-1 text-[#F4F4F5]">
                      <GitBranch className="h-3 w-3" /> {(team.branches || []).join(', ')}
                    </span>
                  </div>
                  <div className="space-y-2">
                    <div className="rounded-xl border border-[#FFFFFF]/25 bg-[#FFFFFF]/8 p-2.5">
                      <div className="flex items-center justify-between">
                        <strong className="text-white">{team.leader.fullName}</strong>
                        <span className="rounded bg-[#FFFFFF]/20 px-1.5 py-0.5 text-[9px] font-bold text-[#F4F4F5]">
                          LEADER
                        </span>
                      </div>
                      <div className="mt-0.5 text-[#F4F4F5]">
                        {team.leader.registerNumber} • {team.leader.department} • {team.leader.year}
                      </div>
                      <div className="mt-1 flex flex-wrap gap-3 text-[#F4F4F5]">
                        <span className="inline-flex items-center gap-1">
                          <Mail className="h-3 w-3 text-sky-300" /> {team.leader.email}
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <Phone className="h-3 w-3 text-emerald-300" /> {team.leader.phone}
                        </span>
                      </div>
                    </div>

                    {(team.members || []).map((m, idx) => (
                      <div key={idx} className="rounded-xl border border-white/8 bg-white/4 p-2.5">
                        <div className="font-semibold text-zinc-100">{idx + 2}. {m.fullName}</div>
                        <div className="text-[#F4F4F5]/75">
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
