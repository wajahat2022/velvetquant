import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Privacy Policy for VelvetQuant (velvetquant.com). Learn how we handle data across our trading calculators and website.",
  alternates: {
    canonical: "https://velvetquant.com/privacy",
  },
};

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-[#F8FAFC] py-10 px-4 sm:px-6">
      <div className="max-w-3xl mx-auto bg-white border border-slate-200 rounded-2xl p-6 sm:p-10 shadow-sm space-y-6">
        <header className="border-b border-slate-100 pb-4">
          <h1 className="font-display text-3xl font-bold text-[#0B1426]">
            Privacy Policy
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Effective Date: January 1, 2027 • VelvetQuant (velvetquant.com)
          </p>
        </header>

        <section className="space-y-2 text-sm text-slate-700 leading-relaxed">
          <h2 className="font-display font-bold text-[#0B1426] text-lg">
            1. Client-Side Calculations
          </h2>
          <p>
            Our trading calculators, including the Prop Firm Consistency
            Calculator, execute directly in your browser. Numbers you enter
            (such as account profit or daily PnL) are not stored on our servers.
          </p>
        </section>

        <section className="space-y-2 text-sm text-slate-700 leading-relaxed">
          <h2 className="font-display font-bold text-[#0B1426] text-lg">
            2. Information You Voluntarily Provide
          </h2>
          <p>
            If you contact us via email or our inquiry form regarding custom
            trading bots or consulting, we use your name, email address, and
            project details solely to respond to your request.
          </p>
        </section>

        <section className="space-y-2 text-sm text-slate-700 leading-relaxed">
          <h2 className="font-display font-bold text-[#0B1426] text-lg">
            3. Contact
          </h2>
          <p>
            For any privacy questions, email{" "}
            <a
              href="mailto:hello@velvetquant.com"
              className="text-emerald-700 font-semibold hover:underline"
            >
              hello@velvetquant.com
            </a>
            .
          </p>
        </section>
      </div>
    </div>
  );
}
