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
    const duration = 900;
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
      label: 'Contests to Explore',
      value: <AnimatedNumber value={11} />,
      sub: '8 Primary • 3 Add-On',
      icon: Trophy,
      glow: 'from-white/15 to-zinc-500/5',
      iconColor: 'text-[#FFFFFF]',
    },
    {
      label: 'Registration Fee',
      value: '₹0',
      sub: 'Free Entry for SRM TRP Students',
      icon: Ticket,
      glow: 'from-emerald-400/20 to-emerald-600/5',
      iconColor: 'text-emerald-400',
    },
    {
      label: 'Event Day',
      value: '8 Jan 2027',
      sub: '10:00 AM – 5:00 PM (Check-in 9 AM)',
      icon: CalendarClock,
      glow: 'from-sky-400/20 to-blue-600/5',
      iconColor: 'text-sky-400',
    },
    {
      label: 'Live Registered Teams',
      value: <AnimatedNumber value={totalTeams} />,
      sub: `${totalParticipants} students • ${isLiveFirebase ? 'Live Firestore' : 'Live Preview'}`,
      icon: Users,
      glow: 'from-[#71717A]/25 to-[#FFFFFF]/5',
      iconColor: 'text-[#F4F4F5]',
      live: true,
    },
  ];

  return (
    <section id="live-stats" className="relative z-10 mx-auto max-w-7xl scroll-mt-20 px-4 py-14 sm:px-6 sm:py-20">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((item, idx) => {
          const Icon = item.icon;
          return (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 36 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{
                duration: 0.65,
                delay: idx * 0.09,
                ease: [0.22, 1, 0.36, 1],
              }}
              whileHover={{ y: -6, transition: { duration: 0.22 } }}
              className="glass-card group relative overflow-hidden rounded-3xl p-6"
            >
              <div
                className={`pointer-events-none absolute -top-12 -right-12 h-32 w-32 rounded-full bg-gradient-to-br ${item.glow} blur-2xl transition-transform duration-500 group-hover:scale-125`}
              />
              <div className="relative flex items-start justify-between">
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-white/10 bg-white/5">
                  <Icon className={`h-5 w-5 ${item.iconColor}`} />
                </div>
                {item.live && (
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/35 bg-emerald-500/12 px-2.5 py-1 text-[10px] font-bold tracking-wider text-emerald-300 uppercase">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    LIVE
                  </span>
                )}
              </div>
              <div className="relative mt-5 font-display text-3xl font-extrabold tracking-tight text-white sm:text-[2rem]">
                {item.value}
              </div>
              <div className="relative mt-1 text-sm font-semibold text-[#F4F4F5]/90">
                {item.label}
              </div>
              <div className="relative mt-1 text-xs text-[#F4F4F5]/75">{item.sub}</div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
