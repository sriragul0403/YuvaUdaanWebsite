import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { BookOpen, Search, ArrowRight, Lock } from 'lucide-react';
import { CONTESTS, THATHAMANGALAM_PROFILE } from '../data/contests';
import { useApp } from '../context/AppContext';

const PROBLEM_CONTESTS = CONTESTS.filter((c) => c.problemStatements && c.problemStatements.length > 0);

export function ProblemBankSection() {
  const [activeNum, setActiveNum] = useState<number>(11); // Default highlight Thathamangalam TH-01..TH-10
  const [query, setQuery] = useState('');
  const { getProblemStatementCount } = useApp();

  const currentContest = PROBLEM_CONTESTS.find((c) => c.number === activeNum) || PROBLEM_CONTESTS[0];
  const statements = (currentContest.problemStatements || []).filter((ps) => {
    if (!query.trim()) return true;
    const q = query.toLowerCase();
    return (
      ps.id.toLowerCase().includes(q) ||
      ps.title.toLowerCase().includes(q) ||
      ps.domain.toLowerCase().includes(q) ||
      ps.description.toLowerCase().includes(q)
    );
  });

  return (
    <section id="problem-bank" className="relative z-10 mx-auto max-w-7xl scroll-mt-20 px-4 py-16 sm:px-6 sm:py-24">
      <motion.div
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        className="flex flex-col items-center text-center"
      >
        <span className="inline-flex items-center gap-2 rounded-full border border-sky-400/30 bg-sky-500/10 px-4 py-1.5 text-[11px] font-bold tracking-[0.2em] text-sky-200 uppercase">
          <BookOpen className="h-3.5 w-3.5 text-sky-300" />
          Live Problem Bank
        </span>
        <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
          Browse <span className="text-gold-gradient">All 39 Problem IDs</span>
        </h2>
        <p className="mt-3 max-w-2xl text-sm text-[#F4F4F5] sm:text-base">
          Explore Shark Tank Yuva (FM), Net-Zero Audit (NZ), Astra-Sim (DS), Design Thinking (DQ),
          AI for Bharat (AI), and Thathamangalam (TH-01 to TH-10) problem statements with live slots.
        </p>
      </motion.div>

      {/* Contest Switcher & Search */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.6, delay: 0.1 }}
        className="glass-card mt-10 rounded-3xl p-4 sm:p-6"
      >
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-nowrap gap-2 overflow-x-auto pb-1 lg:flex-wrap lg:overflow-visible lg:pb-0">
            {PROBLEM_CONTESTS.map((c) => {
              const active = c.number === activeNum;
              return (
                <button
                  key={c.number}
                  onClick={() => {
                    setActiveNum(c.number);
                    setQuery('');
                  }}
                  className={`relative shrink-0 whitespace-nowrap rounded-xl border px-3 py-1.5 text-xs font-bold transition sm:px-3.5 sm:py-2 sm:text-sm ${
                    active
                      ? 'border-[#FFFFFF] bg-gradient-to-r from-[#FFFFFF]/20 to-[#71717A]/20 text-[#F4F4F5] shadow-[0_0_20px_rgba(255,255,255,0.18)]'
                      : 'border-white/10 bg-white/4 text-[#F4F4F5] hover:border-white/25 hover:text-white'
                  }`}
                >
                  {c.code} • {c.shortTitle}
                  <span className="ml-1.5 rounded-md bg-white/10 px-1.5 py-0.5 text-[10px]">
                    {c.problemStatements?.length}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="relative w-full lg:w-72">
            <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#F4F4F5]/75" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search ID, domain, keyword..."
              className="glass-input w-full rounded-xl py-2.5 pr-4 pl-10 text-sm"
            />
          </div>
        </div>

        {/* Info Strip */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-white/8 bg-[#09090B]/60 px-4 py-2.5 text-xs text-[#F4F4F5]">
          <span>
            Showing <strong className="text-[#FFFFFF]">{currentContest.title}</strong> ({statements.length}{' '}
            statements)
            {currentContest.number === 11 && (
              <span className="ml-2 text-[#F4F4F5]">
                • Max <strong>4 teams</strong> per TH statement (auto-locks at 4/4)
              </span>
            )}
            {currentContest.number === 5 && (
              <span className="ml-2 text-[#F4F4F5]">• DS-6 idea note due 2 Jan 2027</span>
            )}
          </span>
          <Link
            to={`/register?contest=${currentContest.number}`}
            className="inline-flex items-center gap-1 font-semibold text-[#FFFFFF] hover:underline"
          >
            Register for {currentContest.code} <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        {/* Thathamangalam Village Survey Profile Banner (only on Contest 11) */}
        {currentContest.number === 11 && (
          <div className="mt-4 rounded-2xl border border-[#71717A]/35 bg-gradient-to-r from-[#71717A]/12 via-[#FFFFFF]/8 to-transparent p-4">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
              <div>
                <div className="font-display text-sm font-bold text-[#F4F4F5]">
                  {THATHAMANGALAM_PROFILE.village} • Population ~{THATHAMANGALAM_PROFILE.population}
                </div>
                <p className="mt-0.5 text-[11px] text-[#F4F4F5]">
                  Core issue: <strong className="text-white">{THATHAMANGALAM_PROFILE.coreProblem}</strong> — based on 56 field survey submissions (5 Nov 2026).
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                {THATHAMANGALAM_PROFILE.priorities.map((p) => (
                  <span
                    key={p.label}
                    className="rounded-full border border-[#FFFFFF]/35 bg-[#09090B]/70 px-2.5 py-1 text-[10px] font-bold text-[#F4F4F5]"
                  >
                    {p.label}: {p.pct}%
                  </span>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Problem Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={`${activeNum}-${query}`}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25 }}
            className="mt-5 grid grid-cols-1 gap-3.5 md:grid-cols-2"
          >
            {statements.map((ps) => {
              const count = getProblemStatementCount(ps.id);
              const max = ps.maxTeams;
              const isFull = max ? count >= max : false;

              return (
                <div
                  key={ps.id}
                  className={`flex flex-col justify-between rounded-2xl border p-4 transition ${
                    isFull
                      ? 'border-rose-400/30 bg-rose-950/20 opacity-85'
                      : 'border-white/10 bg-[#121215]/55 hover:border-[#FFFFFF]/40'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span className="rounded-lg bg-[#FFFFFF]/15 px-2.5 py-1 font-display text-xs font-extrabold text-[#FFFFFF]">
                          {ps.id}
                        </span>
                        <span className="rounded-lg border border-white/10 bg-white/5 px-2 py-0.5 text-[10px] font-semibold text-[#F4F4F5] uppercase">
                          {ps.domain}
                        </span>
                        {ps.sdg && (
                          <span className="rounded-lg border border-emerald-400/30 bg-emerald-500/10 px-2 py-0.5 text-[10px] font-semibold text-emerald-300">
                            {ps.sdg}
                          </span>
                        )}
                      </div>

                      {max ? (
                        <span
                          className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[10px] font-bold ${
                            isFull
                              ? 'border border-rose-400/40 bg-rose-500/20 text-rose-300'
                              : 'border border-emerald-400/35 bg-emerald-500/12 text-emerald-300'
                          }`}
                        >
                          {isFull && <Lock className="h-3 w-3" />}
                          {isFull ? `FULL (${count}/${max})` : `${count}/${max} taken`}
                        </span>
                      ) : (
                        <span className="text-[11px] font-medium text-[#F4F4F5]/75">
                          {count} {count === 1 ? 'team' : 'teams'}
                        </span>
                      )}
                    </div>
                    <h4 className="mt-2.5 font-display text-base font-bold text-white">
                      {ps.title}
                    </h4>
                    <p className="mt-1 text-xs leading-relaxed text-[#F4F4F5]">{ps.description}</p>
                    {ps.where && (
                      <div className="mt-2 space-y-1 text-[11px] text-[#F4F4F5]/75">
                        <div><strong className="text-[#F4F4F5]">Where:</strong> {ps.where}</div>
                        {ps.whoAffected && (
                          <div><strong className="text-[#F4F4F5]">Affected:</strong> {ps.whoAffected}</div>
                        )}
                        {ps.surveyData && (
                          <div className="text-[#F4F4F5]/85"><strong>Survey:</strong> {ps.surveyData}</div>
                        )}
                      </div>
                    )}
                    {ps.note && (
                      <div className="mt-2 inline-block rounded-md border border-[#71717A]/35 bg-[#71717A]/12 px-2 py-0.5 text-[10px] font-semibold text-[#F4F4F5]">
                        {ps.note}
                      </div>
                    )}
                  </div>

                  <div className="mt-3.5 flex items-center justify-between gap-3 border-t border-white/8 pt-3">
                    {max ? (
                      <div className="flex-1">
                        <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#121215]">
                          <div
                            className={`h-full rounded-full transition-all duration-500 ${
                              isFull
                                ? 'bg-rose-500'
                                : 'bg-gradient-to-r from-emerald-400 to-[#FFFFFF]'
                            }`}
                            style={{ width: `${Math.min(100, (count / max) * 100)}%` }}
                          />
                        </div>
                      </div>
                    ) : (
                      <span className="text-[11px] text-[#F4F4F5]/75">Open slot limit</span>
                    )}

                    {isFull ? (
                      <span className="text-[11px] font-bold text-rose-300">Unavailable</span>
                    ) : (
                      <Link
                        to={`/register?contest=${currentContest.number}&problem=${ps.id}`}
                        className="inline-flex items-center gap-1 text-xs font-bold text-[#FFFFFF] transition hover:text-[#F4F4F5]"
                      >
                        Pick {ps.id} <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    )}
                  </div>
                </div>
              );
            })}
            {statements.length === 0 && (
              <div className="col-span-full py-8 text-center text-sm text-[#F4F4F5]/75">
                No problem statements matched “{query}”.
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </motion.div>
    </section>
  );
}
