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
      <div className="glass-card inline-flex items-center gap-2 rounded-2xl px-6 py-3 text-sm font-semibold text-[#F4F4F5]">
        Registration window closed on {EVENT_CONFIG.registrationCloseLabel}
      </div>
    );
  }

  const units = [
    { label: 'Days', value: String(time.days).padStart(2, '0') },
    { label: 'Hours', value: String(time.hours).padStart(2, '0') },
    { label: 'Minutes', value: String(time.minutes).padStart(2, '0') },
    { label: 'Seconds', value: String(time.seconds).padStart(2, '0') },
  ];

  return (
    <div className={`inline-flex flex-col items-center ${compact ? 'gap-1.5' : 'gap-2.5'}`}>
      <div
        className={`flex items-center gap-1.5 font-semibold tracking-[0.2em] text-[#F4F4F5]/80 uppercase ${
          compact ? 'text-[10px]' : 'text-[11px]'
        }`}
      >
        <span className="h-1.5 w-1.5 rounded-full bg-[#FFFFFF] shadow-[0_0_10px_#FFFFFF] animate-ping" />
        Registration Closes • {EVENT_CONFIG.registrationCloseLabel}
      </div>
      <div className={`grid grid-cols-4 ${compact ? 'gap-2 sm:gap-3' : 'gap-2.5 sm:gap-4'}`}>
        {units.map((u, idx) => (
          <div
            key={u.label}
            className={`glass-card relative flex flex-col items-center justify-center overflow-hidden ${
              compact
                ? 'min-w-[58px] rounded-xl px-2.5 py-2 sm:min-w-[74px] sm:px-3.5 sm:py-2.5'
                : 'min-w-[68px] rounded-2xl px-3 py-3 sm:min-w-[92px] sm:px-5 sm:py-4'
            }`}
          >
            <div className="pointer-events-none absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-[#FFFFFF]/60 to-transparent" />
            <div className={`relative overflow-hidden ${compact ? 'h-7 sm:h-8' : 'h-9 sm:h-11'}`}>
              <AnimatePresence mode="popLayout" initial={false}>
                <motion.span
                  key={u.value}
                  initial={{ y: 18, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: -18, opacity: 0 }}
                  transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                  className={`font-display block font-extrabold tabular-nums text-gold-gradient ${
                    compact ? 'text-xl sm:text-2xl' : 'text-2xl sm:text-4xl'
                  }`}
                >
                  {u.value}
                </motion.span>
              </AnimatePresence>
            </div>
            <span
              className={`font-semibold tracking-[0.14em] text-[#F4F4F5] uppercase ${
                compact ? 'mt-0.5 text-[9px]' : 'mt-1 text-[10px] sm:text-[11px]'
              }`}
            >
              {u.label}
            </span>
            {idx < 3 && (
              <span
                className={`pointer-events-none absolute top-1/2 hidden -translate-y-1/2 font-bold text-[#FFFFFF]/50 sm:block ${
                  compact ? '-right-1.5 text-sm' : '-right-2 text-lg'
                }`}
              >
                :
              </span>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
