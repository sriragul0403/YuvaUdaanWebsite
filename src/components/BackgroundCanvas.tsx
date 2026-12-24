import { useEffect, useState } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';

interface FloatingParticle {
  id: number;
  left: string;
  size: number;
  duration: number;
  delay: number;
  color: string;
  driftX: number;
}

const PARTICLES: FloatingParticle[] = Array.from({ length: 18 }, (_, i) => ({
  id: i,
  left: `${(i * 5.6 + 3) % 96}%`,
  size: 4 + (i % 4) * 2.5,
  duration: 14 + (i % 5) * 3.5,
  delay: -(i * 2.1),
  color: i % 3 === 0 ? '#2563EB' : i % 3 === 1 ? '#059669' : '#D97706',
  driftX: i % 2 === 0 ? 22 : -22,
}));

export function BackgroundCanvas() {
  const { scrollYProgress } = useScroll();
  const smoothScroll = useSpring(scrollYProgress, { stiffness: 90, damping: 24 });

  // Multi-layer parallax depths
  const gridY = useTransform(smoothScroll, [0, 1], ['0%', '14%']);
  const motifSlowY = useTransform(smoothScroll, [0, 1], ['0%', '-12%']);
  const motifFastY = useTransform(smoothScroll, [0, 1], ['0%', '-24%']);
  const wheelRotate = useTransform(smoothScroll, [0, 1], [0, 120]);
  const arcRotate = useTransform(smoothScroll, [0, 1], [0, -75]);

  // Cursor spotlight (gentle, desktop only)
  const [pointer, setPointer] = useState({ x: 50, y: 30 });
  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      setPointer({
        x: (e.clientX / window.innerWidth) * 100,
        y: (e.clientY / window.innerHeight) * 100,
      });
    };
    window.addEventListener('mousemove', onMove, { passive: true });
    return () => window.removeEventListener('mousemove', onMove);
  }, []);

  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#F8F7F4]" aria-hidden="true">
      {/* 1. Luminous drifting pillar washes (Create / Serve / Express) */}
      <motion.div
        animate={{ x: [0, 36, -18, 0], y: [0, -24, 18, 0], scale: [1, 1.08, 0.96, 1] }}
        transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -top-36 -left-24 h-[540px] w-[540px] rounded-full blur-3xl"
        style={{ background: 'radial-gradient(circle, rgba(37,99,235,0.20) 0%, rgba(37,99,235,0) 70%)' }}
      />
      <motion.div
        animate={{ x: [0, -40, 22, 0], y: [0, 26, -16, 0], scale: [1, 1.1, 0.95, 1] }}
        transition={{ duration: 22, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute top-[16%] -right-32 h-[600px] w-[600px] rounded-full blur-3xl"
        style={{ background: 'radial-gradient(circle, rgba(217,119,6,0.19) 0%, rgba(217,119,6,0) 70%)' }}
      />
      <motion.div
        animate={{ x: [0, 28, -32, 0], y: [0, -20, 12, 0], scale: [1, 1.06, 0.94, 1] }}
        transition={{ duration: 20, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -bottom-36 left-[24%] h-[560px] w-[560px] rounded-full blur-3xl"
        style={{ background: 'radial-gradient(circle, rgba(5,150,105,0.18) 0%, rgba(5,150,105,0) 70%)' }}
      />

      {/* 2. Subtle cursor-reactive light veil */}
      <div
        className="absolute inset-0 transition-opacity duration-300"
        style={{
          background: `radial-gradient(460px circle at ${pointer.x}% ${pointer.y}%, rgba(255,255,255,0.68), rgba(37,99,235,0.04) 45%, transparent 72%)`,
        }}
      />

      {/* 3. Architectural parallax grid */}
      <motion.div
        style={{ y: gridY }}
        className="cyber-grid absolute inset-[-10%] opacity-85 [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_86%)]"
      />

      {/* 4. Flowing "Udaan" (Rising Flight) Ribbon Curves */}
      <svg
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 h-full w-full opacity-55"
        fill="none"
      >
        <defs>
          <linearGradient id="udaanArcBlue" x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#2563EB" stopOpacity="0" />
            <stop offset="45%" stopColor="#2563EB" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#059669" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="udaanArcAmber" x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#D97706" stopOpacity="0" />
            <stop offset="50%" stopColor="#D97706" stopOpacity="0.42" />
            <stop offset="100%" stopColor="#2563EB" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="udaanArcGreen" x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#059669" stopOpacity="0" />
            <stop offset="50%" stopColor="#059669" stopOpacity="0.42" />
            <stop offset="100%" stopColor="#D97706" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* Animated soaring dashed flight paths */}
        <motion.path
          d="M-80 760 C 260 660, 420 260, 820 300 C 1180 335, 1260 120, 1520 40"
          stroke="url(#udaanArcBlue)"
          strokeWidth="2.2"
          strokeDasharray="10 14"
          animate={{ strokeDashoffset: [0, -144] }}
          transition={{ duration: 12, repeat: Infinity, ease: 'linear' }}
        />
        <motion.path
          d="M-60 880 C 310 710, 560 540, 880 490 C 1180 442, 1310 260, 1540 160"
          stroke="url(#udaanArcAmber)"
          strokeWidth="2"
          strokeDasharray="6 12"
          animate={{ strokeDashoffset: [0, -108] }}
          transition={{ duration: 15, repeat: Infinity, ease: 'linear' }}
        />
        <motion.path
          d="M120 940 C 380 760, 620 210, 1020 140 C 1240 100, 1380 60, 1540 -20"
          stroke="url(#udaanArcGreen)"
          strokeWidth="1.8"
          strokeDasharray="14 18"
          animate={{ strokeDashoffset: [0, -192] }}
          transition={{ duration: 18, repeat: Infinity, ease: 'linear' }}
        />

        {/* Delicate rising paper-plane / chevron gliders */}
        <motion.g
          animate={{ x: [140, 1180], y: [740, 120], opacity: [0, 0.75, 0.75, 0] }}
          transition={{ duration: 16, repeat: Infinity, ease: 'easeInOut', repeatDelay: 1.5 }}
        >
          <path d="M0 0 L18 -7 L12 10 L7 2 Z" fill="#2563EB" opacity="0.55" />
        </motion.g>
        <motion.g
          animate={{ x: [320, 1340], y: [830, 190], opacity: [0, 0.65, 0.65, 0] }}
          transition={{ duration: 19, repeat: Infinity, ease: 'easeInOut', delay: 6 }}
        >
          <path d="M0 0 L16 -6 L11 9 L6 2 Z" fill="#D97706" opacity="0.5" />
        </motion.g>
      </svg>

      {/* 5. Thematic Floating Line-Art Motifs (SDG wheel, Circuit Hex, Soaring Wings, Orbit) */}
      {/* Top-Left: SDG / Sustainability Rotating Petal Wheel */}
      <motion.div
        style={{ y: motifSlowY, rotate: wheelRotate }}
        className="absolute top-[10%] left-[3%] hidden h-36 w-36 opacity-35 sm:block"
      >
        <svg viewBox="0 0 120 120" className="h-full w-full" fill="none">
          <circle cx="60" cy="60" r="46" stroke="#059669" strokeWidth="1.2" strokeDasharray="5 5" />
          <circle cx="60" cy="60" r="24" stroke="#059669" strokeWidth="1.2" />
          {Array.from({ length: 8 }, (_, i) => {
            const angle = i * 45;
            return (
              <path
                key={i}
                d="M60 14 C68 28, 68 38, 60 44 C52 38, 52 28, 60 14 Z"
                stroke="#059669"
                strokeWidth="1.2"
                fill="rgba(5,150,105,0.08)"
                transform={`rotate(${angle} 60 60)`}
              />
            );
          })}
        </svg>
      </motion.div>

      {/* Top-Right: Astra-Sim / Innovation Orbital Ring */}
      <motion.div
        style={{ y: motifFastY, rotate: arcRotate }}
        className="absolute top-[12%] right-[4%] hidden h-44 w-44 opacity-35 sm:block"
      >
        <svg viewBox="0 0 140 140" className="h-full w-full" fill="none">
          <ellipse cx="70" cy="70" rx="58" ry="22" stroke="#2563EB" strokeWidth="1.3" transform="rotate(-24 70 70)" />
          <ellipse cx="70" cy="70" rx="58" ry="22" stroke="#2563EB" strokeWidth="1" strokeDasharray="4 6" transform="rotate(34 70 70)" />
          <circle cx="70" cy="70" r="10" stroke="#2563EB" strokeWidth="1.4" fill="rgba(37,99,235,0.1)" />
          <circle cx="118" cy="48" r="4" fill="#2563EB" />
          <circle cx="24" cy="92" r="3.5" fill="#D97706" />
        </svg>
      </motion.div>

      {/* Mid-Left: Hexagonal Tech / AI Nodes */}
      <motion.div
        style={{ y: motifFastY }}
        animate={{ y: [0, -14, 0], rotate: [0, 6, 0] }}
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute top-[52%] left-[5%] hidden h-28 w-28 opacity-30 lg:block"
      >
        <svg viewBox="0 0 100 100" className="h-full w-full" fill="none">
          <polygon points="50,8 88,30 88,70 50,92 12,70 12,30" stroke="#2563EB" strokeWidth="1.3" fill="rgba(37,99,235,0.05)" />
          <polygon points="50,24 72,37 72,63 50,76 28,63 28,37" stroke="#059669" strokeWidth="1.1" strokeDasharray="3 4" />
          <circle cx="50" cy="8" r="3.5" fill="#2563EB" />
          <circle cx="88" cy="70" r="3.5" fill="#059669" />
          <circle cx="12" cy="70" r="3.5" fill="#D97706" />
        </svg>
      </motion.div>

      {/* Mid-Right: Soaring Youth Flame / Sunrise Emblem */}
      <motion.div
        style={{ y: motifSlowY }}
        animate={{ y: [0, 12, 0], scale: [1, 1.05, 1] }}
        transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute top-[58%] right-[5%] hidden h-32 w-32 opacity-30 lg:block"
      >
        <svg viewBox="0 0 100 100" className="h-full w-full" fill="none">
          <path d="M50 14 C62 32, 68 48, 50 64 C32 48, 38 32, 50 14 Z" stroke="#D97706" strokeWidth="1.4" fill="rgba(217,119,6,0.1)" />
          <path d="M18 68 C32 54, 42 60, 50 74 C58 60, 68 54, 82 68" stroke="#D97706" strokeWidth="1.4" strokeLinecap="round" />
          <path d="M26 78 C38 68, 46 72, 50 82 C54 72, 62 68, 74 78" stroke="#0F172A" strokeWidth="1" strokeLinecap="round" opacity="0.5" />
        </svg>
      </motion.div>

      {/* 6. Gently Rising Spark Particles */}
      {PARTICLES.map((p) => (
        <motion.span
          key={p.id}
          initial={{ y: '108vh', x: 0, opacity: 0 }}
          animate={{
            y: '-10vh',
            x: [0, p.driftX, -p.driftX * 0.5, 0],
            opacity: [0, 0.42, 0.42, 0],
          }}
          transition={{
            duration: p.duration,
            repeat: Infinity,
            delay: p.delay,
            ease: 'linear',
          }}
          style={{
            left: p.left,
            width: p.size,
            height: p.size,
            backgroundColor: p.color,
          }}
          className="absolute top-0 rounded-full"
        />
      ))}
    </div>
  );
}
