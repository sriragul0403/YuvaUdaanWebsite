import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { AlertTriangle, Handshake, MapPin, Check, ArrowRight } from 'lucide-react';

export function ComparisonSection() {
  return (
    <section className="relative z-10 mx-auto max-w-6xl overflow-x-clip px-4 py-16 sm:px-6 sm:py-24">
      <motion.div
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        className="text-center"
      >
        <span className="inline-flex items-center gap-2 rounded-full border border-[#71717A]/40 bg-[#71717A]/12 px-4 py-1.5 text-[11px] font-bold tracking-[0.2em] text-[#F4F4F5] uppercase">
          <AlertTriangle className="h-3.5 w-3.5 text-[#F4F4F5]" />
          No Confusion Guide
        </span>
        <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
          Contest 1 <span className="text-[#F4F4F5]/75">vs.</span>{' '}
          <span className="text-saffron-gradient">Contest 11</span>
        </h2>
        <p className="mx-auto mt-3 max-w-2xl text-sm text-[#F4F4F5] sm:text-base">
          Both tackle real community problems with cross-branch teams, but the source of the
          problem is different. Read carefully before registering.
        </p>
      </motion.div>

      <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
        {/* Contest 1 Card */}
        <motion.div
          initial={{ opacity: 0, x: -38 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.68, ease: [0.22, 1, 0.36, 1] }}
          className="glass-card relative flex flex-col overflow-hidden rounded-3xl border-sky-400/30 p-7"
        >
          <div className="pointer-events-none absolute -top-16 -right-16 h-40 w-40 rounded-full bg-sky-500/20 blur-3xl" />
          <div className="relative flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-sky-400/35 bg-sky-500/15">
              <Handshake className="h-6 w-6 text-sky-300" />
            </div>
            <div>
              <div className="text-[11px] font-bold tracking-widest text-sky-300 uppercase">
                Contest 1 • Code: CC
              </div>
              <h3 className="font-display text-2xl font-extrabold text-white">Community Connect Challenge</h3>
            </div>
          </div>

          <p className="relative mt-4 text-sm leading-relaxed text-[#F4F4F5]">
            <strong>You find the problem</strong> by visiting a real community during the winter
            vacation <span className="font-semibold text-sky-300">(any community except Thathamangalam)</span>.
          </p>

          <ul className="relative mt-5 flex-1 space-y-2.5 text-sm text-[#F4F4F5]">
            {[
              'Visit is COMPULSORY (22–31 Dec, ≥3 members, talk to ≥10 people)',
              'Signed Problem Card due 31 Dec • Proof Folder due 5 Jan',
              'Main marks: Proof of visit (25) & quality of problem (20)',
              'Team: 3–5 students (≥2 branches) • Budget ≤ ₹5,000 • Max 3/community',
            ].map((item) => (
              <li key={item} className="flex items-start gap-2.5">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-sky-400" />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <Link
            to="/register?contest=1"
            className="btn-glass relative mt-6 inline-flex items-center justify-center gap-2 rounded-xl border-sky-400/40 py-3 text-sm text-sky-100 hover:bg-sky-500/15"
          >
            Choose Contest 1 <ArrowRight className="h-4 w-4" />
          </Link>
        </motion.div>

        {/* Contest 11 Card */}
        <motion.div
          initial={{ opacity: 0, x: 38 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.68, ease: [0.22, 1, 0.36, 1] }}
          className="glass-card relative flex flex-col overflow-hidden rounded-3xl border-[#71717A]/40 p-7"
        >
          <div className="pointer-events-none absolute -top-16 -right-16 h-40 w-40 rounded-full bg-[#71717A]/22 blur-3xl" />
          <div className="relative flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-[#71717A]/40 bg-[#71717A]/15">
              <MapPin className="h-6 w-6 text-[#F4F4F5]" />
            </div>
            <div>
              <div className="text-[11px] font-bold tracking-widest text-[#F4F4F5] uppercase">
                Contest 11 • Code: TH
              </div>
              <h3 className="font-display text-2xl font-extrabold text-white">
                Thathamangalam Solution
              </h3>
            </div>
          </div>

          <p className="relative mt-4 text-sm leading-relaxed text-[#F4F4F5]">
            <strong>The college already collected the problems</strong> — choose one from{' '}
            <span className="font-semibold text-[#FFFFFF]">TH-01 to TH-10</span> (Thathamangalam village only).
          </p>

          <ul className="relative mt-5 flex-1 space-y-2.5 text-sm text-[#F4F4F5]">
            {[
              'Visit is OPTIONAL (with faculty permission) — survey data provided',
              '2-page Solution Proposal due 5 Jan (design/build 29 Dec–5 Jan)',
              'Main marks: Solution & feasibility (30) & working model (25)',
              'Team: 3–5 students (≥2 branches) • Budget ≤ ₹5,000 • Max 4/statement',
            ].map((item) => (
              <li key={item} className="flex items-start gap-2.5">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#FFFFFF]" />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <Link
            to="/register?contest=11"
            className="btn-gold relative mt-6 inline-flex items-center justify-center gap-2 rounded-xl py-3 text-sm"
          >
            Choose Contest 11 <ArrowRight className="h-4 w-4" />
          </Link>
        </motion.div>
      </div>

      {/* Warning Callout */}
      <motion.div
        initial={{ opacity: 0, y: 20, scale: 0.98 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.55, delay: 0.15 }}
        className="mt-6 flex flex-col items-center justify-center gap-2 rounded-2xl border border-[#71717A]/45 bg-gradient-to-r from-[#71717A]/16 via-[#FFFFFF]/12 to-[#71717A]/16 px-5 py-4 text-center sm:flex-row sm:text-left"
      >
        <AlertTriangle className="h-5 w-5 shrink-0 text-[#FFFFFF]" />
        <p className="text-sm font-semibold text-[#F4F4F5]">
          Important Rule: A single team can register for <span className="text-[#FFFFFF] underline decoration-[#FFFFFF]/60 underline-offset-4">EITHER Contest 1 OR Contest 11</span> — not both.
          The registration form automatically enforces this check.
        </p>
      </motion.div>
    </section>
  );
}
