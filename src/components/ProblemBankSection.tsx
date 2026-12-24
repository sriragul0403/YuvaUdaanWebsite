import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { BookOpen, Search, ArrowRight, Lock } from 'lucide-react';
import { CONTESTS, THATHAMANGALAM_PROFILE, getPillarForContest } from '../data/contests';
import { useApp } from '../context/AppContext';

const PROBLEM_CONTESTS = CONTESTS.filter((c) => c.problemStatements && c.problemStatements.length > 0);

export function ProblemBankSection() {
  const [activeNum, setActiveNum] = useState<number>(11);
  const [query, setQuery] = useState('');
  const { getProblemStatementCount } = useApp();

  const currentContest = PROBLEM_CONTESTS.find((c) => c.number === activeNum) || PROBLEM_CONTESTS[0];
  const pillar = getPillarForContest(currentContest.number);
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
    <section
      id="problem-bank"
      className="relative z-10 mx-auto max-w-7xl scroll-mt-20 px-4 py-16 sm:px-6 sm:py-24"
    >
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="flex flex-col items-center text-center"
      >
        <span className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-4 py-1.5 text-[11px] font-bold tracking-[0.18em] text-blue-700 uppercase">
          <BookOpen className="h-3.5 w-3.5 text-blue-600" />
          Live Problem Bank
        </span>
        <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-[#0F172A] sm:text-5xl">
          Browse <span className="text-gold-gradient">All 39 Problem IDs</span>
        </h2>
        <p className="mt-3 max-w-2xl text-sm text-slate-600 sm:text-base">
          Explore Shark Tank Yuva (FM), Net-Zero Audit (NZ), Astra-Sim (DS), Design Thinking (DQ),
          AI for Bharat (AI), and Thathamangalam (TH-01 to TH-10) problem statements with live slots.
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.55, delay: 0.08 }}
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
                  className={`shrink-0 whitespace-nowrap rounded-xl border px-3.5 py-2 text-xs font-bold transition sm:text-sm ${
                    active
                      ? 'border-[#0F172A] bg-[#0F172A] text-white shadow-sm'
                      : 'border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:text-[#0F172A]'
                  }`}
                >
                  {c.code} • {c.shortTitle}
                  <span
                    className={`ml-1.5 rounded-md px-1.5 py-0.5 text-[10px] ${
                      active ? 'bg-white/20 text-white' : 'bg-slate-100 text-slate-500'
                    }`}
                  >
                    {c.problemStatements?.length}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="relative w-full lg:w-72">
            <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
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
        <div className="mt-4 flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-xs text-slate-600">
          <span>
            Showing <strong className="text-[#0F172A]">{currentContest.title}</strong> ({statements.length}{' '}
            statements)
            {currentContest.number === 11 && (
              <span className="ml-2">
                • Max <strong>4 teams</strong> per TH statement (auto-locks at 4/4)
              </span>
            )}
            {currentContest.number === 5 && (
              <span className="ml-2">• DS-6 idea note due 2 Jan 2027</span>
            )}
          </span>
          <Link
            to={`/register?contest=${currentContest.number}`}
            className="inline-flex items-center gap-1 font-bold text-[#0F172A] hover:underline"
          >
            Register for {currentContest.code} <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        {/* Thathamangalam Village Profile */}
        {currentContest.number === 11 && (
          <div className="mt-4 rounded-2xl border border-emerald-200 bg-emerald-50/70 p-4">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
              <div>
                <div className="font-display text-sm font-bold text-emerald-950">
                  {THATHAMANGALAM_PROFILE.village} • Population ~{THATHAMANGALAM_PROFILE.population}
                </div>
                <p className="mt-0.5 text-[11px] text-emerald-800">
                  Core issue: <strong>{THATHAMANGALAM_PROFILE.coreProblem}</strong> — 56 field survey submissions (5 Nov 2026).
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                {THATHAMANGALAM_PROFILE.priorities.map((p) => (
                  <span
                    key={p.label}
                    className="rounded-full border border-emerald-200 bg-white px-2.5 py-1 text-[10px] font-bold text-emerald-800"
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
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.22 }}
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
                      ? 'border-rose-200 bg-rose-50/50 opacity-85'
                      : 'border-slate-200 bg-white hover:border-slate-300 hover:shadow-sm'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span
                          className={`rounded-lg border px-2.5 py-0.5 font-display text-xs font-extrabold ${pillar.border} ${pillar.softBg}`}
                        >
                          {ps.id}
                        </span>
                        <span className="rounded-lg border border-slate-200 bg-slate-50 px-2 py-0.5 text-[10px] font-semibold text-slate-600 uppercase">
                          {ps.domain}
                        </span>
                        {ps.sdg && (
                          <span className="rounded-lg border border-emerald-200 bg-emerald-50 px-2 py-0.5 text-[10px] font-semibold text-emerald-700">
                            {ps.sdg}
                          </span>
                        )}
                      </div>

                      {max ? (
                        <span
                          className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[10px] font-bold ${
                            isFull
                              ? 'border border-rose-200 bg-rose-100 text-rose-700'
                              : 'border border-emerald-200 bg-emerald-50 text-emerald-700'
                          }`}
                        >
                          {isFull && <Lock className="h-3 w-3" />}
                          {isFull ? `FULL (${count}/${max})` : `${count}/${max} taken`}
                        </span>
                      ) : (
                        <span className="text-[11px] font-medium text-slate-500">
                          {count} {count === 1 ? 'team' : 'teams'}
                        </span>
                      )}
                    </div>
                    <h4 className="mt-2.5 font-display text-base font-bold text-[#0F172A]">
                      {ps.title}
                    </h4>
                    <p className="mt-1 text-xs leading-relaxed text-slate-600">{ps.description}</p>
                    {ps.where && (
                      <div className="mt-2 space-y-1 text-[11px] text-slate-500">
                        <div><strong className="text-slate-700">Where:</strong> {ps.where}</div>
                        {ps.whoAffected && (
                          <div><strong className="text-slate-700">Affected:</strong> {ps.whoAffected}</div>
                        )}
                        {ps.surveyData && (
                          <div><strong className="text-slate-700">Survey:</strong> {ps.surveyData}</div>
                        )}
                      </div>
                    )}
                    {ps.note && (
                      <div className="mt-2 inline-block rounded-md border border-amber-200 bg-amber-50 px-2 py-0.5 text-[10px] font-semibold text-amber-800">
                        {ps.note}
                      </div>
                    )}
                  </div>

                  <div className="mt-3.5 flex items-center justify-between gap-3 border-t border-slate-100 pt-3">
                    {max ? (
                      <div className="flex-1">
                        <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-100">
                          <div
                            className={`h-full rounded-full transition-all duration-500 ${
                              isFull ? 'bg-rose-500' : 'bg-emerald-500'
                            }`}
                            style={{ width: `${Math.min(100, (count / max) * 100)}%` }}
                          />
                        </div>
                      </div>
                    ) : (
                      <span className="text-[11px] text-slate-400">Open slot limit</span>
                    )}

                    {isFull ? (
                      <span className="text-[11px] font-bold text-rose-600">Unavailable</span>
                    ) : (
                      <Link
                        to={`/register?contest=${currentContest.number}&problem=${ps.id}`}
                        className="inline-flex items-center gap-1 text-xs font-bold text-[#0F172A] transition hover:text-blue-700"
                      >
                        Pick {ps.id} <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    )}
                  </div>
                </div>
              );
            })}
            {statements.length === 0 && (
              <div className="col-span-full py-8 text-center text-sm text-slate-500">
                No problem statements matched “{query}”.
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </motion.div>
    </section>
  );
}
