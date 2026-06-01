import SectionHeading from "../components/SectionHeading";
import { clinicInfo, credentials, experienceTimeline } from "../data/clinic";

export default function About() {
  return (
    <div>
      <section className="section">
        <div className="container grid gap-10 lg:grid-cols-[1fr_1fr]">
          <div className="space-y-6">
            <SectionHeading
              title="Meet your physiotherapist"
              subtitle="Dr. Rahman blends sports medicine experience with compassionate care, guiding each patient toward confident movement."
            />
            <p className="text-sm text-slate-600">
              {clinicInfo.doctorName} is committed to helping patients recover from pain, injury, and post-surgical
              conditions through evidence-based physiotherapy. Her approach combines manual therapy, progressive
              strengthening, and education so patients can take control of their recovery.
            </p>
            <p className="text-sm text-slate-600">
              She has supported professional athletes, weekend runners, and individuals returning to everyday routines
              after surgery. Every plan begins with a thorough evaluation and stays focused on your goals.
            </p>
          </div>
          <div className="relative">
            <img
              className="h-full w-full rounded-[32px] object-cover shadow-lift"
              src="https://images.unsplash.com/photo-1526256262350-7da7584cf5eb?auto=format&fit=crop&w=900&q=80"
              alt="Physiotherapist in clinic"
            />
            <div className="absolute -bottom-6 -left-6 rounded-3xl bg-white p-6 shadow-soft">
              <p className="text-xs font-semibold uppercase tracking-wide text-brand-600">Clinic Philosophy</p>
              <p className="mt-2 text-sm text-slate-600">
                Personalized plans, clear milestones, and care that fits your lifestyle.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section section-muted">
        <div className="container grid gap-10 lg:grid-cols-[1fr_1fr]">
          <div className="space-y-6">
            <SectionHeading
              title="Qualifications & certifications"
              subtitle="Advanced training ensures the latest techniques and safety standards for every patient."
            />
            <ul className="space-y-3 text-sm text-slate-600">
              {credentials.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <span className="mt-1 h-2 w-2 rounded-full bg-brand-500" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="space-y-6">
            <SectionHeading
              title="Experience timeline"
              subtitle="A career focused on orthopedic recovery and athletic performance."
            />
            <div className="space-y-5">
              {experienceTimeline.map((item) => (
                <div key={item.year} className="rounded-3xl border border-sand-100 bg-white p-6">
                  <p className="text-xs font-semibold uppercase tracking-wide text-brand-600">{item.year}</p>
                  <h3 className="mt-2 text-base font-semibold text-slate-900">{item.title}</h3>
                  <p className="mt-2 text-sm text-slate-600">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
