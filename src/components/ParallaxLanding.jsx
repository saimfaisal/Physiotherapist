import { Parallax } from "react-scroll-parallax";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import heroTherapy from "../assets/hero-therapy.jpg";
import heroTreatment from "../assets/hero-treatment.jpg";
import parallaxCare from "../assets/parallax-care.jpg";

export default function ParallaxLanding() {
  return (
    <section className="relative min-h-screen overflow-hidden bg-slate-950/95">
      {/* Background layer: slow-moving, soft focus */}
      <Parallax speed={-8} className="absolute inset-0 pointer-events-none">
        <img
          src={heroTherapy}
          alt="Physiotherapist assisting a patient"
          className="h-[120%] w-full object-cover object-center opacity-60"
          loading="lazy"
        />
      </Parallax>

      {/* Mid layer: featured image from user */}
      <Parallax speed={-2} className="absolute inset-0 pointer-events-none">
        <img
          src={parallaxCare}
          alt="Physiotherapist supporting spinal alignment"
          className="h-[115%] w-full object-cover object-center opacity-85"
          loading="lazy"
        />
      </Parallax>

      {/* Light overlay to keep text legible */}
      <div className="absolute inset-0 pointer-events-none bg-gradient-to-r from-slate-900/70 via-slate-900/40 to-transparent" />

      {/* Accent layer for depth */}
      <Parallax speed={3} className="absolute inset-0 pointer-events-none">
        <img
          src={heroTreatment}
          alt="Therapy session close-up"
          className="h-[110%] w-full object-cover object-right opacity-35"
          loading="lazy"
        />
      </Parallax>

      {/* Foreground content: faster parallax + motion on scroll */}
      <div className="relative z-10">
        <div className="container flex min-h-screen items-center py-24">
          <Parallax speed={12}>
            <motion.div
              initial={{ opacity: 0, y: 24, scale: 0.98 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.7, ease: "easeOut" }}
              viewport={{ once: true, amount: 0.6 }}
              className="max-w-xl rounded-[32px] border border-white/20 bg-white/10 p-8 text-white backdrop-blur"
            >
              <p className="text-xs uppercase tracking-[0.2em] text-brand-100">Precision physiotherapy</p>
              <h2 className="mt-4 text-4xl font-semibold leading-tight">
                Restore mobility with calm, focused care
              </h2>
              <p className="mt-4 text-sm text-slate-100">
                Our clinic blends manual therapy with movement coaching to relieve pain, improve posture, and
                strengthen everyday confidence.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link to="/appointments" className="btn-primary bg-white text-brand-700 hover:bg-sand-100">
                  Book your session
                </Link>
                <Link to="/services" className="btn-outline border-white/50 text-white hover:border-white">
                  Explore services
                </Link>
              </div>
            </motion.div>
          </Parallax>
        </div>
      </div>
    </section>
  );
}
