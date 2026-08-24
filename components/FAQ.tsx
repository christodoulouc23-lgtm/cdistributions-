const faqs = [
  {
    q: "Do I need to make any repairs before selling?",
    a: "No. We buy homes exactly as they are — cosmetic issues, deferred maintenance, or major repairs all included in the offer. You never lift a hammer.",
  },
  {
    q: "Are there any fees or commissions?",
    a: "None. There's no agent commission, no closing costs charged to you, and no hidden fees. The offer you accept is what you walk away with.",
  },
  {
    q: "How fast can you actually close?",
    a: "As fast as 7 days if you need it, or on a date further out if that works better for you. You choose the timeline — we work around it.",
  },
  {
    q: "Do you buy properties in every state?",
    a: "We currently purchase in 48 states. Send us the address and we'll confirm coverage and get a cash offer started right away.",
  },
  {
    q: "Is the cash offer really no-obligation?",
    a: "Yes. You can walk away at any point before signing, no cost and no pressure. Most homeowners just want a real number to compare against.",
  },
];

export default function FAQ() {
  return (
    <section id="faq" className="mx-auto max-w-3xl px-6 py-24">
      <p className="eyebrow text-slate mb-3 text-center">FAQ</p>
      <h2 className="font-display text-3xl sm:text-4xl text-ink mb-12 text-center">
        Questions homeowners ask us
      </h2>

      <div className="divide-y divide-line border-t border-b border-line">
        {faqs.map((f) => (
          <details key={f.q} className="group py-5">
            <summary className="flex items-center justify-between cursor-pointer list-none">
              <span className="font-medium text-ink pr-6">{f.q}</span>
              <svg
                className="h-4 w-4 shrink-0 text-slate transition-transform group-open:rotate-45"
                viewBox="0 0 20 20"
                fill="none"
              >
                <path
                  d="M10 4v12M4 10h12"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </svg>
            </summary>
            <p className="mt-3 text-sm text-stone leading-relaxed pr-8">
              {f.a}
            </p>
          </details>
        ))}
      </div>
    </section>
  );
}
