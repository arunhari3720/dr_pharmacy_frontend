import { useMemo, useState } from "react";
import ProductCard from "../components/ProductCard";
import SectionTitle from "../components/SectionTitle";
import { products } from "../data/products";

export default function Products({ navigate }) {
  const [filter, setFilter] = useState("All");
  const categories = ["All", ...new Set(products.map(p => p.category))];
  const shown = useMemo(() => filter === "All" ? products : products.filter(p => p.category === filter), [filter]);
  return <main className="site-container min-h-[70vh] py-14 sm:py-20">
    <SectionTitle eyebrow="Product range" title="Explore healthcare essentials" description="These are sample product categories to help you get started. For a medicine or product not listed here, send us a request."/>
    <div className="my-8 flex flex-wrap gap-2">{categories.map(c => <button key={c} onClick={() => setFilter(c)} className={`rounded-full px-4 py-2.5 text-sm font-bold ${filter === c ? "bg-emerald-700 text-white" : "border border-slate-200 bg-white text-slate-700 hover:border-emerald-300"}`}>{c}</button>)}</div>
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">{shown.map(p => <ProductCard key={p.id} product={p} onRequest={() => navigate("contact")}/>)}</div>
    <div className="mt-12 rounded-3xl bg-emerald-50 p-7 text-center sm:p-10"><h2 className="text-2xl font-extrabold">Looking for a specific medicine?</h2><p className="mx-auto mt-3 max-w-xl text-slate-600">Send us the name and required details. We’ll contact you within 24 hours.</p><button onClick={() => navigate("contact")} className="mt-6 rounded-full bg-emerald-700 px-7 py-3.5 font-bold text-white">Request a Product</button></div>
  </main>;
}
