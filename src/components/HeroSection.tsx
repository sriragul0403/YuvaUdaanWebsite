import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, Sparkles, Compass } from 'lucide-react';
import { CountdownTimer } from './CountdownTimer';
import VectorWordmark from './VectorWordmark';
import { MarqueeTicker } from './MarqueeTicker';
import { EVENT_CONFIG } from '../data/contests';
import { useApp } from '../context/AppContext';

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const { settings } = useApp();
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const titleY = useTransform(scrollYProgress, [0, 1], [0, 90]);
  const titleScale = useTransform(scrollYProgress, [0, 1], [1, 0.92]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  const ringScale = useTransform(scrollYProgress, [0, 1], [1, 1.32]);
  const ringRotate = useTransform(scrollYProgress, [0, 1], [0, 45]);

  const scrollToContests = () => {
    document.querySelector('#contests')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      ref={sectionRef}
      className={`relative flex min-h-[100svh] flex-col items-center justify-between overflow-hidden ${settings.announcementBanner ? 'pt-[104px] sm:pt-[98px]' : 'pt-[68px]'
        }`}
    >
      {/* Bespoke Molten-Gold Astral Orbital Rings (pure SVG — no box shadow/blur/mask) */}
      <motion.div
        style={{ scale: ringScale }}
        className="pointer-events-none absolute top-[52%] left-1/2 flex h-[480px] w-[480px] -translate-x-1/2 -translate-y-1/2 items-center justify-center sm:h-[580px] sm:w-[580px] lg:h-[630px] lg:w-[630px]"
        aria-hidden="true"
      >

        {/* Outer ring — Glowing molten-gold & amber dual comet arcs */}
        <motion.svg
          viewBox="0 0 600 600"
          overflow="visible"
          animate={{ rotate: 360 }}
          transition={{ duration: 44, repeat: Infinity, ease: 'linear' }}
          className="absolute inset-0 h-full w-full"
        >
          <defs>
            <linearGradient id="orbitalArcGold" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="1" />
              <stop offset="30%" stopColor="#FFFFFF" stopOpacity="0.9" />
              <stop offset="68%" stopColor="#71717A" stopOpacity="0.32" />
              <stop offset="100%" stopColor="#71717A" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="orbitalArcAmber" x1="100%" y1="100%" x2="0%" y2="0%">
              <stop offset="0%" stopColor="#F4F4F5" stopOpacity="0.95" />
              <stop offset="35%" stopColor="#71717A" stopOpacity="0.88" />
              <stop offset="72%" stopColor="#FFFFFF" stopOpacity="0.22" />
              <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
            </linearGradient>
            <filter id="ringGlow" x="-30%" y="-30%" width="160%" height="160%">
              <feGaussianBlur stdDeviation="4" result="blur1" />
              <feGaussianBlur stdDeviation="9" result="blur2" />
              <feMerge>
                <feMergeNode in="blur2" />
                <feMergeNode in="blur1" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
            <filter id="nodeGlow" x="-200%" y="-200%" width="500%" height="500%">
              <feGaussianBlur stdDeviation="5" result="blur1" />
              <feGaussianBlur stdDeviation="11" result="blur2" />
              <feMerge>
                <feMergeNode in="blur2" />
                <feMergeNode in="blur1" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          <circle
            cx="300"
            cy="300"
            r="278"
            fill="none"
            stroke="rgba(255,255,255,0.22)"
            strokeWidth="1.1"
          />
          <circle
            cx="300"
            cy="300"
            r="278"
            fill="none"
            stroke="url(#orbitalArcGold)"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeDasharray="380 1368"
            filter="url(#ringGlow)"
          />
          <circle
            cx="300"
            cy="300"
            r="278"
            fill="none"
            stroke="url(#orbitalArcAmber)"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeDasharray="290 1458"
            strokeDashoffset="-880"
            filter="url(#ringGlow)"
          />
          <circle cx="578" cy="300" r="8" fill="none" stroke="rgba(255,255,255,0.45)" strokeWidth="1" />
          <circle cx="578" cy="300" r="4" fill="#FFFFFF" filter="url(#nodeGlow)" />
          <circle cx="22" cy="300" r="7" fill="none" stroke="rgba(113,113,122,0.5)" strokeWidth="1" />
          <circle cx="22" cy="300" r="3.6" fill="#F4F4F5" filter="url(#nodeGlow)" />
        </motion.svg>

        {/* Middle calibrated compass-tick ring (72 ticks + glowing cardinal diamonds) */}
        <motion.div
          style={{ rotate: ringRotate }}
          className="absolute inset-[7%] h-[86%] w-[86%]"
        >
          <motion.svg
            viewBox="0 0 600 600"
            overflow="visible"
            animate={{ rotate: -360 }}
            transition={{ duration: 84, repeat: Infinity, ease: 'linear' }}
            className="h-full w-full"
          >
            <circle
              cx="300"
              cy="300"
              r="260"
              fill="none"
              stroke="rgba(255,255,255,0.22)"
              strokeWidth="0.9"
              strokeDasharray="2 9"
            />
            {Array.from({ length: 72 }, (_, i) => {
              const angle = (i * 5 * Math.PI) / 180;
              const isCardinal = i % 18 === 0;
              const isMajor = i % 6 === 0;
              const isMid = i % 3 === 0;
              const rOuter = 248;
              const rInner = isCardinal ? 229 : isMajor ? 234 : isMid ? 240 : 244;
              const x1 = 300 + rOuter * Math.cos(angle);
              const y1 = 300 + rOuter * Math.sin(angle);
              const x2 = 300 + rInner * Math.cos(angle);
              const y2 = 300 + rInner * Math.sin(angle);
              return (
                <line
                  key={i}
                  x1={x1}
                  y1={y1}
                  x2={x2}
                  y2={y2}
                  stroke={
                    isCardinal
                      ? '#F4F4F5'
                      : isMajor
                        ? 'rgba(255,255,255,0.72)'
                        : 'rgba(113,113,122,0.34)'
                  }
                  strokeWidth={isCardinal ? '2' : isMajor ? '1.4' : '0.85'}
                  strokeLinecap="round"
                  filter={isCardinal ? 'url(#ringGlow)' : undefined}
                />
              );
            })}
            {[
              [300, 38],
              [562, 300],
              [300, 562],
              [38, 300],
            ].map(([cx, cy], idx) => (
              <polygon
                key={idx}
                points={`${cx},${cy - 4.5} ${cx + 4.5},${cy} ${cx},${cy + 4.5} ${cx - 4.5},${cy}`}
                fill={idx % 2 === 0 ? '#F4F4F5' : '#71717A'}
                filter="url(#nodeGlow)"
              />
            ))}
          </motion.svg>
        </motion.div>

        {/* Inner glowing segmented ring */}
        <motion.svg
          viewBox="0 0 600 600"
          overflow="visible"
          animate={{ rotate: 360 }}
          transition={{ duration: 60, repeat: Infinity, ease: 'linear' }}
          className="absolute inset-[19%] h-[62%] w-[62%]"
        >
          <circle
            cx="300"
            cy="300"
            r="238"
            fill="none"
            stroke="rgba(255,255,255,0.36)"
            strokeWidth="1.5"
            strokeDasharray="130 85 16 28 85 110"
            strokeLinecap="round"
            filter="url(#ringGlow)"
          />
          <circle cx="300" cy="62" r="3" fill="#F4F4F5" filter="url(#nodeGlow)" />
          <circle cx="300" cy="538" r="3" fill="#F4F4F5" filter="url(#nodeGlow)" />
        </motion.svg>

      </motion.div>

      {/* Centered Hero Stack — Aligned to 80% Width on Desktop */}
      <motion.div
        style={{ y: titleY, scale: titleScale, opacity: contentOpacity }}
        className="relative z-10 mx-auto my-auto flex w-[94%] flex-1 max-h-[780px] flex-col items-center justify-center gap-5 pt-4 pb-3 text-center sm:gap-6 sm:pt-7 sm:pb-3 lg:w-[80%] lg:justify-between lg:gap-0"
      >
        {/* Top Hero Group — Positioned Closer to Navbar */}
        <div className="flex w-full flex-col items-center">
          {/* Top Badge */}
          <motion.div
            initial={{ opacity: 0, y: 12, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="glass-card mb-1.5 inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 text-[10px] font-bold tracking-[0.2em] text-[#F4F4F5] uppercase sm:px-4 sm:text-[11px]"
          >
            <Sparkles className="h-3 w-3 text-[#FFFFFF]" />
            <span>{EVENT_CONFIG.eventSubtitle} • {EVENT_CONFIG.eventDateLabel.toUpperCase()}</span>
          </motion.div>

          {/* Institution line */}
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.06 }}
            className="mb-1 text-[10px] font-semibold tracking-[0.22em] text-[#F4F4F5]/75 uppercase sm:text-xs"
          >
            {EVENT_CONFIG.collegeName} • {EVENT_CONFIG.organizers}
          </motion.p>

          {/* Main Hero Title — Big Full-Width Vector Wordmark + Compact 2027 */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 flex w-full flex-col items-center sm:mt-10 lg:mt-20"
          >
            <h1 className="sr-only">YUVA UDAAN 2027</h1>
            <div className="relative h-[106px] w-full sm:h-[160px] lg:h-[200px]">
              <VectorWordmark
                key="wordmark-oled-glass-v10"
                text="YUVA UDAAN"
                background="transparent"
                textColor="#FFFFFF"
                shade="#71717A"
                accent="rgba(255, 255, 255, 0)"
                reach={290}
                speed={100}
                damping={54}
                handles={{
                  size: 0,
                  labels: false,
                  spread: 27,
                }}
                font={{
                  fontFamily: '"Plus Jakarta Sans", Inter, system-ui, sans-serif',
                  fontWeight: 800,
                  fontSize: '260px',
                  letterSpacing: '-0.03em',
                }}
              />
            </div>
            <div className="font-display text-gold-gradient -mt-2 text-3xl font-extrabold tracking-tight drop-shadow-[0_0_28px_rgba(113,113,122,0.42)] sm:-mt-3.5 sm:text-5xl lg:-mt-4 lg:text-[3.5rem] lg:leading-none">
              2027
            </div>
          </motion.div>
        </div>

        {/* Padded Mid-to-Bottom Hero Stack — Extra Space Above Countdown, Tight Above Loop Line */}
        <div className="flex w-full flex-col items-center pt-0 pb-0">
          {/* Compact Tagline */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.18 }}
            className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 font-display text-[11px] font-bold tracking-[0.26em] text-[#F4F4F5]/90 uppercase sm:text-sm"
          >
            <span>Dream</span>
            <span className="h-1 w-1 rounded-full bg-[#71717A] shadow-[0_0_8px_#71717A]" />
            <span>Innovate</span>
            <span className="h-1 w-1 rounded-full bg-[#FFFFFF] shadow-[0_0_8px_#FFFFFF]" />
            <span>Lead</span>
          </motion.div>

          {/* Compact Subtitle — Formatted as 3 Balanced Lines */}
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.24 }}
            className="mt-3 max-w-3xl text-[11px] leading-relaxed text-[#F4F4F5] sm:text-[13px]"
          >
            Tiruchirappalli’s flagship campus youth festival uniting innovation, community impact,
            <br className="hidden sm:inline" />{' '}
            sustainability, AI, culture, and entrepreneurship across 11 electrifying contests.
            <br className="hidden sm:inline" />{' '}
            <span className="font-semibold text-[#F4F4F5]">Zero entry fee. No login required.</span>
          </motion.p>

          {/* Compact Live Countdown Timer */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-8 sm:mt-10"
          >
            <CountdownTimer
              compact
              targetISO={settings.registrationCloseDate || EVENT_CONFIG.registrationCloseISO}
            />
          </motion.div>

          {/* Compact Dual CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.36 }}
            className="mt-5 flex w-full max-w-sm flex-col items-stretch justify-center gap-2.5 sm:max-w-none sm:flex-row sm:items-center"
          >
            {settings.registrationOpen ? (
              <Link
                to="/register"
                className="btn-gold group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-xl px-5 py-2.5 text-xs sm:px-6 sm:py-2.5 sm:text-sm"
              >
                <span>Register Your Team (Free)</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            ) : (
              <div className="glass-card inline-flex items-center justify-center gap-2 rounded-xl border-rose-400/40 px-5 py-2.5 text-xs font-semibold text-rose-200">
                Registrations Currently Closed
              </div>
            )}

            <button
              onClick={scrollToContests}
              className="btn-glass inline-flex items-center justify-center gap-2 rounded-xl px-5 py-2.5 text-xs sm:px-6 sm:py-2.5 sm:text-sm"
            >
              <Compass className="h-4 w-4 text-[#FFFFFF]" />
              Explore 11 Contests
            </button>
          </motion.div>

          {/* Compact Submission note */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.65, delay: 0.44 }}
            className="mt-3 text-[10px] text-[#F4F4F5]/75 sm:text-[11px]"
          >
            Instant QR Digital Talent Passport generated on submission • Project Submissions close{' '}
            <span className="font-semibold text-[#F4F4F5]">{EVENT_CONFIG.submissionDeadlineLabel}</span>
          </motion.p>
        </div>
      </motion.div>

      {/* Bottom Running Marquee Loop Line — Immediately Visible on Refresh! */}
      <div className="relative z-10 w-full">
        <MarqueeTicker />
      </div>
    </section>
  );
}
