"use client";

import { useState } from "react";

export default function QuoteForm() {
  const [status, setStatus] = useState<"idle" | "submitting" | "done" | "error">(
    "idle"
  );
  const [address, setAddress] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [txConsent, setTxConsent] = useState(false);
  const [marketingConsent, setMarketingConsent] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!address.trim() || !phone.trim() || !txConsent) return;

    setStatus("submitting");
    setErrorMsg("");

    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          address,
          name,
          phone,
          email,
          smsConsentTransactional: txConsent,
          smsConsentMarketing: marketingConsent,
        }),
      });

      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error || "Submission failed");
      }

      setStatus("done");
    } catch (err) {
      setStatus("error");
      setErrorMsg(
        err instanceof Error ? err.message : "Something went wrong."
      );
    }
  }

  if (status === "done") {
    return (
      <div className="rounded-2xl bg-ink text-paper p-8 shadow-xl">
        <p className="eyebrow text-gold-light mb-3">Request received</p>
        <h3 className="font-display text-2xl mb-3">
          We&apos;re reviewing {address}.
        </h3>
        <p className="text-sky/80 text-sm leading-relaxed">
          Someone from Cdistributions will call or text you shortly with next
          steps. Talk soon.
        </p>
      </div>
    );
  }

  return (
    <div className="relative rounded-2xl bg-paper p-7 sm:p-8 shadow-xl border border-line">
      <span
        aria-hidden
        className="stamp absolute -top-4 -right-4 hidden sm:flex h-16 w-16 rotate-6 items-center justify-center bg-paper text-[10px] font-mono uppercase tracking-widest text-gold text-center leading-tight"
      >
        Cash
        <br />
        Offer
      </span>
      <p className="eyebrow text-slate mb-2">Start here</p>
      <h3 className="font-display text-xl text-ink mb-5">
        Get your no-obligation cash offer
      </h3>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label
            htmlFor="address"
            className="block text-xs font-medium text-stone mb-1.5"
          >
            Property address
          </label>
          <input
            id="address"
            required
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            type="text"
            placeholder="123 Main St, City, State"
            className="w-full rounded-lg border border-line bg-sky/40 px-4 py-3 text-sm text-ink placeholder:text-stone/60 focus:bg-paper outline-none"
          />
        </div>
        <div>
          <label
            htmlFor="name"
            className="block text-xs font-medium text-stone mb-1.5"
          >
            Your name
          </label>
          <input
            id="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            type="text"
            placeholder="Jane Doe"
            className="w-full rounded-lg border border-line bg-sky/40 px-4 py-3 text-sm text-ink placeholder:text-stone/60 focus:bg-paper outline-none"
          />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label
              htmlFor="phone"
              className="block text-xs font-medium text-stone mb-1.5"
            >
              Mobile number
            </label>
            <input
              id="phone"
              required
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              type="tel"
              placeholder="(555) 123-4567"
              className="w-full rounded-lg border border-line bg-sky/40 px-4 py-3 text-sm text-ink placeholder:text-stone/60 focus:bg-paper outline-none"
            />
          </div>
          <div>
            <label
              htmlFor="email"
              className="block text-xs font-medium text-stone mb-1.5"
            >
              Email
            </label>
            <input
              id="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              type="email"
              placeholder="you@email.com"
              className="w-full rounded-lg border border-line bg-sky/40 px-4 py-3 text-sm text-ink placeholder:text-stone/60 focus:bg-paper outline-none"
            />
          </div>
        </div>

        <div className="space-y-3 pt-1">
          <label className="flex items-start gap-2.5 text-[11px] leading-relaxed text-stone">
            <input
              type="checkbox"
              required
              checked={txConsent}
              onChange={(e) => setTxConsent(e.target.checked)}
              className="mt-0.5 h-3.5 w-3.5 shrink-0 accent-slate"
            />
            <span>
              I agree to receive non-marketing SMS messages from
              Cdistributions regarding my offer, closing coordination, and
              customer support. Message frequency may vary. Reply HELP for
              help or STOP to unsubscribe. Msg &amp; data rates may apply.
            </span>
          </label>
          <label className="flex items-start gap-2.5 text-[11px] leading-relaxed text-stone">
            <input
              type="checkbox"
              checked={marketingConsent}
              onChange={(e) => setMarketingConsent(e.target.checked)}
              className="mt-0.5 h-3.5 w-3.5 shrink-0 accent-slate"
            />
            <span>
              I&apos;d also like to receive marketing SMS from Cdistributions
              about promotions and offers. Reply HELP for help or STOP to
              unsubscribe.
            </span>
          </label>
        </div>

        <button
          type="submit"
          disabled={status === "submitting"}
          className="w-full rounded-lg bg-slate hover:bg-slate-dark transition-colors disabled:opacity-60 text-paper font-medium py-3.5 text-sm tracking-wide"
        >
          {status === "submitting" ? "Submitting..." : "Get my cash offer"}
        </button>

        {status === "error" && (
          <p className="text-[11px] text-red-600">{errorMsg}</p>
        )}

        <p className="text-[11px] text-stone/70 leading-relaxed">
          100% private. No obligation. Takes about 30 seconds.
        </p>
      </form>
    </div>
  );
}
