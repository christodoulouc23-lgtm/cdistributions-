export default function Footer() {
  return (
    <>
      <section className="bg-slate">
        <div className="mx-auto max-w-6xl px-6 py-16 flex flex-col sm:flex-row items-center justify-between gap-6">
          <h2 className="font-display text-2xl sm:text-3xl text-paper text-center sm:text-left">
            Ready to see what your house is worth in cash?
          </h2>
          <a
            href="#quote"
            className="shrink-0 rounded-full bg-paper text-ink font-medium px-7 py-3.5 text-sm hover:bg-sky transition-colors"
          >
            Get my cash offer
          </a>
        </div>
      </section>

      <footer className="bg-ink text-sky/70">
        <div className="mx-auto max-w-6xl px-6 py-14 grid gap-10 sm:grid-cols-2 md:grid-cols-4">
          <div>
            <span className="font-display text-xl text-paper">
              Cdistributions
            </span>
            <p className="mt-3 text-sm leading-relaxed max-w-[220px]">
              Nationwide cash home buyers. Any condition, any state, on your
              timeline.
            </p>
          </div>

          <div>
            <p className="eyebrow text-sky/50 mb-3">Quick Links</p>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#how-it-works" className="hover:text-paper">
                  How It Works
                </a>
              </li>
              <li>
                <a href="#coverage" className="hover:text-paper">
                  Coverage
                </a>
              </li>
              <li>
                <a href="#reviews" className="hover:text-paper">
                  Reviews
                </a>
              </li>
              <li>
                <a href="#faq" className="hover:text-paper">
                  FAQ
                </a>
              </li>
            </ul>
          </div>

          <div>
            <p className="eyebrow text-sky/50 mb-3">Contact</p>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="tel:9786026642" className="hover:text-paper">
                  (978) 602-6642
                </a>
              </li>
              <li>
                <a
                  href="mailto:cdistributionsteam@gmail.com"
                  className="hover:text-paper"
                >
                  cdistributionsteam@gmail.com
                </a>
              </li>
              <li className="text-sky/60">Serving all 48 states</li>
            </ul>
          </div>

          <div>
            <p className="eyebrow text-sky/50 mb-3">Legal</p>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#" className="hover:text-paper">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-paper">
                  Terms of Service
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="border-t border-paper/10">
          <div className="mx-auto max-w-6xl px-6 py-6 text-xs text-sky/50">
            © {new Date().getFullYear()} Cdistributions. All rights reserved.
          </div>
        </div>
      </footer>
    </>
  );
}
