export default function Footer({ navigate }) {
  return (
    <footer className="bg-emerald-950 text-white">
      <div className="site-container grid gap-10 py-12 sm:grid-cols-2 lg:grid-cols-4">
        <div className="sm:col-span-2">
          <div className="flex items-center gap-3">
            <img src="https://res.cloudinary.com/gtqzljit/image/upload/v1796375812/Heart_and_Hands_Medical_Care_Logo.png" alt="" className="h-12 w-12 rounded-xl bg-white object-contain p-1" />
            <span className="text-2xl font-extrabold">Dr Pharmacy</span>
          </div>
          <p className="mt-4 max-w-md text-sm leading-7 text-emerald-100/75">Your healthcare needs, made simpler. Tell us which medicine or healthcare product you need and our team will get back to you.</p>
        </div>
        <div>
          <h3 className="font-bold">Quick Links</h3>
          <div className="mt-4 grid gap-3 text-sm text-emerald-100/75">
            <button className="text-left hover:text-white" onClick={() => navigate("home")}>Home</button>
            <button className="text-left hover:text-white" onClick={() => navigate("products")}>Products</button>
            <button className="text-left hover:text-white" onClick={() => navigate("contact")}>Request Medicine</button>
          </div>
        </div>
        <div>
          <h3 className="font-bold">Contact</h3>
          <p className="mt-4 text-sm leading-7 text-emerald-100/75">Have a medicine requirement?<br/>Send us your request and we’ll assist you.</p>
          <button onClick={() => navigate("contact")} className="mt-4 rounded-full bg-white px-5 py-2.5 text-sm font-bold text-emerald-900">Contact Us</button>
        </div>
      </div>
      <div className="border-t border-white/10 py-5 text-center text-xs text-emerald-100/60">© {new Date().getFullYear()} Dr Pharmacy. All rights reserved.</div>
    </footer>
  );
}
