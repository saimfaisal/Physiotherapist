const baseClasses = "h-6 w-6 text-brand-700";

export function SpineIcon({ className = baseClasses }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M12 3v18" />
      <path d="M8 6c2 1.5 6 1.5 8 0" />
      <path d="M8 10c2 1.5 6 1.5 8 0" />
      <path d="M8 14c2 1.5 6 1.5 8 0" />
      <path d="M8 18c2 1.5 6 1.5 8 0" />
      <circle cx="12" cy="4" r="1" />
      <circle cx="12" cy="9" r="1" />
      <circle cx="12" cy="13" r="1" />
      <circle cx="12" cy="18" r="1" />
    </svg>
  );
}

export function RunnerIcon({ className = baseClasses }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <circle cx="16" cy="5" r="2" />
      <path d="M10 21l2-6 3-2" />
      <path d="M6 14l4-3 2 2 3 1" />
      <path d="M5 10l3-1 2-3" />
      <path d="M12 15l4 6" />
    </svg>
  );
}

export function RecoveryIcon({ className = baseClasses }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M4 12h16" />
      <path d="M12 4v16" />
      <path d="M7 7h10v10H7z" />
    </svg>
  );
}

export function NeckIcon({ className = baseClasses }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M9 4c0 2 1 3 3 3s3-1 3-3" />
      <path d="M8 7v4c0 2 2 3 4 3s4-1 4-3V7" />
      <path d="M7 16c2 2 8 2 10 0" />
      <path d="M9 20h6" />
    </svg>
  );
}

export function PediatricIcon({ className = baseClasses }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <circle cx="12" cy="7" r="3" />
      <path d="M8 21v-5a4 4 0 014-4h0a4 4 0 014 4v5" />
      <path d="M6 18h12" />
    </svg>
  );
}

export function ErgonomicsIcon({ className = baseClasses }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="4" y="3" width="16" height="10" rx="2" />
      <path d="M8 21h8" />
      <path d="M12 13v8" />
      <path d="M6 8h12" />
    </svg>
  );
}
