export default function ProductCard({ product, onRequest }) {
  return (
    <article className="group overflow-hidden rounded-3xl border border-slate-200 bg-white p-4 transition duration-300 hover:-translate-y-1 hover:border-emerald-200 hover:shadow-xl hover:shadow-emerald-950/5">
      <div className={`flex aspect-[4/3] items-center justify-center rounded-2xl ${product.tint}`}>
        <span className="text-6xl" role="img" aria-label={product.name}>{product.emoji}</span>
      </div>
      <div className="pt-4">
        <p className="text-xs font-bold uppercase tracking-wider text-emerald-700">{product.category}</p>
        <h3 className="mt-1 font-bold text-slate-900">{product.name}</h3>
        <p className="mt-2 min-h-10 text-sm leading-5 text-slate-500">{product.description}</p>
        <button onClick={() => onRequest(product.name)} className="mt-4 w-full rounded-full border border-emerald-700 px-4 py-2.5 text-sm font-bold text-emerald-800 transition hover:bg-emerald-700 hover:text-white">Enquire Now</button>
      </div>
    </article>
  );
}
