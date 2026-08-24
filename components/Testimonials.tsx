const testimonials = [
  {
    quote:
      "The offer came in less than a day and closing happened exactly when they said it would. No surprises anywhere in the process.",
    name: "Marcus D.",
    place: "Worcester, MA",
  },
  {
    quote:
      "We inherited a property out of state and had no idea where to start. Cdistributions handled everything remotely and it was painless.",
    name: "Renee K.",
    place: "Phoenix, AZ",
  },
  {
    quote:
      "No repair estimates, no open houses, no financing falling through at the last minute. Just a fair number and a fast close.",
    name: "Theo P.",
    place: "Columbus, OH",
  },
];

export default function Testimonials() {
  return (
    <section id="reviews" className="bg-sky/50">
      <div className="mx-auto max-w-6xl px-6 py-24">
        <p className="eyebrow text-slate mb-3">Reviews</p>
        <h2 className="font-display text-3xl sm:text-4xl text-ink mb-12 max-w-lg">
          What homeowners say after closing.
        </h2>

        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((t) => (
            <figure
              key={t.name}
              className="bg-paper rounded-2xl p-7 border border-line flex flex-col justify-between"
            >
              <blockquote className="text-ink/85 text-[0.95rem] leading-relaxed">
                &ldquo;{t.quote}&rdquo;
              </blockquote>
              <figcaption className="mt-6 text-sm">
                <span className="font-medium text-ink">{t.name}</span>
                <span className="text-stone"> — {t.place}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
