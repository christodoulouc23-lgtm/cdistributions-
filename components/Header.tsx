export default function Header() {
  return (
    <header className="sticky top-0 z-40 bg-paper/90 backdrop-blur border-b border-line">
      <div className="mx-auto max-w-6xl px-6 h-20 flex items-center justify-between">
        <a href="#top" className="flex items-baseline gap-2">
          <span className="font-display text-2xl text-ink">Cdistributions</span>
        </a>

        <nav className="hidden md:flex items-center gap-8 text-sm text-stone">
          <a href="#how-it-works" className="hover:text-ink transition-colors">
            How It Works
          </a>
          <a href="#coverage" className="hover:text-ink transition-colors">
            Coverage
          </a>
          <a href="#reviews" className="hover:text-ink transition-colors">
            Reviews
          </a>
          <a href="#faq" className="hover:text-ink transition-colors">
            FAQ
          </a>
        </nav>

        <div className="flex items-center gap-4">
          <a
            href="tel:9786026642"
            className="hidden sm:block text-sm font-medium text-ink hover:text-slate transition-colors"
          >
            (978) 602-6642
          </a>
          <a
            href="#quote"
            className="rounded-full bg-ink text-paper text-sm font-medium px-5 py-2.5 hover:bg-slate-dark transition-colors"
          >
            Get Cash Offer
          </a>
        </div>
      </div>
    </header>
  );
}
