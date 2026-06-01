import SectionHeading from "../components/SectionHeading";
import { testimonials } from "../data/clinic";

export default function Testimonials() {
  return (
    <div>
      <section className="section">
        <div className="container space-y-10">
          <SectionHeading
            title="Patient testimonials"
            subtitle="Stories of recovery, resilience, and renewed movement from our community of patients."
            align="center"
          />
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {testimonials.map((review) => (
              <div key={review.name} className="rounded-[28px] border border-sand-100 bg-white p-6 shadow-soft">
                <div className="flex items-center gap-1 text-brand-500">
                  {Array.from({ length: review.rating }).map((_, index) => (
                    <span key={index}>★</span>
                  ))}
                </div>
                <p className="mt-4 text-sm text-slate-600">“{review.quote}”</p>
                <div className="mt-6 border-t border-sand-100 pt-4">
                  <p className="text-sm font-semibold text-slate-900">{review.name}</p>
                  <p className="text-xs text-slate-500">{review.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
