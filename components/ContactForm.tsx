"use client";

import { useState, FormEvent } from "react";

export default function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [service, setService] = useState("Custom Trading Bot");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-6 text-center space-y-2">
        <div className="w-10 h-10 rounded-full bg-emerald-600 text-white flex items-center justify-center mx-auto font-bold">
          ✓
        </div>
        <h3 className="font-display font-bold text-[#0B1426] text-lg">
          Inquiry Prepared
        </h3>
        <p className="text-sm text-slate-600 max-w-md mx-auto">
          Thank you, {name}. You can also reach us directly at{" "}
          <a
            href="mailto:hello@velvetquant.com"
            className="font-semibold text-emerald-700 underline"
          >
            hello@velvetquant.com
          </a>{" "}
          with your strategy specification.
        </p>
        <button
          type="button"
          onClick={() => {
            setSubmitted(false);
            setMessage("");
          }}
          className="mt-2 px-4 py-2 rounded-lg text-xs font-semibold bg-[#0B1426] text-white"
        >
          Send Another Message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label
            htmlFor="contact-name"
            className="block text-sm font-semibold text-[#0B1426] mb-1"
          >
            Name
          </label>
          <input
            id="contact-name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your name"
            className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 bg-slate-50/70 text-sm text-[#0B1426] focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:bg-white"
          />
        </div>
        <div>
          <label
            htmlFor="contact-email"
            className="block text-sm font-semibold text-[#0B1426] mb-1"
          >
            Email
          </label>
          <input
            id="contact-email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 bg-slate-50/70 text-sm text-[#0B1426] focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:bg-white"
          />
        </div>
      </div>

      <div>
        <label
          htmlFor="contact-service"
          className="block text-sm font-semibold text-[#0B1426] mb-1"
        >
          What are you looking for?
        </label>
        <select
          id="contact-service"
          value={service}
          onChange={(e) => setService(e.target.value)}
          className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 bg-slate-50/70 text-sm text-[#0B1426] focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:bg-white"
        >
          <option value="Custom Trading Bot">Custom Trading Bot (Forex / Binary)</option>
          <option value="Algorithmic Strategy">Algorithmic Strategy & Backtesting</option>
          <option value="Manual Trading Consulting">Manual Trading & Risk Consulting</option>
          <option value="Tool Request">New Calculator / Tool Request</option>
        </select>
      </div>

      <div>
        <label
          htmlFor="contact-message"
          className="block text-sm font-semibold text-[#0B1426] mb-1"
        >
          Project Details
        </label>
        <textarea
          id="contact-message"
          rows={4}
          required
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Tell us about your market (Forex, Binary, Prop Firm), platform (MT4/MT5/API), and goals..."
          className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 bg-slate-50/70 text-sm text-[#0B1426] focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:bg-white"
        />
      </div>

      <button
        type="submit"
        className="w-full sm:w-auto px-6 py-2.5 rounded-xl text-sm font-semibold bg-emerald-600 hover:bg-emerald-700 text-white transition-colors shadow-sm"
      >
        Send Inquiry
      </button>
    </form>
  );
}
