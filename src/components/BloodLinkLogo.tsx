interface BloodLinkLogoProps {
  variant?: 'dark' | 'light';
  size?: 'sm' | 'md' | 'lg';
  showTagline?: boolean;
}

export function BloodLinkLogo({
  variant = 'dark',
  size = 'md',
  showTagline = false,
}: BloodLinkLogoProps) {
  const iconSizes = {
    sm: 'h-8 w-8',
    md: 'h-9 w-9',
    lg: 'h-12 w-12',
  };

  const titleSizes = {
    sm: 'text-base',
    md: 'text-lg',
    lg: 'text-2xl',
  };

  const primaryText = variant === 'light' ? 'text-white' : 'text-navy';
  const accentText = variant === 'light' ? 'text-rose-200' : 'text-crimson';
  const taglineText = variant === 'light' ? 'text-white/65' : 'text-navy-muted';

  return (
    <span className="inline-flex items-center gap-2.5 select-none">
      <span
        className={`${iconSizes[size]} relative inline-flex shrink-0 items-center justify-center rounded-xl ${
          variant === 'light' ? 'bg-white/15 ring-1 ring-white/25' : 'bg-crimson shadow-crimson'
        }`}
      >
        <svg
          viewBox="0 0 32 32"
          fill="none"
          aria-hidden="true"
          className="h-[62%] w-[62%]"
        >
          <path
            d="M16 4.5C16 4.5 7 13.8 7 19.6C7 24.57 11.03 28.5 16 28.5C20.97 28.5 25 24.57 25 19.6C25 13.8 16 4.5 16 4.5Z"
            fill="#FFFFFF"
          />
          <path
            d="M10.5 19.6H13.3L14.8 16.5L17.1 22.4L18.8 19.6H21.5"
            stroke="#B5122A"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </span>
      <span className="flex flex-col leading-none">
        <span className={`${titleSizes[size]} font-extrabold tracking-tight ${primaryText}`}>
          Blood<span className={accentText}>Link</span>
        </span>
        {showTagline && (
          <span className={`mt-1 text-[11px] font-medium tracking-wide ${taglineText}`}>
            Connecting Blood Donors. Saving Lives.
          </span>
        )}
      </span>
    </span>
  );
}
