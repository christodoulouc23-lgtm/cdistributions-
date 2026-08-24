import QuoteForm from "./QuoteForm";

export default function Hero() {
  return (
    <section id="quote" className="relative overflow-hidden bg-sky">
      <div className="absolute inset-0 bg-grain pointer-events-none" />
      <div className="mx-auto max-w-6xl px-6 pt-16 pb-20 sm:pt-20 sm:pb-28 relative">
        <div className="grid lg:grid-cols-[1.1fr_0.9fr] gap-14 items-start">
          <div>
            <p className="eyebrow text-slate mb-5 flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-gold" />
              Nationwide cash home buyers
            </p>
            <h1 className="font-display text-[2.6rem] leading-[1.08] sm:text-6xl sm:leading-[1.05] text-ink">
              Sell your house{" "}
              <span className="italic text-slate">without the wait.</span>
            </h1>
            <p className="mt-6 text-lg text-stone leading-relaxed max-w-lg">
              Cdistributions buys homes for cash, in any condition, in any
              state. Skip the repairs, the showings, and the financing
              fall-throughs — just a fair offer and a closing date you pick.
            </p>

            <ul className="mt-9 grid grid-cols-2 gap-x-6 gap-y-4 max-w-md">
              {[
                "No repairs, ever",
                "No fees or commissions",
                "Any condition, any state",
                "Close in as little as 7 days",
              ].map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-sm text-ink/85"
                >
                  <svg
                    className="mt-0.5 h-4 w-4 shrink-0 text-gold"
                    viewBox="0 0 20 20"
                    fill="none"
                  >
                    <path
                      d="M4 10.5L8 14.5L16 6"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:pt-2">
            <QuoteForm />
          </div>
        </div>
      </div>
    </section>
  );
}
