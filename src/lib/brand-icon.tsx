import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

// Builds the site's favicon and app icons from the logo badge in /public.
// The logo file doesn't change between requests, so it is read once.
const logo = readFile(join(process.cwd(), "public/images/nexus-hr-logo.png")).then(
  (buf) => `data:image/png;base64,${buf.toString("base64")}`,
);

// `background` fills the square behind the round badge; `inset` is the gap around it,
// as a share of the icon size.
export async function brandIcon(size: number, { background = "transparent", inset = 0 } = {}) {
  const src = await logo;
  const badge = Math.round(size * (1 - inset * 2));
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background,
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element -- rendered to a PNG, not the page */}
        <img src={src} width={badge} height={badge} alt="" />
      </div>
    ),
    { width: size, height: size },
  );
}
