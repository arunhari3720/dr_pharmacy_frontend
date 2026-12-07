import { useState } from "react";
import SectionTitle from "../components/SectionTitle";

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    item: "",
    details: "",
  });
  const WHATSAPP_NUMBER = "919585751171";
  const [sent, setSent] = useState(false);
  const update = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const submit = (e) => {
    e.preventDefault();
    const message = `Hello Dr Pharmacy,%0AName: ${encodeURIComponent(form.name)}%0APhone: ${encodeURIComponent(form.phone)}%0AMedicine/Product: ${encodeURIComponent(form.item)}%0ADetails: ${encodeURIComponent(form.details)}`;
    // window.open(
    //   `https://wa.me/?text=${message}`,
    //   "_blank",
    //   "noopener,noreferrer",
    // );
    window.open(
  `https://wa.me/${WHATSAPP_NUMBER}?text=${message}`,
  "_blank",
  "noopener,noreferrer"
);
    setSent(true);
  };
  return (
    <main className="site-container min-h-[70vh] py-14 sm:py-20">
      <div className="grid gap-12 lg:grid-cols-[.85fr_1.15fr]">
        <div>
          <SectionTitle
            eyebrow="Medicine request"
            title="Tell us what you need."
            description="Can’t find a medicine or healthcare product? Share the details below. Our team will contact you within 24 hours to confirm availability and the next steps."
          />
          <div className="mt-8 space-y-4">
            <div className="rounded-2xl border border-emerald-100 bg-emerald-50 p-5">
              <p className="font-bold text-emerald-950">
                01 · Share your requirement
              </p>
              <p className="mt-1 text-sm text-slate-600">
                Enter the medicine or product name and any useful details.
              </p>
            </div>
            <div className="rounded-2xl border border-emerald-100 bg-emerald-50 p-5">
              <p className="font-bold text-emerald-950">
                02 · We’ll contact you
              </p>
              <p className="mt-1 text-sm text-slate-600">
                Our team will get in touch within 24 hours.
              </p>
            </div>
            <div className="rounded-2xl border border-emerald-100 bg-emerald-50 p-5">
              <p className="font-bold text-emerald-950">
                03 · Confirm availability
              </p>
              <p className="mt-1 text-sm text-slate-600">
                We’ll share availability and explain the next steps.
              </p>
            </div>
          </div>
        </div>
        <form
          onSubmit={submit}
          className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-xl shadow-slate-900/5 sm:p-9"
        >
          <h2 className="text-2xl font-extrabold">Request a medicine</h2>
          <p className="mt-2 text-sm text-slate-500">
            Fill in the details. This demo opens WhatsApp with your request
            message.
          </p>
          <div className="mt-7 grid gap-5 sm:grid-cols-2">
            <label className="text-sm font-bold text-slate-700">
              Your name
              <input
                required
                name="name"
                value={form.name}
                onChange={update}
                placeholder="Enter your name"
                className="form-input"
              />
            </label>
            <label className="text-sm font-bold text-slate-700">
              Phone number
              <input
                required
                name="phone"
                type="tel"
                value={form.phone}
                onChange={update}
                placeholder="Enter phone number"
                className="form-input"
              />
            </label>
            <label className="text-sm font-bold text-slate-700 sm:col-span-2">
              Medicine / product name
              <input
                required
                name="item"
                value={form.item}
                onChange={update}
                placeholder="Enter the medicine or product name"
                className="form-input"
              />
            </label>
            <label className="text-sm font-bold text-slate-700 sm:col-span-2">
              Additional details
              <textarea
                name="details"
                value={form.details}
                onChange={update}
                rows="4"
                placeholder="Strength, quantity or any other details (optional)"
                className="form-input resize-y"
              />
            </label>
          </div>
          <button
            type="submit"
            className="mt-6 w-full rounded-full bg-emerald-700 px-6 py-4 font-bold text-white transition hover:bg-emerald-800"
          >
            Send Request via WhatsApp →
          </button>
          {sent && (
            <p className="mt-3 text-center text-sm font-semibold text-emerald-700">
              WhatsApp request opened. Please send the message to complete your
              enquiry.
            </p>
          )}
          <p className="mt-4 text-center text-xs leading-5 text-slate-400">
            Medicine availability is subject to verification and applicable
            prescription requirements. This website does not provide medical
            advice.
          </p>
        </form>
      </div>
    </main>
  );
}
