interface BrandMarkProps {
  className?: string;
}

export function BrandMark({ className = "size-7" }: BrandMarkProps) {
  return (
    <svg viewBox="0 0 32 32" fill="none" aria-hidden="true" className={className}>
      <rect width="32" height="32" rx="8" className="fill-primary" />
      <path
        d="M11 8.5v15M21.5 8.5 12.75 16l8.75 7.5"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="stroke-primary-foreground"
      />
      <circle cx="21.5" cy="16" r="2.1" className="fill-accent" />
    </svg>
  );
}
