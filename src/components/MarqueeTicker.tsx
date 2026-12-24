import { Sparkles } from 'lucide-react';

const ITEMS = [
  '11 OFFICIAL CONTESTS',
  '₹0 FREE ENTRY',
  'FRIDAY, 8 JANUARY 2027',
  'CREATE • SERVE • EXPRESS',
  'SHARK TANK YUVA',
  'ASTRA-SIM DEFENCE & SPACE',
  'AI FOR BHARAT HACKATHON',
  'NET-ZERO GREEN AUDIT',
  'DESIGN THINKING QUEST',
  'THATHAMANGALAM SOLUTIONS',
  '60 RUNWAY SLOTS',
  'INSTANT QR TALENT PASSPORT',
  'SRM TRP ENGINEERING COLLEGE',
  'SDG CELL & NCC',
];

export function MarqueeTicker() {
  const repeated = [...ITEMS, ...ITEMS];

  return (
    <div className="relative z-10 w-full overflow-hidden border-y border-[#E4E2DC] bg-white/85 py-3 backdrop-blur-sm">
      <div className="animate-marquee flex items-center gap-7">
        {repeated.map((text, i) => (
          <div
            key={`${text}-${i}`}
            className="flex shrink-0 items-center gap-7 font-display text-[11px] font-bold tracking-[0.18em] text-slate-700 uppercase"
          >
            <span>{text}</span>
            <Sparkles
              className={`h-3 w-3 ${
                i % 3 === 0 ? 'text-[#2563EB]' : i % 3 === 1 ? 'text-[#059669]' : 'text-[#D97706]'
              }`}
            />
          </div>
        ))}
      </div>
    </div>
  );
}
