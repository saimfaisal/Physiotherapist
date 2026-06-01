import { NavLink, Link } from "react-router-dom";
import { useState } from "react";
import { clinicInfo } from "../data/clinic";
import LogoMark from "./LogoMark";

const navLinks = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  { label: "Services", to: "/services" },
  // { label: "Appointments", to: "/appointments" },
  { label: "Testimonials", to: "/testimonials" },
  { label: "Contact", to: "/contact" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-sand-50/90 backdrop-blur">
      <div className="border-b border-sand-100">
        <div className="container flex items-center justify-between py-2 text-xs text-slate-600">
          <span>Same-day appointments available for urgent pain relief.</span>
          <span className="hidden items-center gap-2 md:flex">
            <svg
              className="h-4 w-4 text-brand-600"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M22 16.9v2a2 2 0 01-2.2 2A19.8 19.8 0 013 5.2 2 2 0 015 3h2a2 2 0 012 1.7l.4 2a2 2 0 01-.5 1.8l-1.4 1.4a16 16 0 006.6 6.6l1.4-1.4a2 2 0 011.8-.5l2 .4a2 2 0 011.7 2z" />
            </svg>
            {clinicInfo.phone}
          </span>
        </div>
      </div>
      <div className="container flex items-center justify-between py-4">
        <Link to="/" className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white shadow-soft">
            <LogoMark className="h-8 w-8" />
          </div>
          <div>
            <p className="text-base font-semibold text-slate-900">{clinicInfo.name}</p>
            <p className="text-xs text-slate-500">MoveWell Physio</p>
          </div>
        </Link>

        <nav className="hidden items-center gap-6 lg:flex">
          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                `text-sm font-semibold transition ${
                  isActive ? "text-brand-700" : "text-slate-600 hover:text-brand-700"
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
          <NavLink to="/appointments" className="btn-primary">
            Book Appointment
          </NavLink>
        </nav>

        <button
          type="button"
          className="inline-flex items-center justify-center rounded-full border border-sand-200 p-2 text-slate-700 transition hover:border-brand-300 lg:hidden"
          onClick={() => setIsOpen((open) => !open)}
          aria-label="Toggle navigation"
          aria-expanded={isOpen}
        >
          <svg
            className="h-5 w-5"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M4 6h16" />
            <path d="M4 12h16" />
            <path d="M4 18h16" />
          </svg>
        </button>
      </div>

      {isOpen ? (
        <div className="border-t border-sand-100 bg-white/95 lg:hidden">
          <div className="container flex flex-col gap-4 py-6">
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                className={({ isActive }) =>
                  `text-base font-semibold ${
                    isActive ? "text-brand-700" : "text-slate-700"
                  }`
                }
                onClick={() => setIsOpen(false)}
              >
                {link.label}
              </NavLink>
            ))}
            <NavLink to="/appointments" className="btn-primary" onClick={() => setIsOpen(false)}>
              Book Appointment
            </NavLink>
          </div>
        </div>
      ) : null}
    </header>
  );
}
