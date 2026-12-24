import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { Trophy, Ticket, CalendarClock, Users } from 'lucide-react';
import { useApp } from '../context/AppContext';

function AnimatedNumber({ value }: { value: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return;
    let frame = 0;
    const duration = 850;
    const start = performance.now();
    const startVal = display;

    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.round(startVal + (value - startVal) * eased));
      if (progress < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value, inView]);

  return <span ref={ref}>{display}</span>;
}

export function QuickStatsStrip() {
  const { totalTeams, totalParticipants, isLiveFirebase } = useApp();

  const stats = [
    {
      label: 'Official Contests',
      value: <AnimatedNumber value={11} />,
      sub: 'Across Create, Serve & Express',
      icon: Trophy,
      badge: 'bg-blue-50 text-blue-600 border-blue-100',
    },
    {
      label: 'Registration Fee',
      value: '₹0',
      sub: 'Free Entry for All Students',
      icon: Ticket,
      badge: 'bg-emerald-50 text-emerald-600 border-emerald-100',
    },
    {
      label: 'Event Day',
      value: '8 Jan 2027',
      sub: '10:00 AM – 5:00 PM (Check-in 9 AM)',
      icon: CalendarClock,
      badge: 'bg-amber-50 text-amber-600 border-amber-100',
    },
    {
      label: 'Live Registered Teams',
      value: <AnimatedNumber value={totalTeams} />,
      sub: `${totalParticipants} students • ${isLiveFirebase ? 'Live Firestore' : 'Live Preview'}`,
      icon: Users,
      badge: 'bg-slate-100 text-slate-800 border-slate-200',
      live: true,
    },
  ];

  return (
    <section id="live-stats" className="relative z-10 mx-auto max-w-7xl scroll-mt-20 px-4 py-12 sm:px-6 sm:py-16">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((item, idx) => {
          const Icon = item.icon;
          return (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.55, delay: idx * 0.07, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -4 }}
              className="glass-card relative rounded-3xl p-6"
            >
              <div className="flex items-start justify-between">
                <div className={`flex h-11 w-11 items-center justify-center rounded-2xl border ${item.badge}`}>
                  <Icon className="h-5 w-5" />
                </div>
                {item.live && (
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-1 text-[10px] font-bold tracking-wider text-emerald-700 uppercase">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
                    LIVE
                  </span>
                )}
              </div>
              <div className="mt-5 font-display text-3xl font-extrabold tracking-tight text-[#0F172A]">
                {item.value}
              </div>
              <div className="mt-1 text-sm font-bold text-slate-800">{item.label}</div>
              <div className="mt-0.5 text-xs text-slate-500">{item.sub}</div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
