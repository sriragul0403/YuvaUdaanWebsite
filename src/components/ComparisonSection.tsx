import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { AlertTriangle, Handshake, MapPin, Check, ArrowRight } from 'lucide-react';

export function ComparisonSection() {
  return (
    <section className="relative z-10 mx-auto max-w-6xl overflow-x-clip px-4 py-16 sm:px-6 sm:py-24">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="text-center"
      >
        <span className="inline-flex items-center gap-2 rounded-full border border-amber-200 bg-amber-50 px-4 py-1.5 text-[11px] font-bold tracking-[0.18em] text-amber-800 uppercase">
          <AlertTriangle className="h-3.5 w-3.5 text-amber-600" />
          No Confusion Guide
        </span>
        <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-[#0F172A] sm:text-5xl">
          Contest 1 <span className="text-slate-400">vs.</span>{' '}
          <span className="text-emerald-600">Contest 11</span>
        </h2>
        <p className="mx-auto mt-3 max-w-2xl text-sm text-slate-600 sm:text-base">
          Both tackle real community problems with cross-branch teams, but the source of the
          problem is different. Read carefully before registering.
        </p>
      </motion.div>

      <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
        {/* Contest 1 Card */}
        <motion.div
          initial={{ opacity: 0, x: -28 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="glass-card relative flex flex-col overflow-hidden rounded-3xl border-emerald-200 p-7"
        >
          <div className="absolute inset-x-0 top-0 h-[3px] bg-blue-600" />
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-blue-200 bg-blue-50">
              <Handshake className="h-6 w-6 text-blue-600" />
            </div>
            <div>
              <div className="text-[11px] font-bold tracking-widest text-blue-600 uppercase">
                Contest 1 • Code: CC
              </div>
              <h3 className="font-display text-2xl font-extrabold text-[#0F172A]">
                Community Connect Challenge
              </h3>
            </div>
          </div>

          <p className="mt-4 text-sm leading-relaxed text-slate-600">
            <strong className="text-[#0F172A]">You find the problem</strong> by visiting a real community during the winter
            vacation <span className="font-semibold text-blue-700">(any community except Thathamangalam)</span>.
          </p>

          <ul className="mt-5 flex-1 space-y-2.5 text-sm text-slate-700">
            {[
              'Visit is COMPULSORY (22–31 Dec, ≥3 members, talk to ≥10 people)',
              'Signed Problem Card due 31 Dec • Proof Folder due 5 Jan',
              'Main marks: Proof of visit (25) & quality of problem (20)',
              'Team: 3–5 students (≥2 branches) • Budget ≤ ₹5,000 • Max 3/community',
            ].map((item) => (
              <li key={item} className="flex items-start gap-2.5">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-blue-600" />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <Link
            to="/register?contest=1"
            className="btn-glass mt-6 inline-flex items-center justify-center gap-2 rounded-xl border-blue-200 bg-blue-50 py-3 text-sm text-blue-800 hover:bg-blue-100"
          >
            Choose Contest 1 <ArrowRight className="h-4 w-4" />
          </Link>
        </motion.div>

        {/* Contest 11 Card */}
        <motion.div
          initial={{ opacity: 0, x: 28 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="glass-card relative flex flex-col overflow-hidden rounded-3xl border-emerald-200 p-7"
        >
          <div className="absolute inset-x-0 top-0 h-[3px] bg-emerald-600" />
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-emerald-200 bg-emerald-50">
              <MapPin className="h-6 w-6 text-emerald-600" />
            </div>
            <div>
              <div className="text-[11px] font-bold tracking-widest text-emerald-600 uppercase">
                Contest 11 • Code: TH
              </div>
              <h3 className="font-display text-2xl font-extrabold text-[#0F172A]">
                Thathamangalam Solution
              </h3>
            </div>
          </div>

          <p className="mt-4 text-sm leading-relaxed text-slate-600">
            <strong className="text-[#0F172A]">The college already collected the problems</strong> — choose one from{' '}
            <span className="font-semibold text-emerald-700">TH-01 to TH-10</span> (Thathamangalam village only).
          </p>

          <ul className="mt-5 flex-1 space-y-2.5 text-sm text-slate-700">
            {[
              'Visit is OPTIONAL (with faculty permission) — survey data provided',
              '2-page Solution Proposal due 5 Jan (design/build 29 Dec–5 Jan)',
              'Main marks: Solution & feasibility (30) & working model (25)',
              'Team: 3–5 students (≥2 branches) • Budget ≤ ₹5,000 • Max 4/statement',
            ].map((item) => (
              <li key={item} className="flex items-start gap-2.5">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <Link
            to="/register?contest=11"
            className="btn-gold mt-6 inline-flex items-center justify-center gap-2 rounded-xl py-3 text-sm"
          >
            Choose Contest 11 <ArrowRight className="h-4 w-4" />
          </Link>
        </motion.div>
      </div>

      {/* Warning Callout */}
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="mt-6 flex flex-col items-center justify-center gap-2 rounded-2xl border border-amber-200 bg-amber-50 px-5 py-4 text-center sm:flex-row sm:text-left"
      >
        <AlertTriangle className="h-5 w-5 shrink-0 text-amber-600" />
        <p className="text-sm font-semibold text-amber-950">
          Important Rule (Article 2): A single team can register for{' '}
          <span className="underline decoration-amber-600 underline-offset-4">EITHER Contest 1 OR Contest 11</span>{' '}
          — not both. The registration form enforces this automatically.
        </p>
      </motion.div>
    </section>
  );
}
