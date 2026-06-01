import { Link } from "react-router-dom";
import { clinicInfo } from "../data/clinic";
import LogoMark from "./LogoMark";

const quickLinks = [
  { label: "About", to: "/about" },
  { label: "Services", to: "/services" },
  { label: "Appointments", to: "/appointments" },
  { label: "Testimonials", to: "/testimonials" },
  { label: "Contact", to: "/contact" },
];

const socials = [
  { label: "Instagram", href: "https://www.instagram.com" },
  { label: "Facebook", href: "https://www.facebook.com" },
  { label: "LinkedIn", href: "https://www.linkedin.com" },
];

const iconClass = "h-5 w-5";

export default function Footer() {
  return (
    <footer className="border-t border-sand-100 bg-white">
      <div className="container grid gap-10 py-12 md:grid-cols-[1.3fr_1fr_1fr]">
        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-white shadow-soft">
              <LogoMark className="h-7 w-7" />
            </div>
            <p className="text-lg font-semibold text-slate-900">{clinicInfo.name}</p>
          </div>
          <p className="text-sm text-slate-600">{clinicInfo.tagline}</p>
          <div className="space-y-1 text-sm text-slate-600">
            <p>{clinicInfo.address}</p>
            <p>{clinicInfo.phone}</p>
            <p>{clinicInfo.email}</p>
          </div>
        </div>

        <div className="space-y-4">
          <p className="text-sm font-semibold text-slate-900">Quick Links</p>
          <ul className="space-y-2 text-sm text-slate-600">
            {quickLinks.map((link) => (
              <li key={link.to}>
                <Link className="transition hover:text-brand-700" to={link.to}>
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="space-y-4">
          <p className="text-sm font-semibold text-slate-900">Stay Connected</p>
          <div className="flex items-center gap-4 text-slate-500">
            {socials.map((social) => (
              <a
                key={social.label}
                className="transition hover:text-brand-700"
                href={social.href}
                target="_blank"
                rel="noreferrer"
                aria-label={social.label}
              >
                {social.label === "Instagram" ? (
                  <svg className={iconClass} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
                    <rect x="3" y="3" width="18" height="18" rx="5" />
                    <circle cx="12" cy="12" r="4" />
                    <circle cx="17.5" cy="6.5" r="1" fill="currentColor" />
                  </svg>
                ) : null}
                {social.label === "Facebook" ? (
                  <svg className={iconClass} viewBox="0 0 24 24" fill="currentColor">
                    <path d="M13.5 9H16V6h-2.5c-2.1 0-3.5 1.4-3.5 3.7V12H8v3h2v6h3v-6h2.4l.6-3H13v-2.1c0-.6.3-.9 1.1-.9z" />
                  </svg>
                ) : null}
                {social.label === "LinkedIn" ? (
                  <svg className={iconClass} viewBox="0 0 24 24" fill="currentColor">
                    <path d="M6.9 8.7H4V20h2.9V8.7zM5.4 4C4.5 4 4 4.6 4 5.4 4 6.2 4.6 6.8 5.4 6.8 6.2 6.8 6.8 6.2 6.8 5.4 6.8 4.6 6.2 4 5.4 4zM20 13.1c0-3-1.6-4.4-3.8-4.4-1.7 0-2.5 1-2.9 1.7h-.1V8.7H10.4c0 1.1.1 11.3.1 11.3h2.9v-6.3c0-.3 0-.6.1-.8.3-.6.8-1.2 1.7-1.2 1.2 0 1.7.9 1.7 2.2V20H20v-6.9z" />
                  </svg>
                ) : null}
              </a>
            ))}
          </div>
        </div>
      </div>
      <div className="border-t border-sand-100 py-4 text-center text-xs text-slate-500">
        © {new Date().getFullYear()} {clinicInfo.name}. All rights reserved.
      </div>
    </footer>
  );
}
