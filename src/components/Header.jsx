import { useState } from "react";

const links = [
  ["Home", "home"],
  ["Products", "products"],
  ["How to Order", "contact"],
  ["Contact", "contact"],
];

export default function Header({ page, navigate }) {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 border-b border-emerald-100 bg-white/95 backdrop-blur">
      <div className="site-container flex h-[76px] items-center justify-between">
        <button onClick={() => navigate("home")} className="flex items-center gap-3 text-left">
          <img src="https://res.cloudinary.com/gtqzljit/image/upload/v1796375812/Heart_and_Hands_Medical_Care_Logo.png" alt="Dr Pharmacy logo" className="h-12 w-12 object-contain" />
          <span className="text-xl font-extrabold tracking-tight text-emerald-950 sm:text-2xl">Dr Pharmacy</span>
        </button>
        <nav className="hidden items-center gap-8 md:flex">
          {links.map(([label, key]) => (
            <button key={label} onClick={() => navigate(key)} className={`text-sm font-semibold transition hover:text-emerald-700 ${page === key ? "text-emerald-700" : "text-slate-700"}`}>{label}</button>
          ))}
        </nav>
        <button onClick={() => navigate("contact")} className="hidden rounded-full bg-emerald-700 px-6 py-3 text-sm font-bold text-white shadow-lg shadow-emerald-900/10 transition hover:bg-emerald-800 sm:inline-flex">Request Medicine</button>
        <button aria-label="Toggle menu" onClick={() => setOpen(!open)} className="rounded-xl border border-emerald-100 p-2 text-emerald-900 md:hidden">
          <span className="block h-0.5 w-5 bg-current"></span><span className="mt-1.5 block h-0.5 w-5 bg-current"></span><span className="mt-1.5 block h-0.5 w-5 bg-current"></span>
        </button>
      </div>
      {open && <nav className="border-t border-emerald-100 bg-white px-5 py-4 md:hidden">
        {links.map(([label, key]) => <button key={label} onClick={() => { navigate(key); setOpen(false); }} className="block w-full py-3 text-left font-semibold text-slate-700">{label}</button>)}
        <button onClick={() => { navigate("contact"); setOpen(false); }} className="mt-2 w-full rounded-full bg-emerald-700 px-5 py-3 font-bold text-white">Request Medicine</button>
      </nav>}
    </header>
  );
}
