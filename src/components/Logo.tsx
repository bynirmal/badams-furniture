interface LogoProps {
  compact?: boolean;
  className?: string;
}

export function Logo({ compact = false, className = '' }: LogoProps) {
  return (
    <div className={`inline-flex items-center gap-2.5 sm:gap-3 select-none ${className}`}>
      <div className="relative flex items-center justify-center w-9 h-9 sm:w-10 sm:h-10 shrink-0">
        <svg
          viewBox="0 0 48 48"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-9 h-9 sm:w-10 sm:h-10 drop-shadow-[0_4px_14px_rgba(212,175,106,0.28)]"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="badamsGold" x1="0" y1="0" x2="48" y2="48" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#F3DCA4" />
              <stop offset="50%" stopColor="#D4AF6A" />
              <stop offset="100%" stopColor="#8C6223" />
            </linearGradient>
          </defs>
          <rect x="3" y="3" width="42" height="42" rx="10" stroke="url(#badamsGold)" strokeWidth="1.2" strokeOpacity="0.65" />
          <path d="M9 12.5V35.5C9 37.5 10.5 39 12.5 39H35.5C37.5 39 39 37.5 39 35.5V12.5" stroke="url(#badamsGold)" strokeWidth="0.7" strokeOpacity="0.25" />
          <path
            d="M14 27C14 20.5 18.2 15 24 15C29.8 15 34 20.5 34 27"
            stroke="url(#badamsGold)"
            strokeWidth="2.1"
            strokeLinecap="round"
          />
          <path
            d="M11.5 23.5H15.5C16.6 23.5 17.5 24.4 17.5 25.5V29.5H30.5V25.5C30.5 24.4 31.4 23.5 32.5 23.5H36.5"
            stroke="url(#badamsGold)"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <line x1="16" y1="29.5" x2="14.5" y2="36" stroke="url(#badamsGold)" strokeWidth="2" strokeLinecap="round" />
          <line x1="32" y1="29.5" x2="33.5" y2="36" stroke="url(#badamsGold)" strokeWidth="2" strokeLinecap="round" />
          <circle cx="24" cy="22" r="2.2" fill="url(#badamsGold)" />
        </svg>
      </div>

      {!compact && (
        <div className="flex flex-col leading-none">
          <span className="font-serif-luxury text-[19px] sm:text-[24px] font-semibold tracking-[0.2em] sm:tracking-[0.22em] text-gold-gradient">
            BADAM&apos;S
          </span>
          <span className="text-[7.5px] sm:text-[9.5px] uppercase tracking-[0.24em] sm:tracking-[0.34em] text-[#C8BBA6]/80 mt-1 whitespace-nowrap">
            Furniture for a Better Life
          </span>
        </div>
      )}
    </div>
  );
}
