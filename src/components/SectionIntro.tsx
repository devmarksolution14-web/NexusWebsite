import type { ReactNode } from "react";

// The one heading structure used by every section:
//   small label  ->  main heading  ->  secondary line
// Matches the About section. Colour comes from the section, so it works on white and on green.
export default function SectionIntro({
  label,
  title,
  text,
  center = false,
  className = "",
}: {
  label: string;
  title: ReactNode;
  text?: ReactNode;
  center?: boolean;
  className?: string;
}) {
  return (
    <div className={`${center ? "mx-auto text-center" : ""} ${className}`}>
      <p className="text-label">{label}</p>
      <h2 className={`mt-5 max-w-3xl font-display text-heading ${center ? "mx-auto" : ""}`}>{title}</h2>
      {text && <p className={`mt-5 max-w-2xl text-lead opacity-70 ${center ? "mx-auto" : ""}`}>{text}</p>}
    </div>
  );
}
