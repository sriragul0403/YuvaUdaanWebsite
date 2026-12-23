import { motion, useScroll, useTransform } from 'framer-motion';
import FluidField from './FluidField';

export function BackgroundCanvas() {
  const { scrollYProgress } = useScroll();
  const gridY = useTransform(scrollYProgress, [0, 1], ['0%', '14%']);

  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-black">
      {/* Liquid Mercury & Smoked Glass Fluid Field on Pure Pitch Black OLED */}
      <FluidField
        background="#000000"
        baseColor="#46443fff"
        accentColor="#e7e6e4ff"
        speed={85}
        hover={185}
        flow={{
          beam: 154,
          glow: 235,
          warp: 110,
          scale: 155,
        }}
      />

      {/* Deep pitch-black scrim for high-contrast glassmorphism */}
      <div className="absolute inset-0 bg-black/48" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(0,0,0,0.12)_0%,rgba(0,0,0,0.78)_100%)]" />

      {/* Architectural hairline scroll grid */}
      <motion.div
        style={{ y: gridY }}
        className="cyber-grid absolute inset-[-10%] opacity-40 [mask-image:radial-gradient(ellipse_at_center,black_22%,transparent_76%)]"
      />
    </div>
  );
}
