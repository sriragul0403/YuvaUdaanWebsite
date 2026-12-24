import { useState } from 'react';
import { motion } from 'framer-motion';
import { Users, MapPin, ArrowUpRight, GitBranch, Sparkles, UserCheck } from 'lucide-react';
import { CONTESTS, getContestPoster, getPillarForContest } from '../data/contests';
import { Contest } from '../types';
import { DynamicIcon } from './ContestIcon';
import { useApp } from '../context/AppContext';

function ContestCard({
  contest,
  index,
  onSelect,
}: {
  contest: Contest;
  index: number;
  onSelect: (c: Contest) => void;
}) {
  const { getContestTeamCount } = useApp();
  const pillar = getPillarForContest(contest.number);

  const regCount = getContestTeamCount(contest.number);
  const slotsLeft = contest.slotCap ? Math.max(0, contest.slotCap - regCount) : null;
  const isFull = contest.slotCap ? slotsLeft === 0 : false;
  const fillPct = contest.slotCap ? Math.min(100, (regCount / contest.slotCap) * 100) : 0;

  return (
    <motion.button
      type="button"
      onClick={() => onSelect(contest)}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.14 }}
      transition={{ duration: 0.52, delay: (index % 3) * 0.06, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -5 }}
      className="glass-card group relative flex h-full w-full flex-col overflow-hidden rounded-3xl p-6 text-left transition-all duration-200 hover:border-slate-300 hover:shadow-[0_20px_44px_-18px_rgba(15,23,42,0.16)]"
    >
      {/* Pillar Top Accent Bar */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-[3px]"
        style={{ backgroundColor: pillar.color }}
      />

      {/* Event Poster Preview */}
      <div className="mb-4 w-full overflow-hidden rounded-2xl border border-slate-200 bg-slate-50">
        <img
          src={getContestPoster(contest.number)}
          alt={`${contest.title} poster`}
          loading="lazy"
          className="aspect-[3/4] w-full object-contain transition-transform duration-300 group-hover:scale-[1.02]"
        />
      </div>

      <div className="flex w-full items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <div
            className={`flex h-12 w-12 items-center justify-center rounded-2xl border transition-transform duration-300 group-hover:scale-105 ${pillar.border} ${pillar.softBg}`}
          >
            <DynamicIcon name={contest.icon} className="h-5 w-5" style={{ color: pillar.color }} />
          </div>
          <span className="font-display text-2xl font-extrabold tracking-tight text-slate-200">
            {String(contest.number).padStart(2, '0')}
          </span>
        </div>

        <div className="flex flex-col items-end gap-1.5">
          <span
            className={`rounded-full border px-2.5 py-0.5 text-[10px] font-bold tracking-wider uppercase ${pillar.border} ${pillar.softBg}`}
          >
            {`${pillar.name} • #${contest.number}`}
          </span>

          {contest.slotCap ? (
            <span
              className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold ${
                isFull
                  ? 'border border-rose-200 bg-rose-50 text-rose-700'
                  : 'border border-slate-200 bg-slate-50 text-slate-700'
              }`}
            >
              {isFull ? 'FULL (60/60)' : `${slotsLeft} / ${contest.slotCap} Left`}
            </span>
          ) : (
            <span className="text-[10px] font-semibold text-slate-500">
              {regCount} {regCount === 1 ? 'team' : 'teams'} in
            </span>
          )}
        </div>
      </div>

      <h3 className="mt-4 font-display text-xl font-bold text-[#0F172A] transition-colors group-hover:text-slate-900">
        {contest.title}
      </h3>
      <p className="mt-1.5 flex-1 text-sm leading-relaxed text-slate-600">{contest.tagline}</p>

      {/* Highlights */}
      <div className="mt-4 flex flex-wrap gap-1.5">
        {contest.crossBranchRequired && (
          <span className="inline-flex items-center gap-1 rounded-lg border border-emerald-200 bg-emerald-50 px-2 py-0.5 text-[10px] font-semibold text-emerald-700">
            <GitBranch className="h-3 w-3" /> Cross-Branch ≥2
          </span>
        )}
        {contest.highlights
          .filter((h) => !(contest.crossBranchRequired && h.toLowerCase().includes('cross-branch')))
          .slice(0, contest.crossBranchRequired ? 1 : 2)
          .map((h) => (
            <span
              key={h}
              className="rounded-lg border border-slate-200 bg-slate-50 px-2 py-0.5 text-[10px] font-medium text-slate-600"
            >
              {h}
            </span>
          ))}
      </div>

      {/* Live Capacity Bar */}
      {contest.slotCap && (
        <div className="mt-4">
          <div className="mb-1 flex justify-between text-[10px] font-semibold text-slate-500">
            <span>Runway Slots Claimed</span>
            <span className="text-slate-800">
              {regCount}/{contest.slotCap}
            </span>
          </div>
          <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-100">
            <motion.div
              initial={{ width: 0 }}
              whileInView={{ width: `${fillPct}%` }}
              viewport={{ once: true }}
              transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
              className={`h-full rounded-full ${isFull ? 'bg-rose-500' : 'bg-[#D97706]'}`}
            />
          </div>
        </div>
      )}

      {/* Faculty & Student Coordinators */}
      <div className="mt-4 space-y-1.5 text-[11px]">
        <div
          className="flex items-center gap-1.5 text-slate-700"
          title={`Faculty Coordinator: ${contest.facultyCoordinator}`}
        >
          <UserCheck className="h-3.5 w-3.5 shrink-0 text-slate-500" />
          <span className="truncate font-medium">{contest.facultyCoordinator}</span>
        </div>
        {contest.studentCoordinators && (
          <div
            className="flex items-center gap-1.5 text-slate-500"
            title={`Student Coordinator(s): ${contest.studentCoordinators}`}
          >
            <Users className="h-3.5 w-3.5 shrink-0 text-slate-400" />
            <span className="truncate">{contest.studentCoordinators}</span>
          </div>
        )}
      </div>

      {/* Footer Meta */}
      <div className="mt-3 flex w-full items-center justify-between gap-2 border-t border-slate-100 pt-3.5 text-xs text-slate-500">
        <div className="flex min-w-0 items-center gap-3">
          <span className="inline-flex shrink-0 items-center gap-1 font-semibold text-slate-700">
            <Users className="h-3.5 w-3.5" style={{ color: pillar.color }} />
            {contest.minTeamSize === contest.maxTeamSize
              ? contest.minTeamSize
              : `${contest.minTeamSize}–${contest.maxTeamSize}`}
          </span>
          <span className="inline-flex min-w-0 items-center gap-1 truncate">
            <MapPin className="h-3.5 w-3.5 shrink-0 text-slate-400" />
            <span className="truncate">{contest.venue.split('•')[0].trim()}</span>
          </span>
        </div>
        <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-slate-700 transition-all duration-200 group-hover:border-[#0F172A] group-hover:bg-[#0F172A] group-hover:text-white">
          <ArrowUpRight className="h-4 w-4" />
        </span>
      </div>
    </motion.button>
  );
}

type FilterKey = 'all' | 'create' | 'serve' | 'express';

export function ContestsExplorer({ onSelectContest }: { onSelectContest: (c: Contest) => void }) {
  const [filter, setFilter] = useState<FilterKey>('all');

  const filtered = CONTESTS.filter((c) => {
    if (filter === 'all') return true;
    const pillar = getPillarForContest(c.number).name.toLowerCase();
    return pillar === filter;
  });

  const tabs: { id: FilterKey; label: string; count: number; dot?: string }[] = [
    { id: 'all', label: 'All Contests', count: 11 },
    { id: 'create', label: 'Create', count: 5, dot: '#2563EB' },
    { id: 'serve', label: 'Serve', count: 3, dot: '#059669' },
    { id: 'express', label: 'Express', count: 3, dot: '#D97706' },
  ];

  return (
    <section
      id="contests"
      className="relative z-10 mx-auto max-w-7xl scroll-mt-20 px-4 py-16 sm:px-6 sm:py-24"
    >
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="flex flex-col items-center text-center"
      >
        <span className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-1.5 text-[11px] font-bold tracking-[0.18em] text-slate-600 uppercase shadow-sm">
          <Sparkles className="h-3.5 w-3.5 text-[#2563EB]" />
          Part C • Contest Sheets
        </span>
        <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-[#0F172A] sm:text-5xl">
          Choose From <span className="text-gold-gradient">11 Official Contests</span>
        </h2>
        <p className="mt-3 max-w-2xl text-sm text-slate-600 sm:text-base">
          Tap any contest sheet to open full steps, rules, venue, timing, bring list, 100-mark
          judging rubric, and direct registration.
        </p>

        {/* Animated Filter Pills */}
        <div className="glass-card mt-8 flex max-w-full flex-wrap items-center justify-center gap-1 rounded-2xl p-1.5">
          {tabs.map((tab) => {
            const active = filter === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setFilter(tab.id)}
                className={`relative shrink-0 whitespace-nowrap rounded-xl px-3 py-1.5 text-xs font-bold transition sm:px-4 sm:py-2 ${
                  active ? 'text-white' : 'text-slate-600 hover:text-[#0F172A]'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="contestFilterPill"
                    transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                    className="absolute inset-0 rounded-xl bg-[#0F172A] shadow-sm"
                  />
                )}
                <span className="relative z-10 inline-flex items-center gap-1.5">
                  {tab.dot && (
                    <span
                      className="h-2 w-2 rounded-full"
                      style={{ backgroundColor: active ? '#FFFFFF' : tab.dot }}
                    />
                  )}
                  <span>{tab.label}</span>
                  <span
                    className={`rounded-full px-1.5 py-0.5 text-[10px] leading-none ${
                      active ? 'bg-white/20 text-white' : 'bg-slate-100 text-slate-500'
                    }`}
                  >
                    {tab.count}
                  </span>
                </span>
              </button>
            );
          })}
        </div>
      </motion.div>

      <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((contest, idx) => (
          <ContestCard
            key={contest.id}
            contest={contest}
            index={idx}
            onSelect={onSelectContest}
          />
        ))}
      </div>
    </section>
  );
}
