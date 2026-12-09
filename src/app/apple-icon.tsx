import { brandIcon } from "@/lib/brand-icon";

// Home-screen icon for iPhone and iPad. iOS fills transparency with black, so the
// badge sits on white with a little breathing room.
export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return brandIcon(180, { background: "#ffffff", inset: 0.08 });
}
