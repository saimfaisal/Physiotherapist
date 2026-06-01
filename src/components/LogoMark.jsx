export default function LogoMark({ className = "h-7 w-7" }) {
  return (
    <svg
      className={className}
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <g fill="currentColor" className="text-brand-700">
        <circle cx="46" cy="24" r="12" />
        <path d="M46 36c-18 0-28 14-28 30 0 16 9 30 20 38 3 2 6 3 8 3 2 0 5-1 8-3 11-8 20-22 20-38 0-16-10-30-28-30z" />
      </g>
      <g fill="currentColor" className="text-brand-400">
        <circle cx="46" cy="46" r="3" />
        <circle cx="46" cy="56" r="3" />
        <circle cx="46" cy="66" r="3" />
        <circle cx="46" cy="76" r="3" />
      </g>
      <path
        d="M16 70c18-16 46-18 68-2"
        className="text-amber-500"
        stroke="currentColor"
        strokeWidth="6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M84 60l18 4-12 14z" className="text-amber-500" fill="currentColor" />
    </svg>
  );
}
