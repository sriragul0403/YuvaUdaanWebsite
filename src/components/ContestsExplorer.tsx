import { useState, MouseEvent } from 'react';
import { motion } from 'framer-motion';
import { Users, MapPin, ArrowUpRight, GitBranch, Sparkles, UserCheck } from 'lucide-react';
import { CONTESTS } from '../data/contests';
import { Contest } from '../types';
import { DynamicIcon } from './ContestIcon';
import { useApp } from '../context/AppContext';

function SpotlightContestCard({
  contest,
  index,
  onSelect,
}: {
  contest: Contest;
  index: number;
  onSelect: (c: Contest) => void;
}) {
  const { getContestTeamCount } = useApp();
  const [coords, setCoords] = useState({ x: 0, y: 0, active: false });

  const regCount = getContestTeamCount(contest.number);
  const slotsLeft = contest.slotCap ? Math.max(0, contest.slotCap - regCount) : null;
  const isFull = contest.slotCap ? slotsLeft === 0 : false;
  const fillPct = contest.slotCap ? Math.min(100, (regCount / contest.slotCap) * 100) : 0;

  const handleMouseMove = (e: MouseEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setCoords({ x: e.clientX - rect.left, y: e.clientY - rect.top, active: true });
  };

  return (
    <motion.button
      type="button"
      onClick={() => onSelect(contest)}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setCoords((p) => ({ ...p, active: false }))}
      initial={{ opacity: 0, y: 40, scale: 0.96 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.14 }}
      transition={{
        duration: 0.62,
        delay: (index % 3) * 0.08,
        ease: [0.22, 1, 0.36, 1],
      }}
      whileHover={{ y: -6 }}
      className="glass-card group relative flex h-full w-full flex-col overflow-hidden rounded-3xl p-6 text-left transition-colors duration-300 hover:border-[#FFFFFF]/50"
    >
      {/* Interactive cursor spotlight */}
      <div
        className="pointer-events-none absolute -inset-px rounded-3xl transition-opacity duration-300"
        style={{
          opacity: coords.active ? 1 : 0,
          background: `radial-gradient(360px circle at ${coords.x}px ${coords.y}px, ${contest.accentColor}24, transparent 45%)`,
        }}
      />

      {/* Top Accent Bar */}
      <div
        className="pointer-events-none absolute inset-x-6 top-0 h-[2px] opacity-60 transition-opacity group-hover:opacity-100"
        style={{
          background: `linear-gradient(90deg, transparent, ${contest.accentColor}, transparent)`,
        }}
      />

      <div className="relative flex w-full items-start justify-between gap-3">
        <div
          className="flex h-12 w-12 items-center justify-center rounded-2xl border border-white/12 bg-[#121215]/90 transition-transform duration-300 group-hover:scale-110"
          style={{ boxShadow: `0 0 22px ${contest.accentColor}30` }}
        >
          <DynamicIcon name={contest.icon} className="h-5 w-5" style={{ color: contest.accentColor }} />
        </div>

        <div className="flex flex-col items-end gap-1.5">
          <span
            className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold tracking-wider uppercase ${
              contest.type === 'primary'
                ? 'border border-[#FFFFFF]/30 bg-[#FFFFFF]/10 text-[#F4F4F5]'
                : 'border border-emerald-400/35 bg-emerald-500/12 text-emerald-300'
            }`}
          >
            {contest.type === 'primary' ? `Contest ${contest.number}` : `Add-On #${contest.number}`}
          </span>

          {contest.slotCap ? (
            <span
              className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold tracking-wide ${
                isFull
                  ? 'border border-rose-400/40 bg-rose-500/18 text-rose-300'
                  : 'border border-[#71717A]/45 bg-[#71717A]/16 text-[#F4F4F5]'
              }`}
            >
              {isFull ? 'FULL (60/60)' : `${slotsLeft} / ${contest.slotCap} Left`}
            </span>
          ) : (
            <span className="text-[10px] font-semibold text-[#F4F4F5]/75">
              {regCount} {regCount === 1 ? 'team' : 'teams'} in
            </span>
          )}
        </div>
      </div>

      <h3 className="relative mt-5 font-display text-xl font-bold text-white transition-colors group-hover:text-[#FFFFFF]">
        {contest.title}
      </h3>
      <p className="relative mt-1.5 flex-1 text-sm leading-relaxed text-[#F4F4F5]">
        {contest.tagline}
      </p>

      {/* Highlight Tags */}
      <div className="relative mt-4 flex flex-wrap gap-1.5">
        {contest.crossBranchRequired && (
          <span className="inline-flex items-center gap-1 rounded-lg border border-[#71717A]/35 bg-[#71717A]/12 px-2 py-0.5 text-[10px] font-semibold text-[#F4F4F5]">
            <GitBranch className="h-3 w-3" /> Cross-Branch ≥2
          </span>
        )}
        {contest.highlights
          .filter((h) => !(contest.crossBranchRequired && h.toLowerCase().includes('cross-branch')))
          .slice(0, contest.crossBranchRequired ? 1 : 2)
          .map((h) => (
            <span
              key={h}
              className="rounded-lg border border-white/10 bg-white/5 px-2 py-0.5 text-[10px] font-medium text-[#F4F4F5]"
            >
              {h}
            </span>
          ))}
      </div>

      {/* Live Capacity Bar for Sustainable Fashion */}
      {contest.slotCap && (
        <div className="relative mt-4">
          <div className="mb-1 flex justify-between text-[10px] font-semibold text-[#F4F4F5]/75">
            <span>Runway Slots Claimed</span>
            <span className="text-[#FFFFFF]">{regCount}/{contest.slotCap}</span>
          </div>
          <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#121215]/90">
            <motion.div
              initial={{ width: 0 }}
              whileInView={{ width: `${fillPct}%` }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              className={`h-full rounded-full ${
                isFull
                  ? 'bg-rose-500'
                  : 'bg-gradient-to-r from-white to-zinc-300'
              }`}
            />
          </div>
        </div>
      )}

      {/* Faculty Coordinator */}
      <div className="relative mt-3.5 flex items-center gap-1.5 text-[11px] text-zinc-300">
        <UserCheck className="h-3.5 w-3.5 shrink-0 text-white/75" />
        <span className="truncate">{contest.facultyCoordinator}</span>
      </div>

      {/* Footer Meta */}
      <div className="relative mt-3 flex w-full items-center justify-between gap-2 border-t border-white/8 pt-3.5 text-xs text-[#F4F4F5]/75">
        <div className="flex min-w-0 items-center gap-3">
          <span className="inline-flex shrink-0 items-center gap-1 text-[#F4F4F5]">
            <Users className="h-3.5 w-3.5 text-[#FFFFFF]" />
            {contest.minTeamSize}–{contest.maxTeamSize}
          </span>
          <span className="inline-flex min-w-0 items-center gap-1 truncate">
            <MapPin className="h-3.5 w-3.5 shrink-0 text-[#F4F4F5]" />
            <span className="truncate">{contest.venue.split('•')[0].trim()}</span>
          </span>
        </div>
        <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border border-[#FFFFFF]/25 bg-[#FFFFFF]/10 text-[#FFFFFF] transition-all duration-300 group-hover:bg-[#FFFFFF] group-hover:text-black">
          <ArrowUpRight className="h-4 w-4" />
        </span>
      </div>
    </motion.button>
  );
}

export function ContestsExplorer({ onSelectContest }: { onSelectContest: (c: Contest) => void }) {
  const [filter, setFilter] = useState<'all' | 'primary' | 'addon'>('all');

  const filtered =
    filter === 'all' ? CONTESTS : CONTESTS.filter((c) => c.type === filter);

  const tabs: { id: 'all' | 'primary' | 'addon'; label: string; mobileLabel: string; count: number }[] = [
    { id: 'all', label: 'All Contests', mobileLabel: 'All Contests', count: 11 },
    { id: 'primary', label: 'Primary (Pick 1)', mobileLabel: 'Primary (1)', count: 8 },
    { id: 'addon', label: 'Add-On Contests', mobileLabel: 'Add-On', count: 3 },
  ];

  return (
    <section id="contests" className="relative z-10 mx-auto max-w-7xl scroll-mt-20 px-4 py-16 sm:px-6 sm:py-24">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.68, ease: [0.22, 1, 0.36, 1] }}
        className="flex flex-col items-center text-center"
      >
        <span className="inline-flex items-center gap-2 rounded-full border border-[#FFFFFF]/30 bg-[#FFFFFF]/10 px-4 py-1.5 text-[11px] font-bold tracking-[0.2em] text-[#F4F4F5] uppercase">
          <Sparkles className="h-3.5 w-3.5 text-[#FFFFFF]" />
          Interactive Contest Explorer
        </span>
        <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
          Choose From <span className="text-gold-gradient">11 Flagship Contests</span>
        </h2>
        <p className="mt-3 max-w-2xl text-sm text-[#F4F4F5] sm:text-base">
          Tap any card to slide open full rules, venue, exact timing, bring list, 100-mark judging
          rubric, and direct contest registration.
        </p>

        {/* Animated Filter Pills — Always Single Line on Mobile & Desktop */}
        <div className="glass-card mt-8 inline-flex max-w-full flex-nowrap items-center justify-center gap-0.5 rounded-2xl p-1 sm:gap-1 sm:p-1.5">
          {tabs.map((tab) => {
            const active = filter === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setFilter(tab.id)}
                className={`relative shrink-0 whitespace-nowrap rounded-xl px-2.5 py-1.5 text-[10.5px] font-bold transition sm:px-4 sm:py-2 sm:text-sm ${
                  active ? 'text-white' : 'text-[#F4F4F5] hover:text-white'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="contestFilterPill"
                    transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                    className="absolute inset-0 rounded-xl bg-gradient-to-r from-white to-zinc-300 shadow-[0_0_20px_rgba(255,255,255,0.4)]"
                  />
                )}
                <span className="relative z-10 inline-flex items-center gap-1 sm:gap-1.5">
                  <span className="sm:hidden">{tab.mobileLabel}</span>
                  <span className="hidden sm:inline">{tab.label}</span>
                  <span
                    className={`rounded-full px-1 py-0.5 text-[9px] leading-none sm:px-1.5 sm:text-[10px] ${
                      active ? 'bg-white/20 text-white' : 'bg-white/10 text-[#F4F4F5]'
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

      {/* Cards Grid */}
      <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((contest, idx) => (
          <SpotlightContestCard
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
