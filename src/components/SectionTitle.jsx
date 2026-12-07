export default function SectionTitle({ eyebrow, title, description, center = false }) {
  return <div className={center ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
    {eyebrow && <p className="mb-3 text-xs font-extrabold uppercase tracking-[0.2em] text-emerald-700">{eyebrow}</p>}
    <h2 className="text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">{title}</h2>
    {description && <p className="mt-4 leading-7 text-slate-600">{description}</p>}
  </div>;
}
