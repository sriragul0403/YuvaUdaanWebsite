import { Sparkles } from 'lucide-react';

const ITEMS = [
  '11 ELECTRIFYING CONTESTS',
  '₹0 FREE ENTRY',
  'FRIDAY, 8 JANUARY 2027',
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
    <div className="relative z-10 w-full overflow-hidden border-y border-[#FFFFFF]/22 bg-[#121215]/72 py-2.5 backdrop-blur-md">
      <div className="animate-marquee flex items-center gap-7">
        {repeated.map((text, i) => (
          <div
            key={`${text}-${i}`}
            className="flex shrink-0 items-center gap-7 font-display text-[11px] font-bold tracking-[0.2em] text-[#F4F4F5]/90 uppercase"
          >
            <span>{text}</span>
            <Sparkles className="h-3 w-3 text-[#71717A]" />
          </div>
        ))}
      </div>
    </div>
  );
}
