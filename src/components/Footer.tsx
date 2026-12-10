import Image from "next/image";
import { leaders, office, site } from "@/lib/content";

const q = encodeURIComponent(office.mapQuery);
const directions = `https://www.google.com/maps/dir/?api=1&destination=${q}`;

// Underlined link whose line retracts to the right on hover.
function FooterLink({ href, children, external }: { href: string; children: string; external?: boolean }) {
  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className="group relative inline-block pb-1 text-label"
    >
      {children}
      <span
        aria-hidden
        className="absolute inset-x-0 bottom-0 h-px origin-left bg-white transition-transform duration-[350ms] ease-[cubic-bezier(0.4,0,0.2,1)] group-hover:origin-right group-hover:scale-x-0"
      />
    </a>
  );
}

const columns = [
  {
    label: "About us",
    title: ["Who", "we are"],
    text: "An executive search and selection recruiter working for both sides: employers who need people, and candidates who want the right role.",
    link: { label: "Read about us", href: "#about" },
  },
  {
    label: "Leadership",
    title: ["Words", "from our founders"],
    text: "Our chairman, managing director and executive director on how Nexus started and where it is going.",
    link: { label: "Read their message", href: "#leadership" },
  },
  {
    label: "Expertise",
    title: ["Where", "we recruit"],
    text: "Engineering, construction, hotels and catering, and supermarket personnel, with new areas added as our clients need them.",
    link: { label: "See our areas", href: "#expertise" },
  },
  {
    label: "Visit us",
    title: ["Plan", "your visit"],
    text: `${office.street}, ${office.city}, ${office.country}. Call us on ${office.phone}.`,
    link: { label: "Get directions", href: directions, external: true },
  },
];

export default function Footer() {
  const email = leaders.find((l) => l.email)?.email;

  return (
    <footer data-nav="dark" className="flex min-h-svh flex-col justify-between gap-20 bg-forest px-6 pb-10 pt-24 text-white md:px-16 lg:px-32">
      {/* Top row */}
      <div className="flex flex-col justify-between gap-10 md:flex-row md:items-start">
        <div>
          <p className="text-label">The world of {site.shortName}</p>
          <p className="mt-5 max-w-2xl font-display text-display">Where talent meets opportunity</p>
          {email && (
            <p className="mt-6 text-body">
              Contact information &ndash;{" "}
              <a href={`mailto:${email}`} className="font-semibold underline-offset-4 hover:underline">
                {email}
              </a>
            </p>
          )}
        </div>
        {/* self-start keeps the white disc hugging the logo when the row stacks on phones. */}
        <span className="shrink-0 self-start rounded-full bg-white p-1.5">
          <Image src={site.logo} alt={`${site.shortName} logo`} width={88} height={88} />
        </span>
      </div>

      {/* Four columns */}
      <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-4 lg:gap-10">
        {columns.map((c) => (
          <div key={c.label} className="flex flex-col">
            <p className="text-label">{c.label}</p>
            <p className="mt-6 text-title font-normal">
              {c.title[0]} <span className="font-semibold">{c.title[1]}</span>
            </p>
            <p className="mt-4 max-w-xs text-body text-white/80">{c.text}</p>
            <div className="mt-6">
              <FooterLink href={c.link.href} external={c.link.external}>
                {c.link.label}
              </FooterLink>
            </div>
          </div>
        ))}
      </div>

      {/* Bottom bar */}
      <div className="flex flex-col gap-4 border-t border-white/30 pt-6 text-label font-normal md:flex-row md:items-center md:justify-between">
        <p>
          © {site.year} {site.name} All rights reserved. Licence no. {site.licenceNo}
        </p>
        <div className="flex items-center gap-8">
          <a href={`tel:${office.phone.replace(/[\s-]/g, "")}`} className="hover:underline">
            {office.phone}
          </a>
          <a href="#top" className="hover:underline">
            Back to top ↑
          </a>
        </div>
      </div>
    </footer>
  );
}
