import SectionHeading from "../components/SectionHeading";
import { services } from "../data/clinic";
import {
  SpineIcon,
  RunnerIcon,
  RecoveryIcon,
  NeckIcon,
  PediatricIcon,
  ErgonomicsIcon,
} from "../components/Icons";
import BodyMapSection from "../components/BodyMapSection";

const serviceIcons = [SpineIcon, RunnerIcon, RecoveryIcon, NeckIcon, PediatricIcon, ErgonomicsIcon];

export default function Services() {
  return (
    <div>
      <section className="section">
        <div className="container space-y-10">
          <SectionHeading
            title="Physiotherapy services"
            subtitle="Comprehensive treatment plans built to relieve pain, restore mobility, and prevent future injury."
          />
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {services.map((service, index) => {
              const Icon = serviceIcons[index];
              return (
                <div
                  key={service.title}
                  className="group relative overflow-hidden rounded-3xl border border-sand-100 bg-white p-6 shadow-soft"
                >
                  <div className="absolute inset-0 -translate-x-full bg-gradient-to-r from-brand-500 to-brand-700 transition-transform duration-1000 ease-out group-hover:translate-x-0" />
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
        </div>
      </section>

      <BodyMapSection />

      <section className="section section-muted">
        <div className="container grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <SectionHeading
            title="What to expect"
            subtitle="Each service includes a comprehensive assessment, hands-on treatment, and home exercises tailored to your goals."
          />
          <div className="space-y-4">
            {[
              "Initial evaluation with movement analysis and goal setting.",
              "Manual therapy, mobility work, and targeted strengthening.",
              "Progress tracking with adjustments based on your response.",
              "Education and prevention strategies for long-term success.",
            ].map((item) => (
              <div key={item} className="rounded-3xl border border-sand-100 bg-white p-5 text-sm text-slate-600">
                {item}
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
