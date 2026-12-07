import SectionTitle from "../components/SectionTitle";
import ProductCard from "../components/ProductCard";
import { products } from "../data/products";

const categories = [
  ["💊", "Medicines"], ["🩹", "First Aid"], ["🍃", "Vitamins"], ["🧴", "Personal Care"], ["🩺", "Health Devices"], ["🍼", "Baby Care"],
];

export default function Home({ navigate }) {
  const requestProduct = (name) => { navigate("contact"); };
  return (
    <main>
      <section className="hero-bg overflow-hidden">
        <div className="site-container grid min-h-[590px] items-center gap-12 py-16 lg:grid-cols-[1.05fr_.95fr] lg:py-20">
          <div className="relative z-10">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-white/80 px-4 py-2 text-xs font-bold uppercase tracking-wider text-emerald-800"><span className="h-2 w-2 rounded-full bg-emerald-500"></span> Care you can count on</div>
            <h1 className="max-w-2xl text-4xl font-black leading-[1.12] tracking-tight text-slate-950 sm:text-5xl lg:text-6xl">Your health deserves <span className="text-emerald-700">trusted care.</span></h1>
            <p className="mt-6 max-w-xl text-base leading-8 text-slate-600 sm:text-lg">Looking for a medicine or healthcare essential? Share your requirement with Dr Pharmacy. We’ll contact you and work to have it ready within 24 hours.</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <button onClick={() => navigate("contact")} className="rounded-full bg-emerald-700 px-7 py-4 font-bold text-white shadow-xl shadow-emerald-900/15 transition hover:-translate-y-0.5 hover:bg-emerald-800">Request a Medicine <span className="ml-2">→</span></button>
              <button onClick={() => navigate("products")} className="rounded-full border border-emerald-200 bg-white px-7 py-4 font-bold text-emerald-900 transition hover:bg-emerald-50">Explore Products</button>
            </div>
            <div className="mt-10 flex flex-wrap gap-x-7 gap-y-3 text-sm font-semibold text-slate-600">
              <span>✓ Easy medicine requests</span><span>✓ Helpful support</span><span>✓ 24-hour response goal</span>
            </div>
          </div>
          <div className="relative mx-auto flex w-full max-w-xl items-center justify-center">
            <div className="absolute h-[330px] w-[330px] rounded-full bg-emerald-200/50 blur-3xl sm:h-[430px] sm:w-[430px]"></div>
            <div className="relative w-full rounded-[2.5rem] border border-white bg-white/75 p-5 shadow-2xl shadow-emerald-950/10 backdrop-blur sm:p-8">
              <div className="flex items-center justify-between"><span className="rounded-full bg-emerald-100 px-4 py-2 text-xs font-bold text-emerald-800">YOUR HEALTH PARTNER</span><span className="text-2xl">✚</span></div>
              <div className="grid grid-cols-2 gap-4 py-8">
                <div className="flex aspect-square flex-col items-center justify-center rounded-3xl bg-emerald-50"><span className="text-6xl">💊</span><span className="mt-3 text-sm font-bold text-emerald-950">Medicines</span></div>
                <div className="flex aspect-square flex-col items-center justify-center rounded-3xl bg-sky-50"><span className="text-6xl">🩺</span><span className="mt-3 text-sm font-bold text-slate-900">Health Devices</span></div>
                <div className="flex aspect-square flex-col items-center justify-center rounded-3xl bg-amber-50"><span className="text-6xl">🌿</span><span className="mt-3 text-sm font-bold text-slate-900">Wellness</span></div>
                <div className="flex aspect-square flex-col items-center justify-center rounded-3xl bg-rose-50"><span className="text-6xl">🧴</span><span className="mt-3 text-sm font-bold text-slate-900">Personal Care</span></div>
              </div>
              <div className="rounded-2xl bg-emerald-800 p-5 text-white"><p className="text-xs font-bold uppercase tracking-widest text-emerald-200">Need something specific?</p><p className="mt-1 text-xl font-extrabold">Tell us what you need.</p><p className="mt-2 text-sm text-emerald-100">We’ll get in touch within 24 hours.</p></div>
            </div>
          </div>
        </div>
      </section>

      <section className="site-container py-16 sm:py-20">
        <SectionTitle eyebrow="Browse by need" title="Healthcare essentials, all in one place" description="Explore popular categories or send us a request for a specific product." center />
        <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {categories.map(([emoji, label]) => <button key={label} onClick={() => navigate("products")} className="rounded-2xl border border-slate-200 bg-white px-3 py-6 text-center transition hover:-translate-y-1 hover:border-emerald-300 hover:shadow-lg"><span className="text-3xl">{emoji}</span><span className="mt-3 block text-sm font-bold text-slate-800">{label}</span></button>)}
        </div>
      </section>

      <section className="bg-emerald-50/70 py-16 sm:py-20">
        <div className="site-container">
          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end"><SectionTitle eyebrow="Popular picks" title="Frequently requested products" description="A small preview of the healthcare products customers commonly look for."/><button onClick={() => navigate("products")} className="self-start font-bold text-emerald-800 hover:text-emerald-950">View all products →</button></div>
          <div className="mt-9 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">{products.slice(0,4).map(p => <ProductCard key={p.id} product={p} onRequest={requestProduct}/>)}</div>
        </div>
      </section>

      <section className="site-container py-16 sm:py-20">
        <div className="rounded-[2rem] bg-emerald-950 px-6 py-10 text-white sm:px-12 sm:py-14">
          <div className="grid items-center gap-8 lg:grid-cols-[1fr_auto]">
            <div><p className="text-xs font-extrabold uppercase tracking-[.2em] text-emerald-300">Simple process</p><h2 className="mt-3 text-3xl font-extrabold sm:text-4xl">Can’t find your medicine?</h2><p className="mt-4 max-w-2xl leading-7 text-emerald-100/75">No problem. Send us the medicine or product name. Our team will contact you within 24 hours with availability and next steps.</p></div>
            <button onClick={() => navigate("contact")} className="rounded-full bg-white px-7 py-4 font-bold text-emerald-950 transition hover:bg-emerald-100">Send Your Request →</button>
          </div>
        </div>
      </section>
    </main>
  );
}
