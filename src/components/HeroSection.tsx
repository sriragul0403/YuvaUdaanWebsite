import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, BookOpen, Compass, FileDown, Sparkles } from 'lucide-react';
import { CountdownTimer } from './CountdownTimer';
import { MarqueeTicker } from './MarqueeTicker';
import { EVENT_CONFIG, SPIRIT_QUOTE, THREE_PILLARS, isRegistrationOpenNow } from '../data/contests';
import { useApp } from '../context/AppContext';

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const { settings } = useApp();
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const titleY = useTransform(scrollYProgress, [0, 1], [0, 72]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0]);
  const ringRotate = useTransform(scrollYProgress, [0, 1], [0, 60]);
  const ringScale = useTransform(scrollYProgress, [0, 1], [1, 1.18]);

  const scrollToContests = () => {
    document.querySelector('#contests')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      ref={sectionRef}
      className={`relative flex min-h-[100svh] flex-col items-center justify-between overflow-hidden ${
        settings.announcementBanner ? 'pt-[110px] sm:pt-[104px]' : 'pt-[78px]'
      }`}
    >
      {/* Delicate Editorial Compass & Sunburst Rings (Pure SVG, crisp on ivory) */}
      <motion.div
        style={{ scale: ringScale, rotate: ringRotate }}
        className="pointer-events-none absolute top-[46%] left-1/2 flex h-[560px] w-[560px] -translate-x-1/2 -translate-y-1/2 items-center justify-center opacity-85 sm:h-[720px] sm:w-[720px]"
        aria-hidden="true"
      >
        <svg viewBox="0 0 600 600" className="h-full w-full" fill="none">
          <defs>
            <linearGradient id="heroRingGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#2563EB" stopOpacity="0.48" />
              <stop offset="50%" stopColor="#059669" stopOpacity="0.42" />
              <stop offset="100%" stopColor="#D97706" stopOpacity="0.48" />
            </linearGradient>
          </defs>
          {/* Radiant sunburst ticks around outer ring */}
          {Array.from({ length: 48 }, (_, i) => {
            const angle = (i * 7.5 * Math.PI) / 180;
            const major = i % 4 === 0;
            const r1 = 264;
            const r2 = major ? 286 : 275;
            return (
              <line
                key={i}
                x1={300 + r1 * Math.cos(angle)}
                y1={300 + r1 * Math.sin(angle)}
                x2={300 + r2 * Math.cos(angle)}
                y2={300 + r2 * Math.sin(angle)}
                stroke={major ? (i % 12 === 0 ? '#2563EB' : i % 12 === 4 ? '#059669' : '#D97706') : '#CBD5E1'}
                strokeWidth={major ? '2' : '1'}
                strokeLinecap="round"
                opacity={major ? 0.65 : 0.7}
              />
            );
          })}
          <circle cx="300" cy="300" r="254" stroke="url(#heroRingGrad)" strokeWidth="1.8" strokeDasharray="160 70 28 50" />
          <circle cx="300" cy="300" r="222" stroke="#CBD5E1" strokeWidth="1" strokeDasharray="4 10" />
          <circle cx="300" cy="300" r="188" stroke="#E4E2DC" strokeWidth="1" />
          {/* Three Pillar Orbit Nodes */}
          <circle cx="300" cy="46" r="6" fill="#2563EB" />
          <circle cx="520" cy="427" r="6" fill="#059669" />
          <circle cx="80" cy="427" r="6" fill="#D97706" />
        </svg>
      </motion.div>

      {/* Main Centered Content */}
      <motion.div
        style={{ y: titleY, opacity: contentOpacity }}
        className="relative z-10 mx-auto my-auto flex w-[92%] max-w-5xl flex-col items-center justify-center py-8 text-center sm:py-12"
      >
        {/* Edition Badge */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="inline-flex items-center gap-2 rounded-full border border-[#DCD9D0] bg-white px-4 py-1.5 text-[11px] font-bold tracking-[0.16em] text-slate-700 uppercase shadow-sm"
        >
          <Sparkles className="h-3.5 w-3.5 text-[#D97706]" />
          <span>{EVENT_CONFIG.eventSubtitle} • {EVENT_CONFIG.eventDateLabel}</span>
        </motion.div>

        {/* College name (prominent) followed by organizing cell */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.06 }}
          className="mt-4 flex flex-col items-center gap-1"
        >
          <p className="font-display text-lg font-extrabold tracking-[0.14em] text-[#0F172A] uppercase sm:text-2xl lg:text-[1.7rem]">
            {EVENT_CONFIG.collegeName}
          </p>
          <p className="text-xs font-bold tracking-[0.22em] text-slate-600 uppercase sm:text-sm">
            {EVENT_CONFIG.organizers}
          </p>
          <span className="mt-1.5 inline-flex items-center rounded-full border border-amber-300 bg-amber-50 px-3.5 py-1 text-[11px] font-bold tracking-wide text-amber-900 shadow-xs">
            Exclusively for Students of SRM TRP Engineering College
          </span>
        </motion.div>

        {/* Kinetic Editorial Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="mt-5 font-display text-5xl font-extrabold tracking-[-0.04em] text-[#0F172A] sm:text-7xl lg:text-[5.75rem] lg:leading-[0.95]"
        >
          YUVA <span className="text-gold-gradient">UDAAN</span>{' '}
          <span className="block sm:inline text-[#0F172A]">2027</span>
        </motion.h1>

        {/* Spirit Quote (from Rule Book Page 2) */}
        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.18 }}
          className="mt-5 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base"
        >
          <span className="font-semibold text-slate-800 italic">“{SPIRIT_QUOTE.text}”</span>
          <span className="ml-1.5 text-xs font-bold tracking-wider text-slate-400 uppercase">
            — {SPIRIT_QUOTE.author}
          </span>
          <br className="hidden sm:inline" /> Celebrate National Youth Day across 11 contests — learn,
          build, perform, and serve. <strong className="text-[#0F172A]">Free entry (₹0).</strong>
        </motion.p>

        {/* Three Pillar Chips */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.24 }}
          className="mt-6 flex flex-wrap items-center justify-center gap-2.5"
        >
          {THREE_PILLARS.map((p, idx) => (
            <motion.button
              key={p.name}
              type="button"
              onClick={scrollToContests}
              whileHover={{ y: -2, scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.28 + idx * 0.06 }}
              className="inline-flex items-center gap-2 rounded-full border border-[#E4E2DC] bg-white px-4 py-1.5 text-xs font-bold text-slate-800 shadow-sm transition hover:shadow-md"
            >
              <span
                className="h-2.5 w-2.5 rounded-full"
                style={{ backgroundColor: p.accent }}
              />
              <span>{p.name}</span>
              <span className="text-[10px] font-medium text-slate-400">
                {p.contests.length} contests
              </span>
            </motion.button>
          ))}
        </motion.div>

        {/* Live Countdown */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.34 }}
          className="mt-8"
        >
          <CountdownTimer
            compact
            targetISO={settings.registrationCloseDate || EVENT_CONFIG.registrationCloseISO}
          />
        </motion.div>

        {/* Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-7 flex w-full max-w-md flex-col items-stretch justify-center gap-3 sm:max-w-none sm:flex-row sm:items-center"
        >
          {isRegistrationOpenNow(settings.registrationOpen) ? (
            <Link
              to="/register"
              className="btn-gold group inline-flex items-center justify-center gap-2 rounded-2xl px-6 py-3 text-sm"
            >
              <span>Register Your Team (Free)</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          ) : (
            <div className="glass-card inline-flex items-center justify-center gap-2 rounded-2xl border-rose-200 bg-rose-50 px-6 py-3 text-sm font-semibold text-rose-700">
              Registrations Currently Closed
            </div>
          )}

          <button
            type="button"
            onClick={scrollToContests}
            className="btn-glass inline-flex items-center justify-center gap-2 rounded-2xl px-5 py-3 text-sm"
          >
            <Compass className="h-4 w-4 text-[#2563EB]" />
            Explore 11 Contests
          </button>

          <a
            href="/yuva-udaan-2027-official-rule-book.pdf?v=4"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-glass inline-flex items-center justify-center gap-2 rounded-2xl px-5 py-3 text-sm"
          >
            <BookOpen className="h-4 w-4 text-[#059669]" />
            Rule Book PDF
            <FileDown className="h-3.5 w-3.5 text-slate-400" />
          </a>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.65, delay: 0.48 }}
          className="mt-4 text-xs text-slate-500"
        >
          Instant QR Digital Talent Passport on submission • All submissions close{' '}
          <strong className="text-slate-700">{EVENT_CONFIG.submissionDeadlineLabel}</strong>
        </motion.p>
      </motion.div>

      {/* Bottom Ticker */}
      <div className="relative z-10 w-full">
        <MarqueeTicker />
      </div>
    </section>
  );
}
