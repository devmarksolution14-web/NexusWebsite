"use client";

import { useState } from "react";

// Single row, as on the reference: title and line on the left, e-mail field on the right.
export default function StayInTouch() {
  const [sent, setSent] = useState(false);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    // TODO: connect to a mailing list or backend. Until then the address is not stored anywhere.
    setSent(true);
  }

  return (
    <section aria-labelledby="stay-in-touch" data-nav="light" className="border-t border-line px-6 py-14 md:px-16 lg:px-32">
      <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
        <div>
          <h2 id="stay-in-touch" className="font-display text-title">
            Stay in touch
          </h2>
          <p className="mt-2 text-body">New openings and recruitment updates, now and then.</p>
        </div>

        {sent ? (
          <p className="text-body">Thank you. We&apos;ll keep you posted.</p>
        ) : (
          <form onSubmit={handleSubmit} className="flex w-full items-end gap-6 md:w-auto">
            <label className="flex-1 md:w-80 md:flex-none">
              <span className="sr-only">Your e-mail address</span>
              <input
                type="email"
                name="email"
                required
                placeholder="Your e-mail address"
                className="w-full border-b border-line bg-transparent py-2 text-body outline-none transition placeholder:text-black/50 focus:border-black"
              />
            </label>
            <button
              type="submit"
              className="border-b border-black pb-0.5 text-label transition hover:border-leaf hover:text-leaf"
            >
              Subscribe
            </button>
          </form>
        )}
      </div>
    </section>
  );
}
