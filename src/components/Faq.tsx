import { faqs } from "@/lib/content";
import SectionIntro from "./SectionIntro";

// Accordion uses native <details>, so it works without JavaScript and is keyboard accessible.
export default function Faq() {
  return (
    <section id="faq" data-nav="dark" className="bg-forest px-6 py-28 text-white md:px-16 lg:px-32">
      <div className="grid gap-16 md:grid-cols-12 md:items-center">
        <div className="md:col-span-6">
          <SectionIntro
            label="FAQ"
            title="Let's find the right people for your business"
            text="Licensed, ethical and prompt recruitment from Nepal."
          />
          <a
            href="#contact"
            className="mt-10 inline-flex items-center gap-3 bg-white px-6 py-4 text-label text-black transition hover:bg-leaf hover:text-white"
          >
            Get started
            <svg aria-hidden width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </a>
        </div>

        <div className="md:col-span-6">
          <div>
            {faqs.map((f) => (
              <details key={f.q} className="group border-b border-white/30">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-base font-medium [&::-webkit-details-marker]:hidden">
                  {f.q}
                  <svg
                    aria-hidden
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    className="shrink-0 transition-transform duration-300 group-open:rotate-180"
                  >
                    <path d="M6 9l6 6 6-6" />
                  </svg>
                </summary>
                <p className="pb-6 pr-10 text-body text-white/80">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
