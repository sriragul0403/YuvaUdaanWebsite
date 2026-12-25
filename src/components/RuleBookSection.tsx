import { useRef } from 'react';
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useSpring,
  useTransform,
} from 'framer-motion';
import {
  ScrollText,
  Building2,
  Quote,
  FileDown,
  ExternalLink,
} from 'lucide-react';
import { SPIRIT_QUOTE, VENUE_MAP } from '../data/contests';
import { Contest } from '../types';

function AnimatedEventPoster() {
  const frameRef = useRef<HTMLDivElement>(null);
  const mouseX = useMotionValue(0.5);
  const mouseY = useMotionValue(0.5);

  const rotateY = useSpring(useTransform(mouseX, [0, 1], [-8, 8]), {
    stiffness: 180,
    damping: 20,
  });
  const rotateX = useSpring(useTransform(mouseY, [0, 1], [8, -8]), {
    stiffness: 180,
    damping: 20,
  });

  const sheenX = useTransform(mouseX, [0, 1], ['0%', '100%']);
  const sheenY = useTransform(mouseY, [0, 1], ['0%', '100%']);
  const sheenBg = useMotionTemplate`radial-gradient(380px circle at ${sheenX} ${sheenY}, rgba(255,255,255,0.34), transparent 62%)`;

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = frameRef.current?.getBoundingClientRect();
    if (!rect) return;
    mouseX.set((e.clientX - rect.left) / rect.width);
    mouseY.set((e.clientY - rect.top) / rect.height);
  };

  const handleLeave = () => {
    mouseX.set(0.5);
    mouseY.set(0.5);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 28, scale: 0.94 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className="relative mx-auto w-full max-w-[460px] lg:col-span-6"
      style={{ perspective: 1100 }}
    >
      {/* Breathing soft pillar glow behind the poster */}
      <motion.div
        animate={{ scale: [0.96, 1.04, 0.96], opacity: [0.45, 0.72, 0.45] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute -inset-4 rounded-[2.2rem] blur-2xl"
        style={{
          background:
            'linear-gradient(135deg, rgba(37,99,235,0.28) 0%, rgba(5,150,105,0.24) 50%, rgba(217,119,6,0.30) 100%)',
        }}
      />

      {/* Interactive 3D tilt + gentle float wrapper */}
      <motion.div
        ref={frameRef}
        onMouseMove={handleMove}
        onMouseLeave={handleLeave}
        style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
        animate={{ y: [0, -8, 0] }}
        transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
        className="group relative overflow-hidden rounded-3xl shadow-[0_28px_60px_-20px_rgba(15,23,42,0.28)]"
      >
        <img
          src="/yuva-udaan-2027-poster.jpg?v=3"
          alt="Yuva Udaan 2027 Official Event Poster — SRM TRP Engineering College"
          className="block h-auto w-full select-none"
          draggable={false}
        />

        {/* Cursor-following glossy light sheen */}
        <motion.div
          style={{ background: sheenBg }}
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        />
      </motion.div>
    </motion.div>
  );
}

export function RuleBookSection(_props: {
  onSelectContest: (contest: Contest) => void;
}) {
  return (
    <section
      id="rule-book"
      className="relative z-10 mx-auto max-w-7xl scroll-mt-20 overflow-x-clip px-4 py-16 sm:px-6 sm:py-24"
    >
      {/* Header + Quote + PDF Actions */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="text-center"
      >
        <span className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-4 py-1.5 text-[11px] font-bold tracking-[0.18em] text-emerald-800 uppercase">
          <ScrollText className="h-3.5 w-3.5 text-emerald-600" />
          {SPIRIT_QUOTE.edition}
        </span>

        <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-[#0F172A] sm:text-5xl">
          Official <span className="text-gold-gradient">Rule Book</span> &amp; Venue Map
        </h2>

        <div className="glass-card mx-auto mt-6 max-w-3xl rounded-3xl px-6 py-5 text-center sm:px-8">
          <Quote className="mx-auto h-5 w-5 text-slate-300" />
          <p className="mt-2 font-display text-lg font-bold text-[#0F172A] sm:text-2xl">
            “{SPIRIT_QUOTE.text}”
          </p>
          <p className="mt-1.5 text-xs font-semibold tracking-wider text-slate-500 uppercase">
            — {SPIRIT_QUOTE.author} • {SPIRIT_QUOTE.occasion}
          </p>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <a
            href="/yuva-udaan-2027-official-rule-book.pdf?v=2"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-gold inline-flex items-center gap-2 rounded-2xl px-6 py-3 text-sm"
          >
            <ExternalLink className="h-4 w-4" />
            View Official Rule Book (PDF)
          </a>
          <a
            href="/yuva-udaan-2027-official-rule-book.pdf?v=2"
            download="Yuva-Udaan-2027-Official-Rule-Book.pdf"
            className="btn-glass inline-flex items-center gap-2 rounded-2xl px-6 py-3 text-sm"
          >
            <FileDown className="h-4 w-4 text-emerald-600" />
            Download PDF (20 Pages)
          </a>
        </div>
      </motion.div>

      {/* Venue Map + Bare Animated Poster */}
      <div className="mt-12 grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
        {/* Floor-by-Floor Venue Map */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          className="glass-card rounded-3xl p-5 sm:p-6 lg:col-span-6"
        >
          <div className="flex items-center gap-2 font-display text-sm font-bold tracking-wider text-[#0F172A] uppercase">
            <Building2 className="h-4 w-4 text-emerald-600" />
            Floor-by-Floor Venue Map (8 Jan)
          </div>
          <div className="mt-4 space-y-2.5">
            {VENUE_MAP.map((row) => (
              <div
                key={row.floor}
                className="flex flex-col gap-1.5 rounded-2xl border border-slate-200 bg-slate-50/80 px-3.5 py-2.5 sm:flex-row sm:items-center sm:gap-3"
              >
                <span className="w-24 shrink-0 font-display text-xs font-extrabold text-[#0F172A]">
                  {row.floor}
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {row.zones.map((z) => (
                    <span
                      key={z}
                      className="rounded-lg border border-slate-200 bg-white px-2 py-0.5 text-[11px] font-medium text-slate-700"
                    >
                      {z}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Clean Uncropped Poster with 3D Motion */}
        <AnimatedEventPoster />
      </div>
    </section>
  );
}
