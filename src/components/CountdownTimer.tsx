import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { EVENT_CONFIG } from '../data/contests';

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  expired: boolean;
}

function calculateTimeLeft(targetISO: string): TimeLeft {
  const diff = new Date(targetISO).getTime() - Date.now();
  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, expired: true };
  }
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
    expired: false,
  };
}

export function CountdownTimer({
  targetISO = EVENT_CONFIG.registrationCloseISO,
  compact = false,
}: {
  targetISO?: string;
  compact?: boolean;
}) {
  const [time, setTime] = useState<TimeLeft>(() => calculateTimeLeft(targetISO));

  useEffect(() => {
    const id = window.setInterval(() => setTime(calculateTimeLeft(targetISO)), 1000);
    return () => window.clearInterval(id);
  }, [targetISO]);

  if (time.expired) {
    return (
      <div className="glass-card inline-flex items-center gap-2 rounded-2xl px-6 py-3 text-sm font-semibold text-slate-700">
        Registration window closed on {EVENT_CONFIG.registrationCloseLabel}
      </div>
    );
  }

  const units = [
    { label: 'Days', value: String(time.days).padStart(2, '0'), accent: 'text-[#2563EB]' },
    { label: 'Hours', value: String(time.hours).padStart(2, '0'), accent: 'text-[#059669]' },
    { label: 'Minutes', value: String(time.minutes).padStart(2, '0'), accent: 'text-[#D97706]' },
    { label: 'Seconds', value: String(time.seconds).padStart(2, '0'), accent: 'text-[#0F172A]' },
  ];

  return (
    <div className={`inline-flex flex-col items-center ${compact ? 'gap-2' : 'gap-2.5'}`}>
      <div
        className={`flex items-center gap-2 font-bold tracking-[0.18em] text-slate-500 uppercase ${
          compact ? 'text-[10px]' : 'text-[11px]'
        }`}
      >
        <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-ping" />
        Registration Closes • {EVENT_CONFIG.registrationCloseLabel}
      </div>
      <div className={`grid grid-cols-4 ${compact ? 'gap-2 sm:gap-3' : 'gap-2.5 sm:gap-4'}`}>
        {units.map((u) => (
          <div
            key={u.label}
            className={`glass-card relative flex flex-col items-center justify-center overflow-hidden ${
              compact
                ? 'min-w-[60px] rounded-2xl px-2.5 py-2 sm:min-w-[78px] sm:px-3.5 sm:py-2.5'
                : 'min-w-[68px] rounded-2xl px-3 py-3 sm:min-w-[92px] sm:px-5 sm:py-4'
            }`}
          >
            <div className={`relative overflow-hidden ${compact ? 'h-7 sm:h-8' : 'h-9 sm:h-11'}`}>
              <AnimatePresence mode="popLayout" initial={false}>
                <motion.span
                  key={u.value}
                  initial={{ y: 16, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: -16, opacity: 0 }}
                  transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                  className={`font-display block font-extrabold tabular-nums ${u.accent} ${
                    compact ? 'text-xl sm:text-2xl' : 'text-2xl sm:text-4xl'
                  }`}
                >
                  {u.value}
                </motion.span>
              </AnimatePresence>
            </div>
            <span
              className={`font-semibold tracking-[0.14em] text-slate-500 uppercase ${
                compact ? 'mt-0.5 text-[9px]' : 'mt-1 text-[10px] sm:text-[11px]'
              }`}
            >
              {u.label}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
