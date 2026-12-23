import { useRef } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import { Calendar, MapPin } from 'lucide-react';
import { EVENT_SCHEDULE, EVENT_CONFIG, KEY_DATES } from '../data/contests';
import { DynamicIcon } from './ContestIcon';

const CATEGORY_COLORS: Record<string, string> = {
  checkin: '#38BDF8',
  ceremony: '#FFFFFF',
  contest: '#A78BFA',
  break: '#34D399',
  finals: '#71717A',
  awards: '#F4F4F5',
};

export function ScheduleTimeline() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 72%', 'end 68%'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 26,
    restDelta: 0.001,
  });

  const beamScaleY = useTransform(smoothProgress, [0, 1], [0, 1]);

  return (
    <section id="schedule" className="relative z-10 mx-auto max-w-6xl scroll-mt-20 overflow-x-clip px-4 py-16 sm:px-6 sm:py-28">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        className="text-center"
      >
        <span className="inline-flex items-center gap-2 rounded-full border border-[#FFFFFF]/30 bg-[#FFFFFF]/10 px-4 py-1.5 text-[11px] font-bold tracking-[0.2em] text-[#F4F4F5] uppercase">
          <Calendar className="h-3.5 w-3.5 text-[#FFFFFF]" />
          Event Day Flow • {EVENT_CONFIG.eventDateLabel}
        </span>
        <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
          One Unforgettable <span className="text-gold-gradient">Day Timeline</span>
        </h2>
        <p className="mx-auto mt-3 max-w-2xl text-sm text-[#F4F4F5] sm:text-base">
          Track key preparation dates from 22 Dec and trace the official Friday, 8 January 2027
          schedule from 9:00 AM check-in through the 5:00 PM Awards &amp; Best of Yuva finale.
        </p>
      </motion.div>

      {/* Part 1.1: Key Dates Calendar Strip */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.6 }}
        className="glass-card mt-10 rounded-3xl p-4 sm:p-6"
      >
        <div className="mb-3.5 flex flex-wrap items-center justify-between gap-2">
          <h3 className="font-display text-sm font-bold tracking-wider text-[#FFFFFF] uppercase">
            Key Dates Calendar (22 Dec 2026 – 8 Jan 2027)
          </h3>
          <span className="text-[11px] text-[#F4F4F5]/75">Part 1.1 • Official Contest Book</span>
        </div>
        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
          {KEY_DATES.map((kd) => (
            <div
              key={kd.date}
              className={`rounded-2xl border p-3.5 text-left ${
                kd.highlight
                  ? 'border-[#FFFFFF]/45 bg-[#FFFFFF]/10'
                  : 'border-white/10 bg-[#121215]/50'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span
                  className={`font-display text-xs font-extrabold ${
                    kd.highlight ? 'text-[#F4F4F5]' : 'text-[#F4F4F5]'
                  }`}
                >
                  {kd.date}
                </span>
                <span className="rounded bg-white/8 px-1.5 py-0.5 text-[9px] font-semibold text-[#F4F4F5]">
                  {kd.who}
                </span>
              </div>
              <p className="mt-1.5 text-[11px] leading-snug text-[#F4F4F5]">{kd.description}</p>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Scroll-Driven Vertical Glowing Timeline */}
      <div ref={containerRef} className="relative mt-14">
        {/* Static Track */}
        <div className="pointer-events-none absolute top-0 bottom-0 left-5 w-[3px] rounded-full bg-white/10 md:left-1/2 md:-translate-x-1/2" />
        {/* Animated Energy Beam */}
        <motion.div
          style={{ scaleY: beamScaleY }}
          className="pointer-events-none absolute top-0 bottom-0 left-5 w-[3px] origin-top rounded-full bg-gradient-to-b from-[#F4F4F5] via-[#FFFFFF] to-[#71717A] shadow-[0_0_20px_rgba(255,255,255,0.85)] md:left-1/2 md:-translate-x-1/2"
        />

        <div className="space-y-8 md:space-y-12">
          {EVENT_SCHEDULE.map((item, idx) => {
            const isLeft = idx % 2 === 0;
            const accent = CATEGORY_COLORS[item.category] || '#FFFFFF';

            return (
              <div
                key={item.time}
                className="relative flex items-start md:items-center"
              >
                {/* Glowing Node */}
                <motion.div
                  initial={{ scale: 0.5, opacity: 0.3 }}
                  whileInView={{ scale: 1, opacity: 1 }}
                  viewport={{ once: true, amount: 0.5 }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute left-5 z-10 flex h-10 w-10 -translate-x-1/2 items-center justify-center rounded-full border-2 bg-[#09090B] shadow-lg md:left-1/2"
                  style={{
                    borderColor: accent,
                    boxShadow: `0 0 22px ${accent}66`,
                  }}
                >
                  <DynamicIcon name={item.icon} className="h-4 w-4" style={{ color: accent }} />
                </motion.div>

                {/* Content Card */}
                <motion.div
                  initial={{ opacity: 0, x: isLeft ? -40 : 40, y: 18 }}
                  whileInView={{ opacity: 1, x: 0, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                  whileHover={{ y: -4 }}
                  className={`ml-14 w-full md:ml-0 md:w-[calc(50%-2.5rem)] ${
                    isLeft ? 'md:mr-auto md:text-right' : 'md:ml-auto md:text-left'
                  }`}
                >
                  <div className="glass-card relative overflow-hidden rounded-3xl p-5 sm:p-6">
                    <div
                      className="pointer-events-none absolute -top-10 h-24 w-24 rounded-full blur-2xl opacity-30"
                      style={{
                        backgroundColor: accent,
                        right: isLeft ? '-1.5rem' : undefined,
                        left: !isLeft ? '-1.5rem' : undefined,
                      }}
                    />
                    <span
                      className="inline-block rounded-full border px-3 py-1 font-display text-xs font-extrabold tracking-wide"
                      style={{
                        borderColor: `${accent}55`,
                        backgroundColor: `${accent}18`,
                        color: accent,
                      }}
                    >
                      {item.time}
                    </span>
                    <h3 className="mt-3 font-display text-lg font-bold text-white sm:text-xl">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#F4F4F5]">
                      {item.description}
                    </p>
                    <div
                      className={`mt-3 flex items-center gap-1.5 text-xs font-medium text-[#F4F4F5]/80 ${
                        isLeft ? 'md:justify-end' : 'md:justify-start'
                      }`}
                    >
                      <MapPin className="h-3.5 w-3.5 text-[#F4F4F5]" />
                      {item.venue}
                    </div>
                  </div>
                </motion.div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
