import { useState } from "react";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Products from "./pages/Products";
import Contact from "./pages/Contact";
import "./styles/index.css";

export default function App() {
  const [page, setPage] = useState("home");
  const navigate = (next) => {
    setPage(next);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-white text-slate-900">
      <Header page={page} navigate={navigate} />
      {page === "home" && <Home navigate={navigate} />}
      {page === "products" && <Products navigate={navigate} />}
      {page === "contact" && <Contact />}
      <Footer navigate={navigate} />
    </div>
  );
}
