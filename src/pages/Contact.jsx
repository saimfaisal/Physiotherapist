import SectionHeading from "../components/SectionHeading";
import { clinicInfo } from "../data/clinic";

export default function Contact() {
  return (
    <div>
      <section className="section">
        <div className="container grid gap-10 lg:grid-cols-[1fr_1fr]">
          <div className="space-y-6">
            <SectionHeading
              title="Contact the clinic"
              subtitle="We are here to answer your questions and schedule the right care for you."
            />
            <div className="space-y-4">
              <div className="rounded-3xl border border-sand-100 bg-white p-6">
                <p className="text-sm font-semibold text-slate-900">Clinic address</p>
                <p className="mt-2 text-sm text-slate-600">{clinicInfo.address}</p>
              </div>
              <div className="rounded-3xl border border-sand-100 bg-white p-6">
                <p className="text-sm font-semibold text-slate-900">Phone</p>
                <p className="mt-2 flex items-center gap-2 text-sm text-slate-600">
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
                </p>
              </div>
              <div className="rounded-3xl border border-sand-100 bg-white p-6">
                <p className="text-sm font-semibold text-slate-900">Email</p>
                <p className="mt-2 text-sm text-slate-600">{clinicInfo.email}</p>
              </div>
              <div className="rounded-3xl border border-sand-100 bg-white p-6">
                <p className="text-sm font-semibold text-slate-900">WhatsApp</p>
                <a
                  className="mt-2 inline-flex text-sm text-brand-700"
                  href={`https://wa.me/${clinicInfo.whatsapp.replace(/[^0-9]/g, "")}`}
                  target="_blank"
                  rel="noreferrer"
                >
                  Message us on WhatsApp
                </a>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="rounded-[32px] overflow-hidden border border-sand-100 bg-white shadow-soft">
              <iframe
                title="Clinic location map"
                className="h-[360px] w-full"
                loading="lazy"
                src="https://www.google.com/maps?q=CMH%20Lahore%20Pakistan&output=embed"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
            <div className="rounded-[32px] bg-brand-700 p-8 text-white">
              <p className="text-sm uppercase tracking-wide text-brand-100">Clinic hours</p>
              <div className="mt-4 space-y-2 text-sm text-brand-50">
                {clinicInfo.hours.map((item) => (
                  <p key={item}>{item}</p>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
