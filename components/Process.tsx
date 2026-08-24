const steps = [
  {
    n: "01",
    title: "Tell us about the property",
    body: "Share the address and a few basic details. Takes about two minutes, no walkthrough required to get started.",
  },
  {
    n: "02",
    title: "Receive a written cash offer",
    body: "We review comparable sales and condition, then send a fair, no-obligation offer — usually within 24 hours.",
  },
  {
    n: "03",
    title: "Pick your closing date, get paid",
    body: "Accept when you're ready. Choose a closing date that fits your timeline and get paid at closing, in full.",
  },
];

export default function Process() {
  return (
    <section id="how-it-works" className="mx-auto max-w-6xl px-6 py-24">
      <div className="max-w-xl mb-14">
        <p className="eyebrow text-slate mb-3">How it works</p>
        <h2 className="font-display text-3xl sm:text-4xl text-ink">
          Three steps. No showings, no waiting on financing.
        </h2>
      </div>

      <div className="grid md:grid-cols-3 gap-10 md:gap-8">
        {steps.map((step, i) => (
          <div key={step.n} className="relative">
            <div className="font-display text-5xl text-slate/15 mb-4">
              {step.n}
            </div>
            <h3 className="font-display text-xl text-ink mb-3">
              {step.title}
            </h3>
            <p className="text-sm text-stone leading-relaxed">{step.body}</p>
            {i < steps.length - 1 && (
              <div className="hidden md:block absolute top-6 -right-4 w-8 h-px bg-line" />
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
