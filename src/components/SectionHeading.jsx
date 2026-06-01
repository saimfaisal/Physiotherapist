export default function SectionHeading({ title, subtitle, align = "left" }) {
  const isCenter = align === "center";
  const alignment = isCenter ? "text-center items-center" : "text-left";
  return (
    <div className={`flex flex-col gap-3 ${alignment}`}>
      <span className="badge">Physiotherapy Care</span>
      <h2 className="text-3xl font-semibold text-slate-900 md:text-4xl">{title}</h2>
      {subtitle ? (
        <p className={`max-w-2xl text-base text-slate-600 ${isCenter ? "mx-auto" : ""}`}>
          {subtitle}
        </p>
      ) : null}
    </div>
  );
}
