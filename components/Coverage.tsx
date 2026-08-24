const states = [
  { code: "MA", rot: -6 },
  { code: "NY", rot: 4 },
  { code: "CA", rot: -3 },
  { code: "TX", rot: 7 },
  { code: "FL", rot: -8 },
  { code: "OH", rot: 3 },
  { code: "GA", rot: -4 },
  { code: "NC", rot: 6 },
  { code: "AZ", rot: -2 },
  { code: "WA", rot: 5 },
  { code: "CO", rot: -7 },
  { code: "IL", rot: 2 },
  { code: "PA", rot: -5 },
  { code: "NV", rot: 8 },
  { code: "TN", rot: -3 },
  { code: "OR", rot: 4 },
];

export default function Coverage() {
  return (
    <section id="coverage" className="bg-ink text-paper">
      <div className="mx-auto max-w-6xl px-6 py-24">
        <div className="grid lg:grid-cols-[0.9fr_1.1fr] gap-14 items-center">
          <div>
            <p className="eyebrow text-gold-light mb-3">Coverage</p>
            <h2 className="font-display text-3xl sm:text-4xl leading-tight mb-5">
              Coast to coast, deal by deal.
            </h2>
            <p className="text-sky/75 leading-relaxed mb-8 max-w-md">
              Wherever the property sits, we can put a cash offer in front of
              you — no local office required. Every closing gets the same
              paperwork, same timeline discipline, same fair process.
            </p>
            <dl className="grid grid-cols-3 gap-6 max-w-md">
              <div>
                <dt className="font-display text-3xl text-gold-light">48</dt>
                <dd className="text-xs text-sky/60 mt-1">states served</dd>
              </div>
              <div>
                <dt className="font-display text-3xl text-gold-light">24h</dt>
                <dd className="text-xs text-sky/60 mt-1">avg. offer time</dd>
              </div>
              <div>
                <dt className="font-display text-3xl text-gold-light">7d</dt>
                <dd className="text-xs text-sky/60 mt-1">fastest close</dd>
              </div>
            </dl>
          </div>

          <div className="flex flex-wrap gap-4 justify-center lg:justify-end">
            {states.map((s) => (
              <div
                key={s.code}
                style={{ transform: `rotate(${s.rot}deg)` }}
                className="stamp h-16 w-16 flex items-center justify-center border-dashed border-gold-light/70 font-display text-sm text-sky/90"
              >
                {s.code}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
