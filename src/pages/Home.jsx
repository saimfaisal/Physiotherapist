import { Link } from "react-router-dom";
import SectionHeading from "../components/SectionHeading";
import HeroCarousel from "../components/HeroCarousel";
import ParallaxLanding from "../components/ParallaxLanding";
import FitnessIntegrationSection from "../components/FitnessIntegrationSection";
import {
  clinicInfo,
  stats,
  highlights,
  services,
  testimonials,
  faqs,
} from "../data/clinic";
import {
  SpineIcon,
  RunnerIcon,
  RecoveryIcon,
  NeckIcon,
  PediatricIcon,
  ErgonomicsIcon,
} from "../components/Icons";
import heroTherapy from "../assets/hero-therapy.jpg";
import heroTreatment from "../assets/hero-treatment.jpg";

const serviceIcons = [SpineIcon, RunnerIcon, RecoveryIcon, NeckIcon, PediatricIcon, ErgonomicsIcon];

export default function Home() {
  const heroSlides = [
    {
      src: heroTherapy,
      alt: "Physiotherapist supporting a patient's leg stretch",
      label: "Personalized manual therapy",
      position: "center",
      imgClassName: "object-contain bg-white",
      frameClassName: "h-auto md:h-auto lg:h-auto aspect-[3/2]",
    },
    {
      src: heroTreatment,
      alt: "Physiotherapist guiding a patient's lower body stretch",
      label: "Hands-on mobility care",
      position: "center",
      imgClassName: "object-contain bg-white",
      frameClassName: "h-auto md:h-auto lg:h-auto aspect-[3/2]",
    },
    // {
    //   src: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=900&q=80",
    //   alt: "Physiotherapist consulting with a patient",
    //   label: "Patient-centered recovery",
    // },
  ];

  const phoneLink = clinicInfo.phone.replace(/[^0-9+]/g, "");

  return (
    <div>
      <section className="relative overflow-hidden bg-gradient-to-br from-sand-50 via-white to-brand-50">
        <div className="absolute inset-0">
          <div className="absolute -left-20 top-10 h-64 w-64 rounded-full bg-brand-100 blur-3xl" />
          <div className="absolute bottom-10 right-10 h-72 w-72 rounded-full bg-sand-200 blur-3xl" />
        </div>
        <div className="container relative space-y-10 pb-12 pt-20">
          <div className="space-y-8">
            <span className="badge">Trusted physiotherapy in San Diego</span>
            <div className="space-y-4">
              <h1 className="text-4xl font-semibold md:text-5xl">
                {clinicInfo.doctorName}
              </h1>
              <p className="text-lg text-slate-700">{clinicInfo.specialization}</p>
              <p className="text-base text-slate-600">{clinicInfo.tagline}</p>
            </div>
            <div className="flex flex-wrap gap-4">
              <Link to="/appointments" className="btn-primary">
                Book an Appointment
              </Link>
              <a className="btn-outline" href={`tel:${phoneLink}`}>
                <svg
                  className="h-4 w-4"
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
                Call {clinicInfo.phone}
              </a>
            </div>
            <div className="grid gap-4 md:grid-cols-3">
              {stats.map((stat) => (
                <div key={stat.label} className="glass-card">
                  <p className="text-2xl font-semibold text-slate-900">{stat.value}</p>
                  <p className="text-xs text-slate-600">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="relative pb-16">
          <div className="absolute -left-12 top-10 h-24 w-24 rounded-3xl bg-brand-600/80 shadow-lift" />
          <HeroCarousel slides={heroSlides} className="rounded-none" />
        </div>
      </section>

      <section className="section">
        <div className="container grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <SectionHeading
            title="Patient-focused care with measurable progress"
            subtitle="Our clinic combines clinical expertise with a welcoming environment. Every session is designed to help you move better, feel stronger, and stay active long-term."
          />
          <div className="grid gap-4">
            {highlights.map((highlight) => (
              <div key={highlight.title} className="glass-card">
                <h3 className="text-lg font-semibold text-slate-900">{highlight.title}</h3>
                <p className="mt-2 text-sm text-slate-600">{highlight.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-muted">
        <div className="container space-y-10">
          <SectionHeading
            title="Specialized physiotherapy services"
            subtitle="From orthopedic recovery to sports rehab, we tailor every plan to your lifestyle, goals, and timeline."
          />
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {services.slice(0, 6).map((service, index) => {
              const Icon = serviceIcons[index];
              return (
                <div
                  key={service.title}
                  className="group relative overflow-hidden rounded-3xl border border-sand-100 bg-white p-6 shadow-soft"
                >
                  <div className="absolute inset-0 -translate-x-full bg-gradient-to-r from-brand-500 to-brand-700 transition-transform duration-500 ease-out group-hover:translate-x-0" />
                  <div className="relative z-10">
                    <div className="motion-breath flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-50 transition group-hover:bg-white/20">
                      <Icon className="h-6 w-6 text-brand-700 transition group-hover:text-white" />
                    </div>
                    <h3 className="mt-4 text-lg font-semibold text-slate-900 transition group-hover:text-white">
                      {service.title}
                    </h3>
                    <p className="mt-2 text-sm text-slate-600 transition group-hover:text-brand-50">
                      {service.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
          <div>
            <Link to="/services" className="btn-outline">
              View all services
            </Link>
          </div>
        </div>
      </section>

      <FitnessIntegrationSection />

      <ParallaxLanding />


      <section className="section">
        <div className="container grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="space-y-6">
            <SectionHeading
              title="What patients are saying"
              subtitle="Real stories from people who regained strength, mobility, and confidence."
            />
            <Link to="/testimonials" className="btn-primary">
              Read more reviews
            </Link>
          </div>
          <div className="grid gap-4">
            {testimonials.map((review) => (
              <div key={review.name} className="glass-card">
                <div className="flex items-center gap-1 text-brand-500">
                  {Array.from({ length: review.rating }).map((_, index) => (
                    <span key={index}>★</span>
                  ))}
                </div>
                <p className="mt-3 text-sm text-slate-600">“{review.quote}”</p>
                <p className="mt-3 text-sm font-semibold text-slate-900">{review.name}</p>
                <p className="text-xs text-slate-500">{review.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-muted">
        <div className="container grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <SectionHeading
            title="Frequently asked questions"
            subtitle="Quick answers to help you prepare for your first visit."
          />
          <div className="space-y-4">
            {faqs.map((faq) => (
              <div key={faq.question} className="rounded-3xl border border-sand-100 bg-white p-6">
                <h3 className="text-base font-semibold text-slate-900">{faq.question}</h3>
                <p className="mt-2 text-sm text-slate-600">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* <section className="section">
        <div className="container">
          <div className="rounded-[32px] bg-brand-700 p-10 text-white md:p-14">
            <div className="grid gap-6 md:grid-cols-[1.2fr_0.8fr] md:items-center">
              <div className="space-y-4">
                <h2 className="text-3xl font-semibold">Ready to start healing?</h2>
                <p className="text-sm text-brand-50">
                  Book a one-on-one consultation and receive a customized recovery plan.
                </p>
              </div>
              <div className="flex flex-wrap gap-4 md:justify-end">
                <Link to="/appointments" className="btn-primary bg-white text-brand-700 hover:bg-sand-100">
                  Schedule now
                </Link>
                <Link to="/contact" className="btn-outline border-white text-white hover:border-sand-100">
                  Contact the clinic
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section> */}
    </div>
  );
}
