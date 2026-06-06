export default function Home() {
  const checkoutUrl = process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#";

  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9]">
      {/* Hero */}
      <section className="max-w-3xl mx-auto px-6 pt-24 pb-20 text-center">
        <span className="inline-block bg-[#161b22] border border-[#30363d] text-[#58a6ff] text-xs font-semibold px-3 py-1 rounded-full mb-6 uppercase tracking-widest">
          Anonymous &amp; Private
        </span>
        <h1 className="text-4xl sm:text-5xl font-extrabold text-white leading-tight mb-5">
          How many hours did you{" "}
          <span className="text-[#58a6ff]">actually</span> work today?
        </h1>
        <p className="text-lg text-[#8b949e] max-w-xl mx-auto mb-8">
          DevHonesty tracks your real coding activity vs what you report — then benchmarks it against thousands of anonymous developers. No judgment, just truth.
        </p>
        <a
          href={checkoutUrl}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-8 py-3 rounded-lg text-base transition-colors"
        >
          Start Tracking — $19/mo
        </a>
        <p className="mt-4 text-xs text-[#484f58]">No account required. Data stays local. Cancel anytime.</p>

        <div className="mt-16 grid grid-cols-3 gap-6 text-center">
          {[
            ["4.2 hrs", "Avg actual focus time/day"],
            ["73%", "Devs overestimate hours reported"],
            ["2.1x", "Productivity gain after honest tracking"]
          ].map(([stat, label]) => (
            <div key={label} className="bg-[#161b22] border border-[#30363d] rounded-xl p-5">
              <div className="text-2xl font-extrabold text-[#58a6ff]">{stat}</div>
              <div className="text-xs text-[#8b949e] mt-1">{label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section className="max-w-md mx-auto px-6 pb-20">
        <div className="bg-[#161b22] border border-[#58a6ff] rounded-2xl p-8 text-center shadow-lg shadow-[#58a6ff]/10">
          <div className="text-xs font-semibold text-[#58a6ff] uppercase tracking-widest mb-2">Pro Plan</div>
          <div className="text-5xl font-extrabold text-white mb-1">$19<span className="text-xl font-normal text-[#8b949e]">/mo</span></div>
          <p className="text-[#8b949e] text-sm mb-6">Everything you need to be brutally honest with yourself.</p>
          <ul className="text-left space-y-3 mb-8">
            {[
              "Automatic activity detection",
              "Actual vs reported hours dashboard",
              "Anonymous industry benchmarks",
              "Weekly honesty score report",
              "Local-first — your data never leaves your machine",
              "Slack & calendar integrations"
            ].map((f) => (
              <li key={f} className="flex items-center gap-3 text-sm">
                <span className="text-[#3fb950] font-bold">✓</span>
                <span>{f}</span>
              </li>
            ))}
          </ul>
          <a
            href={checkoutUrl}
            className="block w-full bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold py-3 rounded-lg text-base transition-colors"
          >
            Get Started
          </a>
          <p className="mt-3 text-xs text-[#484f58]">30-day money-back guarantee</p>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-2xl mx-auto px-6 pb-24">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Frequently Asked Questions</h2>
        <div className="space-y-4">
          {[
            [
              "Is my data really private?",
              "Yes. All raw activity data is stored locally on your device using localStorage. Only anonymized, aggregated statistics are optionally contributed to the benchmark pool — and you control that toggle."
            ],
            [
              "How does activity detection work?",
              "DevHonesty monitors active window focus, keyboard/mouse activity, and git commits to calculate genuine coding time. It runs as a lightweight background process and never reads your code or files."
            ],
            [
              "Can I cancel anytime?",
              "Absolutely. Cancel from your Lemon Squeezy customer portal with one click. No questions, no friction, and you keep access until the end of your billing period."
            ]
          ].map(([q, a]) => (
            <details key={q as string} className="bg-[#161b22] border border-[#30363d] rounded-xl p-5 group">
              <summary className="font-semibold text-white cursor-pointer list-none flex justify-between items-center">
                {q}
                <span className="text-[#58a6ff] text-lg group-open:rotate-45 transition-transform">+</span>
              </summary>
              <p className="mt-3 text-sm text-[#8b949e] leading-relaxed">{a}</p>
            </details>
          ))}
        </div>
      </section>

      <footer className="border-t border-[#21262d] text-center py-8 text-xs text-[#484f58]">
        © {new Date().getFullYear()} DevHonesty. Built for developers who value truth.
      </footer>
    </main>
  );
}
