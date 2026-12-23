import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ScrollText,
  Sparkles,
  Building2,
  ShieldAlert,
  CheckSquare,
  Scale,
  Quote,
} from 'lucide-react';
import {
  GENERAL_REGULATIONS,
  PATHWAY_STEPS,
  READINESS_CHECKLIST,
  SANCTIONS,
  SCORING_PROCEDURES,
  SPIRIT_QUOTE,
  THREE_PILLARS,
  VENUE_MAP,
  getContestByNumber,
} from '../data/contests';
import { Contest } from '../types';

export function RuleBookSection({
  onSelectContest,
}: {
  onSelectContest: (contest: Contest) => void;
}) {
  const [tab, setTab] = useState<'rules' | 'scoring' | 'checklist'>('rules');

  return (
    <section
      id="rule-book"
      className="relative z-10 mx-auto max-w-7xl scroll-mt-20 overflow-x-clip px-4 py-16 sm:px-6 sm:py-24"
    >
      {/* Spirit of the Day + Edition Badge */}
      <motion.div
        initial={{ opacity: 0, y: 26 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        className="text-center"
      >
        <span className="inline-flex items-center gap-2 rounded-full border border-[#FFFFFF]/35 bg-[#FFFFFF]/10 px-4 py-1.5 text-[11px] font-bold tracking-[0.2em] text-[#F4F4F5] uppercase">
          <ScrollText className="h-3.5 w-3.5 text-[#FFFFFF]" />
          {SPIRIT_QUOTE.edition}
        </span>

        <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
          Official <span className="text-gold-gradient">Rule Book</span> &amp; Venue Map
        </h2>

        <div className="glass-card mx-auto mt-6 max-w-3xl rounded-3xl px-6 py-5 text-center sm:px-8">
          <Quote className="mx-auto h-5 w-5 text-[#FFFFFF]/70" />
          <p className="mt-2 font-display text-lg font-bold text-[#F4F4F5] sm:text-2xl">
            “{SPIRIT_QUOTE.text}”
          </p>
          <p className="mt-1.5 text-xs font-semibold tracking-wider text-[#F4F4F5] uppercase">
            — {SPIRIT_QUOTE.author} • {SPIRIT_QUOTE.occasion}
          </p>
        </div>
      </motion.div>

      {/* Three Pillars: Create | Serve | Express */}
      <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-3">
        {THREE_PILLARS.map((pillar, idx) => (
          <motion.div
            key={pillar.name}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: idx * 0.08 }}
            className="glass-card rounded-3xl p-5"
          >
            <div className="flex items-center justify-between">
              <h3
                className="font-display text-xl font-extrabold"
                style={{ color: pillar.accent }}
              >
                {pillar.name}
              </h3>
              <Sparkles className="h-4 w-4" style={{ color: pillar.accent }} />
            </div>
            <p className="mt-1 text-xs text-[#F4F4F5]">{pillar.tagline}</p>
            <div className="mt-4 flex flex-wrap gap-1.5">
              {pillar.contests.map((num) => {
                const c = getContestByNumber(num);
                if (!c) return null;
                return (
                  <button
                    key={num}
                    type="button"
                    onClick={() => onSelectContest(c)}
                    className="rounded-lg border border-white/12 bg-white/5 px-2.5 py-1 text-[11px] font-semibold text-zinc-100 transition hover:border-[#FFFFFF]/55 hover:bg-[#FFFFFF]/12 hover:text-[#F4F4F5]"
                  >
                    #{num} {c.code}
                  </button>
                );
              })}
            </div>
          </motion.div>
        ))}
      </div>

      {/* 8-Step Official Pathway */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        className="glass-card mt-6 rounded-3xl p-4 sm:p-5"
      >
        <div className="mb-3 text-[11px] font-bold tracking-[0.18em] text-[#FFFFFF] uppercase">
          Article 10 • Official 8-Step Pathway
        </div>
        <div className="flex flex-nowrap gap-2 overflow-x-auto pb-1 lg:grid lg:grid-cols-8 lg:overflow-visible lg:pb-0">
          {PATHWAY_STEPS.map((p) => (
            <div
              key={p.step}
              className="min-w-[115px] shrink-0 rounded-2xl border border-white/10 bg-[#121215]/55 px-3 py-2.5 text-center lg:min-w-0"
            >
              <div className="mx-auto flex h-6 w-6 items-center justify-center rounded-full bg-gradient-to-br from-white to-zinc-300 font-display text-[11px] font-extrabold text-white">
                {p.step}
              </div>
              <div className="mt-1.5 font-display text-xs font-bold text-white">{p.title}</div>
              <div className="text-[10px] text-[#F4F4F5]/75">{p.date}</div>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Floor-by-Floor Venue Map + Rule Book Tabs */}
      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Venue Map */}
        <motion.div
          initial={{ opacity: 0, x: -24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          className="glass-card rounded-3xl p-5 sm:p-6 lg:col-span-5"
        >
          <div className="flex items-center gap-2 font-display text-sm font-bold tracking-wider text-[#FFFFFF] uppercase">
            <Building2 className="h-4 w-4" />
            Floor-by-Floor Venue Map (8 Jan)
          </div>
          <div className="mt-4 space-y-2.5">
            {VENUE_MAP.map((row) => (
              <div
                key={row.floor}
                className="flex flex-col gap-1 rounded-2xl border border-white/8 bg-[#121215]/55 px-3.5 py-2.5 sm:flex-row sm:items-center sm:gap-3"
              >
                <span className="w-24 shrink-0 font-display text-xs font-extrabold text-[#F4F4F5]">
                  {row.floor}
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {row.zones.map((z) => (
                    <span
                      key={z}
                      className="rounded-lg border border-white/10 bg-white/5 px-2 py-0.5 text-[11px] text-[#F4F4F5]"
                    >
                      {z}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Regulations / Scoring / Checklist */}
        <motion.div
          initial={{ opacity: 0, x: 24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          className="glass-card flex flex-col rounded-3xl p-5 sm:p-6 lg:col-span-7"
        >
          <div className="flex flex-nowrap gap-1.5 overflow-x-auto pb-1">
            {[
              { id: 'rules' as const, label: 'Articles 2–9', icon: ShieldAlert },
              { id: 'scoring' as const, label: 'Scoring & Objections', icon: Scale },
              { id: 'checklist' as const, label: 'Readiness Checklist', icon: CheckSquare },
            ].map((item) => {
              const Icon = item.icon;
              const active = tab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setTab(item.id)}
                  className={`inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-xl px-3.5 py-2 text-xs font-bold transition ${
                    active
                      ? 'bg-gradient-to-r from-white to-zinc-300 text-white'
                      : 'border border-white/10 bg-white/4 text-[#F4F4F5] hover:text-white'
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" />
                  {item.label}
                </button>
              );
            })}
          </div>

          <AnimatePresence mode="wait">
            {tab === 'rules' && (
              <motion.div
                key="rules"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.22 }}
                className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2"
              >
                {GENERAL_REGULATIONS.map((reg) => (
                  <div
                    key={reg.article}
                    className="rounded-2xl border border-white/8 bg-[#121215]/55 p-3.5"
                  >
                    <div className="text-[10px] font-bold tracking-wider text-[#FFFFFF] uppercase">
                      {reg.article} • {reg.title}
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-[#F4F4F5]">{reg.text}</p>
                  </div>
                ))}
              </motion.div>
            )}

            {tab === 'scoring' && (
              <motion.div
                key="scoring"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.22 }}
                className="mt-4 space-y-4"
              >
                <div>
                  <h4 className="font-display text-xs font-bold tracking-wider text-[#FFFFFF] uppercase">
                    Articles 12 &amp; 13 • Scoring &amp; 15-Minute Objection Window
                  </h4>
                  <ul className="mt-2.5 space-y-2 text-xs leading-relaxed text-[#F4F4F5]">
                    {SCORING_PROCEDURES.map((line, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-[#FFFFFF]" />
                        <span>{line}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-2xl border border-rose-400/30 bg-rose-950/20 p-4">
                  <h4 className="font-display text-xs font-bold tracking-wider text-rose-300 uppercase">
                    Article 14 • Grounds for Disqualification
                  </h4>
                  <ul className="mt-2 grid grid-cols-1 gap-1.5 text-xs text-rose-100/90 sm:grid-cols-2">
                    {SANCTIONS.map((s) => (
                      <li key={s} className="flex items-start gap-2">
                        <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-rose-400" />
                        <span>{s}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            )}

            {tab === 'checklist' && (
              <motion.div
                key="checklist"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.22 }}
                className="mt-4 space-y-2.5"
              >
                {READINESS_CHECKLIST.map((item, i) => (
                  <div
                    key={i}
                    className="flex items-start gap-3 rounded-2xl border border-emerald-400/20 bg-emerald-950/15 px-4 py-3 text-xs text-zinc-100"
                  >
                    <CheckSquare className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                    <span>{item}</span>
                  </div>
                ))}
                <p className="pt-2 text-center text-[11px] font-semibold text-[#F4F4F5]/85">
                  “{SPIRIT_QUOTE.motto}”
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
