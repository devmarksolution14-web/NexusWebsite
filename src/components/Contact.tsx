"use client";

import { useState } from "react";
import { contactIntro, leaders, office } from "@/lib/content";
import SectionIntro from "./SectionIntro";

const q = encodeURIComponent(office.mapQuery);
const mapEmbed = `https://www.google.com/maps?q=${q}&output=embed`;
const directions = `https://www.google.com/maps/dir/?api=1&destination=${q}`;

const field =
  "w-full rounded-lg border border-line bg-white px-4 py-3 text-body outline-none transition placeholder:text-black/40 focus:border-forest";

const icons = {
  mail: <path d="M4 6h16v12H4zM4 7l8 6 8-6" />,
  phone: (
    <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a1 1 0 0 1-1 1A16 16 0 0 1 4 5a1 1 0 0 1 1-1" />
  ),
  pin: (
    <>
      <path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z" />
      <circle cx="12" cy="9.5" r="2.5" />
    </>
  ),
};

function InfoCard({
  icon,
  label,
  value,
  href,
  external,
}: {
  icon: keyof typeof icons;
  label: string;
  value: string;
  href: string;
  external?: boolean;
}) {
  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className="group flex items-center gap-4 rounded-xl bg-white p-4 transition hover:shadow-[0_8px_30px_rgba(0,0,0,0.06)]"
    >
      <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-forest text-white transition group-hover:bg-leaf">
        <svg aria-hidden width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round">
          {icons[icon]}
        </svg>
      </span>
      <span className="min-w-0">
        <span className="block text-label font-normal text-black/50">{label}</span>
        <span className="mt-0.5 block truncate text-body font-medium">{value}</span>
      </span>
    </a>
  );
}

export default function Contact() {
  const [sent, setSent] = useState(false);
  const director = leaders.find((l) => l.phone && l.email);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    // TODO: connect this form to a backend (route handler + e-mail service).
    // Until then, messages are not delivered anywhere.
    setSent(true);
  }

  return (
    <section id="contact" data-nav="light" className="space-y-4 px-6 py-28 md:px-16 lg:px-32">
      {/* Panel 1: heading and contact cards */}
      <div className="rounded-3xl bg-panel px-6 py-12 text-center md:px-10 md:py-16">
        <SectionIntro
          center
          label="Contact us"
          title="Get in touch, let us know how we can help"
          text={contactIntro}
        />

        <div className="mt-10 grid gap-4 text-left md:grid-cols-3">
          {director?.email && (
            <InfoCard icon="mail" label="E-mail address" value={director.email} href={`mailto:${director.email}`} />
          )}
          <InfoCard
            icon="phone"
            label="Phone number"
            value={office.phone}
            href={`tel:${office.phone.replace(/[\s-]/g, "")}`}
          />
          <InfoCard
            icon="pin"
            label="Our office"
            value={`${office.street}, Kathmandu`}
            href={directions}
            external
          />
        </div>
      </div>

      {/* Panel 2: map and form */}
      <div className="grid gap-8 rounded-3xl bg-panel p-4 md:p-6 lg:grid-cols-2 lg:gap-10">
        <div className="relative min-h-[320px] overflow-hidden rounded-2xl bg-line lg:min-h-0">
          <iframe
            title={`Map showing ${office.name}`}
            src={mapEmbed}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="absolute inset-0 h-full w-full border-0"
          />
        </div>

        <div className="px-2 py-4 md:px-4">
          {sent ? (
            <div className="flex h-full min-h-[360px] flex-col items-center justify-center text-center">
              <p className="font-display text-title">Thank you.</p>
              <p className="mt-2 text-body">Your message has been received. We&apos;ll get back to you soon.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="grid gap-5 sm:grid-cols-2">
              <label className="flex flex-col gap-2 text-label">
                Your name
                <input name="firstName" required autoComplete="given-name" className={field} placeholder="Your name" />
              </label>
              <label className="flex flex-col gap-2 text-label">
                Last name
                <input name="lastName" autoComplete="family-name" className={field} placeholder="Your last name" />
              </label>
              <label className="flex flex-col gap-2 text-label sm:col-span-2">
                E-mail address
                <input
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  className={field}
                  placeholder="Your e-mail address"
                />
              </label>
              <label className="flex flex-col gap-2 text-label sm:col-span-2">
                Message
                <textarea
                  name="message"
                  rows={6}
                  required
                  className={`${field} resize-none`}
                  placeholder="Write something..."
                />
              </label>
              <button
                type="submit"
                className="rounded-full bg-forest py-3.5 text-label text-white transition hover:bg-leaf sm:col-span-2"
              >
                Submit
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
