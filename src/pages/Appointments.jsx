import { useMemo, useState } from "react";
import SectionHeading from "../components/SectionHeading";
import { clinicInfo, services } from "../data/clinic";

const initialValues = {
  name: "",
  phone: "",
  email: "",
  date: "",
  time: "",
  treatment: "",
  message: "",
};

export default function Appointments() {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const minDate = useMemo(() => {
    const today = new Date();
    return today.toISOString().split("T")[0];
  }, []);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setValues((prev) => ({ ...prev, [name]: value }));
  };

  const validate = () => {
    const nextErrors = {};

    if (!values.name.trim()) {
      nextErrors.name = "Please enter your full name.";
    }

    if (!values.phone.trim()) {
      nextErrors.phone = "Please provide a phone number.";
    }

    if (!values.email.trim()) {
      nextErrors.email = "Please provide an email address.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) {
      nextErrors.email = "Please enter a valid email address.";
    }

    if (!values.date) {
      nextErrors.date = "Select a preferred appointment date.";
    } else {
      const selected = new Date(`${values.date}T00:00:00`);
      const today = new Date();
      const todayMidnight = new Date(today.toDateString());
      if (selected < todayMidnight) {
        nextErrors.date = "Appointment date cannot be in the past.";
      }
    }

    if (!values.time) {
      nextErrors.time = "Select a preferred appointment time.";
    }

    if (!values.treatment) {
      nextErrors.treatment = "Please choose a treatment focus.";
    }

    if (values.message && values.message.length < 10) {
      nextErrors.message = "Please add a few more details about your needs.";
    }

    return nextErrors;
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length === 0) {
      setSubmitted(true);
      setValues(initialValues);
    } else {
      setSubmitted(false);
    }
  };

  return (
    <div>
      <section className="section">
        <div className="container grid gap-12 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="space-y-6">
            <SectionHeading
              title="Book an appointment"
              subtitle="Tell us about your needs and we will confirm your appointment within one business day."
            />
            <form className="space-y-4" onSubmit={handleSubmit} noValidate>
              <div>
                <label className="text-sm font-semibold text-slate-700" htmlFor="name">
                  Full name
                </label>
                <input
                  className={`input mt-2 ${errors.name ? "input-error" : ""}`}
                  id="name"
                  name="name"
                  type="text"
                  value={values.name}
                  onChange={handleChange}
                  aria-invalid={Boolean(errors.name)}
                />
                {errors.name ? <p className="mt-1 text-xs text-rose-500">{errors.name}</p> : null}
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                <div>
                  <label className="text-sm font-semibold text-slate-700" htmlFor="phone">
                    Phone number
                  </label>
                  <input
                    className={`input mt-2 ${errors.phone ? "input-error" : ""}`}
                    id="phone"
                    name="phone"
                    type="tel"
                    value={values.phone}
                    onChange={handleChange}
                    aria-invalid={Boolean(errors.phone)}
                  />
                  {errors.phone ? <p className="mt-1 text-xs text-rose-500">{errors.phone}</p> : null}
                </div>
                <div>
                  <label className="text-sm font-semibold text-slate-700" htmlFor="email">
                    Email address
                  </label>
                  <input
                    className={`input mt-2 ${errors.email ? "input-error" : ""}`}
                    id="email"
                    name="email"
                    type="email"
                    value={values.email}
                    onChange={handleChange}
                    aria-invalid={Boolean(errors.email)}
                  />
                  {errors.email ? <p className="mt-1 text-xs text-rose-500">{errors.email}</p> : null}
                </div>
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                <div>
                  <label className="text-sm font-semibold text-slate-700" htmlFor="date">
                    Preferred date
                  </label>
                  <input
                    className={`input mt-2 ${errors.date ? "input-error" : ""}`}
                    id="date"
                    name="date"
                    type="date"
                    min={minDate}
                    value={values.date}
                    onChange={handleChange}
                    aria-invalid={Boolean(errors.date)}
                  />
                  {errors.date ? <p className="mt-1 text-xs text-rose-500">{errors.date}</p> : null}
                </div>
                <div>
                  <label className="text-sm font-semibold text-slate-700" htmlFor="time">
                    Preferred time
                  </label>
                  <input
                    className={`input mt-2 ${errors.time ? "input-error" : ""}`}
                    id="time"
                    name="time"
                    type="time"
                    value={values.time}
                    onChange={handleChange}
                    aria-invalid={Boolean(errors.time)}
                  />
                  {errors.time ? <p className="mt-1 text-xs text-rose-500">{errors.time}</p> : null}
                </div>
              </div>

              <div>
                <label className="text-sm font-semibold text-slate-700" htmlFor="treatment">
                  Treatment focus
                </label>
                <select
                  className={`input mt-2 ${errors.treatment ? "input-error" : ""}`}
                  id="treatment"
                  name="treatment"
                  value={values.treatment}
                  onChange={handleChange}
                  aria-invalid={Boolean(errors.treatment)}
                >
                  <option value="">Select a treatment</option>
                  {services.map((service) => (
                    <option key={service.title} value={service.title}>
                      {service.title}
                    </option>
                  ))}
                </select>
                {errors.treatment ? <p className="mt-1 text-xs text-rose-500">{errors.treatment}</p> : null}
              </div>

              <div>
                <label className="text-sm font-semibold text-slate-700" htmlFor="message">
                  Additional details (optional)
                </label>
                <textarea
                  className={`input mt-2 min-h-[120px] ${errors.message ? "input-error" : ""}`}
                  id="message"
                  name="message"
                  value={values.message}
                  onChange={handleChange}
                  aria-invalid={Boolean(errors.message)}
                />
                {errors.message ? <p className="mt-1 text-xs text-rose-500">{errors.message}</p> : null}
              </div>

              <button type="submit" className="btn-primary">
                Submit request
              </button>
              {submitted ? (
                <p className="rounded-2xl bg-brand-50 p-4 text-sm text-brand-700">
                  Thank you! Your request has been received. Our team will contact you shortly to confirm the appointment.
                </p>
              ) : null}
            </form>
          </div>

          <aside className="space-y-6">
            <div className="rounded-[32px] bg-white p-8 shadow-soft">
              <h3 className="text-lg font-semibold text-slate-900">Clinic contact</h3>
              <div className="mt-4 space-y-3 text-sm text-slate-600">
                <p>{clinicInfo.address}</p>
                <p>{clinicInfo.phone}</p>
                <p>{clinicInfo.email}</p>
              </div>
              <div className="mt-6 space-y-2 text-sm text-slate-600">
                {clinicInfo.hours.map((item) => (
                  <p key={item}>{item}</p>
                ))}
              </div>
            </div>

            <div className="rounded-[32px] border border-sand-100 bg-white p-8">
              <h3 className="text-lg font-semibold text-slate-900">Before your visit</h3>
              <ul className="mt-4 space-y-3 text-sm text-slate-600">
                <li>Arrive 10 minutes early for paperwork.</li>
                <li>Wear comfortable clothing for movement.</li>
                <li>Bring imaging reports or physician notes.</li>
              </ul>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}
