import { motion, useReducedMotion } from "framer-motion";
import { Link } from "react-router-dom";
import heroTreatment from "../assets/hero-treatment.jpg";
import heroTherapy from "../assets/hero-therapy.jpg";

const highlights = [
  {
    title: "Mobility Training",
    description: "Restore joint range with guided, low-impact movement patterns.",
  },
  {
    title: "Strength & Stability",
    description: "Build resilient support through controlled loading and balance work.",
  },
  {
    title: "Functional Movement",
    description: "Transfer progress into daily activity with task-specific drills.",
  },
];

export default function FitnessIntegrationSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-sky-50 via-white to-emerald-50" />
      <div className="absolute -left-20 top-10 h-64 w-64 rounded-full bg-sky-100 blur-3xl" />
      <div className="absolute bottom-0 right-10 h-72 w-72 rounded-full bg-emerald-100 blur-3xl" />

      <div className="container relative grid gap-12 py-20 lg:grid-cols-[1fr_1fr] lg:items-center">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          viewport={{ once: true, amount: 0.5 }}
          className="space-y-6"
        >
          <p className="badge">Fitness-inspired recovery</p>
          <h2 className="text-3xl font-semibold text-slate-900 md:text-4xl">
            Recovery Through Guided Movement
          </h2>
          <p className="text-sm text-slate-600">
            At MoveWell Physiotherapy, we blend clinical precision with fitness-based training. Each session
            feels like a guided studio experience—calm, motivating, and built to help you move with confidence.
          </p>

          <div className="grid gap-4 md:grid-cols-3">
            {highlights.map((item) => (
              <div key={item.title} className="rounded-2xl border border-white/60 bg-white/70 p-4 shadow-soft">
                <div className="motion-breath flex h-9 w-9 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
                  <span className="text-xs font-semibold">+</span>
                </div>
                <p className="mt-3 text-sm font-semibold text-slate-900">{item.title}</p>
                <p className="mt-2 text-xs text-slate-600">{item.description}</p>
              </div>
            ))}
          </div>

          <Link to="/appointments" className="btn-primary">
            Start Your Recovery
          </Link>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut", delay: 0.1 }}
          viewport={{ once: true, amount: 0.5 }}
          className="relative"
        >
          <motion.div
            animate={
              prefersReducedMotion
                ? undefined
                : {
                    y: [0, -6, 0],
                  }
            }
            transition={{ duration: 6, ease: "easeInOut", repeat: Infinity }}
            className="glass-card relative overflow-hidden"
          >
            <img
              src={heroTreatment}
              alt="Mobility training session"
              className="h-[320px] w-full rounded-[24px] object-cover"
              loading="lazy"
            />
          </motion.div>
          <motion.div
            animate={
              prefersReducedMotion
                ? undefined
                : {
                    y: [0, 6, 0],
                  }
            }
            transition={{ duration: 7, ease: "easeInOut", repeat: Infinity }}
            className="absolute -bottom-10 -left-6 hidden w-[220px] rounded-[24px] border border-white/70 bg-white/80 p-3 shadow-soft md:block"
          >
            <img
              src={heroTherapy}
              alt="Strength and stability session"
              className="h-36 w-full rounded-[18px] object-cover"
              loading="lazy"
            />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
