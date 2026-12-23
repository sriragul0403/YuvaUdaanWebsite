export function SrmTrpLogo({ compact = false }: { compact?: boolean }) {
  return (
    <div
      className={`inline-flex shrink-0 items-center justify-center overflow-hidden rounded-lg border border-white/80 bg-white shadow-[0_0_16px_rgba(255,255,255,0.16)] ${
        compact ? 'px-1.5 py-0.5' : 'px-2 py-1'
      }`}
    >
      <img
        src="/srm-trp-logo.jpg"
        alt="SRM TRP Engineering College, Tiruchirappalli"
        className={`block w-auto object-contain ${
          compact ? 'h-7' : 'h-8 xl:h-10'
        }`}
      />
    </div>
  );
}

export function SdgCellLogo() {
  return (
    <div
      className="flex h-8 w-8 items-center justify-center rounded-full border border-emerald-400/40 bg-[#121215]/90 shadow-[0_0_14px_rgba(52,211,153,0.22)]"
      title="SDG Cell"
    >
      <svg viewBox="0 0 32 32" className="h-5 w-5" fill="none">
        <circle cx="16" cy="16" r="10.5" stroke="#34D399" strokeWidth="1.6" strokeDasharray="3 2" />
        <circle cx="16" cy="16" r="6" fill="rgba(16,185,129,0.25)" stroke="#FFFFFF" strokeWidth="1.5" />
        <path d="M16 9.5V22.5M9.5 16H22.5" stroke="#6EE7B7" strokeWidth="1.3" strokeLinecap="round" />
      </svg>
    </div>
  );
}

export function NccLogo() {
  return (
    <div
      className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/25 bg-[#121215]/90 shadow-[0_0_14px_rgba(113,113,122,0.22)]"
      title="NCC Unit"
    >
      <svg viewBox="0 0 32 32" className="h-5 w-5" fill="none">
        <path d="M16 4L18.8 10.6L26 11.2L20.5 15.9L22.2 23L16 19.2L9.8 23L11.5 15.9L6 11.2L13.2 10.6L16 4Z" fill="rgba(255,255,255,0.22)" stroke="#FFFFFF" strokeWidth="1.4" strokeLinejoin="round" />
        <path d="M9 26.5H23" stroke="#71717A" strokeWidth="2.2" strokeLinecap="round" />
      </svg>
    </div>
  );
}

export function YuvaUdaanLogo({ size = 'sm' }: { size?: 'sm' | 'lg' }) {
  const iconClass = size === 'lg' ? 'h-12 w-12' : 'h-9 w-9';
  return (
    <div className="flex items-center gap-2.5">
      <div
        className={`${iconClass} relative flex items-center justify-center rounded-xl border border-[#FFFFFF]/50 bg-gradient-to-br from-[#FFFFFF]/25 via-[#71717A]/20 to-[#09090B] shadow-[0_0_24px_rgba(255,255,255,0.3)]`}
      >
        <svg viewBox="0 0 36 36" className="h-[72%] w-[72%]" fill="none">
          <defs>
            <linearGradient id="yuFlame" x1="6" y1="30" x2="30" y2="6" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#71717A" />
              <stop offset="55%" stopColor="#FFFFFF" />
              <stop offset="100%" stopColor="#FFFFFF" />
            </linearGradient>
          </defs>
          <path
            d="M18 4C18 4 24 11 24 17C24 20.5 21.8 23.2 18 24.5C14.2 23.2 12 20.5 12 17C12 11 18 4 18 4Z"
            fill="url(#yuFlame)"
          />
          <path
            d="M6 25C10.5 21 14 23 18 27.5C22 23 25.5 21 30 25C26 29.5 22 31.5 18 32C14 31.5 10 29.5 6 25Z"
            fill="rgba(255,255,255,0.85)"
          />
        </svg>
      </div>
      <div className="leading-none">
        <div className={`font-display font-extrabold tracking-tight text-white ${size === 'lg' ? 'text-2xl' : 'text-base sm:text-lg'}`}>
          YUVA <span className="text-gold-gradient">UDAAN</span>
        </div>
        <div className={`font-display font-bold tracking-[0.22em] text-[#FFFFFF]/90 ${size === 'lg' ? 'text-[11px] mt-1' : 'text-[9px] mt-0.5'}`}>
          2027 • 8 JAN
        </div>
      </div>
    </div>
  );
}
