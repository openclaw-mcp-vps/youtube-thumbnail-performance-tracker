export default function Home() {
  const faqs = [
    {
      q: "How does thumbnail A/B testing work?",
      a: "Connect your YouTube channel via OAuth. Upload two thumbnail variants per video and we automatically rotate them, collecting CTR data via the YouTube Analytics API. The winning thumbnail is promoted after hitting your performance threshold."
    },
    {
      q: "Do I need a certain number of subscribers?",
      a: "YouTube Analytics data is most reliable at 1K+ subscribers. Below that, sample sizes are too small for statistically meaningful results, so we recommend at least 1,000 subscribers before running tests."
    },
    {
      q: "Can I cancel anytime?",
      a: "Yes. Cancel from your billing portal at any time. Your subscription stays active until the end of the billing period with no hidden fees."
    }
  ];

  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9] font-sans">
      {/* Hero */}
      <section className="max-w-3xl mx-auto px-6 pt-24 pb-16 text-center">
        <span className="inline-block mb-4 px-3 py-1 rounded-full text-xs font-semibold bg-[#161b22] border border-[#30363d] text-[#58a6ff] uppercase tracking-widest">
          YouTube Growth Tool
        </span>
        <h1 className="text-4xl sm:text-5xl font-extrabold text-white leading-tight mb-5">
          Track Which Thumbnails{" "}
          <span className="text-[#58a6ff]">Drive More Clicks</span>
        </h1>
        <p className="text-lg text-[#8b949e] max-w-xl mx-auto mb-8">
          Automatically A/B test your YouTube thumbnails, collect real CTR data,
          and let the algorithm promote your best-performing image — hands-free.
        </p>
        <a
          href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
          className="inline-block px-8 py-3 rounded-lg bg-[#58a6ff] text-[#0d1117] font-bold text-base hover:bg-[#79b8ff] transition-colors"
        >
          Start Free Trial
        </a>
        <p className="mt-3 text-xs text-[#6e7681]">No credit card required · Cancel anytime</p>

        {/* Stats row */}
        <div className="mt-14 grid grid-cols-3 gap-6 border border-[#21262d] rounded-xl p-6 bg-[#161b22]">
          {[
            { value: "2x", label: "Average CTR lift" },
            { value: "48h", label: "Time to first result" },
            { value: "100%", label: "Automated switching" }
          ].map((s) => (
            <div key={s.label}>
              <div className="text-2xl font-extrabold text-[#58a6ff]">{s.value}</div>
              <div className="text-xs text-[#8b949e] mt-1">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section className="max-w-sm mx-auto px-6 pb-20">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Simple Pricing</h2>
        <div className="border border-[#30363d] rounded-2xl bg-[#161b22] p-8 text-center shadow-lg">
          <div className="text-sm text-[#58a6ff] font-semibold uppercase tracking-widest mb-2">Pro</div>
          <div className="text-5xl font-extrabold text-white mb-1">
            $12
            <span className="text-lg font-normal text-[#8b949e]">/mo</span>
          </div>
          <p className="text-sm text-[#8b949e] mb-6">Everything you need to grow faster on YouTube</p>
          <ul className="text-sm text-left space-y-3 mb-8">
            {[
              "Unlimited A/B thumbnail tests",
              "Real-time CTR dashboard",
              "Automated winner promotion",
              "YouTube Analytics integration",
              "Email performance reports",
              "Priority support"
            ].map((f) => (
              <li key={f} className="flex items-center gap-2">
                <span className="text-[#3fb950] font-bold">✓</span>
                <span>{f}</span>
              </li>
            ))}
          </ul>
          <a
            href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
            className="block w-full py-3 rounded-lg bg-[#58a6ff] text-[#0d1117] font-bold hover:bg-[#79b8ff] transition-colors"
          >
            Get Started — $12/mo
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-2xl mx-auto px-6 pb-24">
        <h2 className="text-2xl font-bold text-white text-center mb-8">FAQ</h2>
        <div className="space-y-4">
          {faqs.map((item) => (
            <div key={item.q} className="border border-[#21262d] rounded-xl bg-[#161b22] p-6">
              <h3 className="font-semibold text-white mb-2">{item.q}</h3>
              <p className="text-sm text-[#8b949e] leading-relaxed">{item.a}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="text-center text-xs text-[#6e7681] pb-8">
        © {new Date().getFullYear()} ThumbnailAB. All rights reserved.
      </footer>
    </main>
  );
}
