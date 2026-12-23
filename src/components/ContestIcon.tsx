import {
  Handshake,
  Store,
  Cog,
  Leaf,
  Code2,
  Compass,
  Lightbulb,
  Recycle,
  BrainCircuit,
  Sparkles,
  Mic,
  MapPin,
  QrCode,
  Flame,
  Sun,
  Rocket,
  Utensils,
  Zap,
  Star,
  Trophy,
  LucideProps,
} from 'lucide-react';

const ICON_MAP: Record<string, React.ComponentType<LucideProps>> = {
  Handshake,
  Store,
  Cog,
  Leaf,
  Code2,
  Compass,
  Lightbulb,
  Recycle,
  BrainCircuit,
  Sparkles,
  Mic,
  MapPin,
  QrCode,
  Flame,
  Sun,
  Rocket,
  Utensils,
  Zap,
  Star,
  Trophy,
};

export function DynamicIcon({ name, ...props }: { name: string } & LucideProps) {
  const Icon = ICON_MAP[name] || Sparkles;
  return <Icon {...props} />;
}
