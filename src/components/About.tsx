import HighlightText from "./HighlightText";
import ScrollFill from "./ScrollFill";
import { about } from "@/lib/content";

// Word counts across headline + body, so the fill runs through both in order.
const headlineWords = about.headline.split(" ").length;
const totalWords = headlineWords + about.body.split(" ").length;

export default function About() {
  return (
    <ScrollFill
      id="about"
      slideUp
      nav="light"
      className="relative z-10 border-t border-line bg-ink px-6 py-12 shadow-[0_-40px_120px_rgba(0,112,58,0.12)] md:px-16 lg:px-32"
    >
      <div className="mx-auto w-full max-w-6xl text-center">
        <p className="text-label">About us</p>

        <h2 className="mx-auto mt-5 max-w-4xl font-display text-heading">
          <HighlightText text={about.headline} start={0} total={totalWords} />
        </h2>

        <p className="mx-auto mt-5 max-w-2xl text-lead">
          <HighlightText text={about.body} start={headlineWords} total={totalWords} />
        </p>

        <p className="mt-12 text-label">
          {about.tagline.map((line) => (
            <span key={line} className="block">
              {line}
            </span>
          ))}
        </p>
      </div>
    </ScrollFill>
  );
}
