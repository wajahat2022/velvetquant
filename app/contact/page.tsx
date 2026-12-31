import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "Contact VelvetQuant",
  description:
    "Get in touch with VelvetQuant for custom trading bots, algorithmic strategy development, or manual trading risk tools.",
  alternates: {
    canonical: "https://velvetquant.com/contact",
  },
};

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-[#F8FAFC] py-10 px-4 sm:px-6">
      <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-6">
        <div className="md:col-span-5 bg-[#0B1426] text-white rounded-2xl p-6 sm:p-8 flex flex-col justify-between">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-emerald-400">
              Contact VelvetQuant
            </span>
            <h1 className="font-display text-2xl sm:text-3xl font-bold mt-2">
              Build Your Trading System
            </h1>
            <p className="text-slate-300 text-sm mt-3 leading-relaxed">
              Looking for a custom trading bot, MT4/MT5 Expert Advisor, binary
              execution script, or prop-firm risk automation? Send us your
              requirements.
            </p>
          </div>

          <div className="mt-8 pt-6 border-t border-slate-800 space-y-2 text-sm">
            <div className="text-slate-400 text-xs uppercase tracking-wider">
              Direct Email
            </div>
            <a
              href="mailto:hello@velvetquant.com"
              className="font-mono text-emerald-400 hover:underline block"
            >
              hello@velvetquant.com
            </a>
          </div>
        </div>

        <div className="md:col-span-7 bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-sm">
          <h2 className="font-display text-xl font-bold text-[#0B1426] mb-4">
            Send a Message
          </h2>
          <ContactForm />
        </div>
      </div>
    </div>
  );
}
