import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Link } from "react-router-dom";
import SectionHeading from "./SectionHeading";
import bodyMapImage from "../assets/body-map.png";

const areas = [
  {
    id: "neck",
    label: "Neck Pain",
    description: "Ease stiffness and restore comfortable head and shoulder movement.",
    treatments: ["Manual therapy", "Postural retraining", "Mobility exercises"],
    x: 0.5,
    y: 0.22,
  },
  {
    id: "shoulder",
    label: "Shoulder Pain",
    description: "Rebuild shoulder stability and reduce irritation with guided care.",
    treatments: ["Rotator cuff rehab", "Joint mobilization", "Strength training"],
    x: 0.40,
    y: 0.25,
  },
  {
    id: "back",
    label: "Back Pain",
    description: "Relieve spine tension and improve strength for daily activity.",
    treatments: ["Spine stabilization", "Core activation", "Movement coaching"],
    x: 0.5,
    y: 0.38,
  },
  {
    id: "knee",
    label: "Knee Pain",
    description: "Support joint recovery and restore confident movement.",
    treatments: ["Gait retraining", "Quad + glute strengthening", "Mobility drills"],
    x: 0.53,
    y: 0.74,
  },
];

export default function BodyMapSection() {
  const [hoveredId, setHoveredId] = useState(null);
  const [activeId, setActiveId] = useState(areas[2].id);

  const activeArea = useMemo(
    () => areas.find((area) => area.id === activeId) || areas[0],
    [activeId]
  );

  return (
    <section className="section section-muted">
      <div className="container space-y-10">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          viewport={{ once: true, amount: 0.6 }}
        >
          <SectionHeading
            title="Find your pain area"
            subtitle="Select the area that feels uncomfortable to see recommended physiotherapy treatments."
          />
        </motion.div>

        <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="rounded-[32px] border border-sand-100 bg-white/90 p-6 shadow-soft">
            <div className="relative mx-auto w-full max-w-[480px] lg:max-w-[520px]">
              <div className="body-map-frame">
                <div className="body-map-backdrop" aria-hidden="true" />
                <img
                  src={bodyMapImage}
                  alt="Human body illustration"
                  className="body-map-image"
                  loading="lazy"
                />

                {/* Hotspot buttons sit above the SVG for accessible interaction */}
                {areas.map((area) => (
                  <button
                    key={area.id}
                    type="button"
                    className={`body-hotspot ${activeId === area.id ? "body-hotspot-active" : ""}`}
                    style={{ left: `${area.x * 100}%`, top: `${area.y * 100}%` }}
                    onMouseEnter={() => setHoveredId(area.id)}
                    onMouseLeave={() => setHoveredId(null)}
                    onFocus={() => setHoveredId(area.id)}
                    onBlur={() => setHoveredId(null)}
                    onClick={() => setActiveId(area.id)}
                    aria-label={area.label}
                    aria-pressed={activeId === area.id}
                  />
                ))}

                {/* Hover tooltip follows the active hotspot */}
                {areas.map((area) => (
                  <AnimatePresence key={`${area.id}-tooltip`}>
                    {hoveredId === area.id ? (
                      <motion.div
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 8 }}
                        className="body-tooltip"
                        style={{ left: `${area.x * 100}%`, top: `${area.y * 100}%` }}
                      >
                        {area.label}
                      </motion.div>
                    ) : null}
                  </AnimatePresence>
                ))}
              </div>
            </div>
          </div>

          <div className="relative">
            <AnimatePresence mode="wait">
              {/* Info panel animates in with a gentle slide + fade */}
              <motion.div
                key={activeArea.id}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 24 }}
                transition={{ duration: 0.4, ease: "easeOut" }}
                className="body-panel rounded-[32px] border border-sand-100 bg-white p-8 shadow-soft"
              >
                <p className="text-xs uppercase tracking-[0.2em] text-brand-500">Pain focus</p>
                <h3 className="mt-3 text-2xl font-semibold text-slate-900">{activeArea.label}</h3>
                <p className="mt-3 text-sm text-slate-600">{activeArea.description}</p>
                <div className="mt-6">
                  <p className="text-sm font-semibold text-slate-900">Suggested treatments</p>
                  <ul className="mt-3 space-y-2 text-sm text-slate-600">
                    {activeArea.treatments.map((treatment) => (
                      <li key={treatment} className="flex items-start gap-2">
                        <span className="mt-1 h-2 w-2 rounded-full bg-brand-500" />
                        {treatment}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="mt-8 flex flex-wrap gap-3">
                  <Link to="/appointments" className="btn-primary">
                    Start Your Recovery
                  </Link>
                  <Link to="/services" className="btn-outline">
                    View Treatments
                  </Link>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
