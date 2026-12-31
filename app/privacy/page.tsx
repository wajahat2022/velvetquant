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
    <div className="max-w-3xl mx-auto px-4 sm:px-8 py-10">
      <div className="bg-[#111111] border border-[#222222] rounded-2xl p-6 sm:p-10 space-y-6">
        <header className="border-b border-[#222222] pb-4">
          <h1 className="font-display text-3xl font-bold text-white">
            Privacy Policy
          </h1>
          <p className="text-xs text-zinc-500 mt-1">
            Effective Date: January 1, 2027 • VelvetQuant (velvetquant.com)
          </p>
        </header>

        <section className="space-y-2 text-sm text-zinc-400 leading-relaxed">
          <h2 className="font-display font-bold text-white text-lg">
            1. Client-Side Calculations
          </h2>
          <p>
            Our trading calculators, including the Prop Firm Consistency
            Calculator, execute directly in your browser. Numbers you enter
            (such as account profit or daily PnL) are not stored on our servers.
          </p>
        </section>

        <section className="space-y-2 text-sm text-zinc-400 leading-relaxed">
          <h2 className="font-display font-bold text-white text-lg">
            2. Information You Voluntarily Provide
          </h2>
          <p>
            If you contact us via email or our inquiry form regarding custom
            trading bots or consulting, we use your name, email address, and
            project details solely to respond to your request.
          </p>
        </section>

        <section className="space-y-2 text-sm text-zinc-400 leading-relaxed">
          <h2 className="font-display font-bold text-white text-lg">
            3. Contact
          </h2>
          <p>
            For any privacy questions, email{" "}
            <a
              href="mailto:hello@velvetquant.com"
              className="text-[#FFD400] font-semibold hover:underline"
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
