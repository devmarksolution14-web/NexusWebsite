import { brandIcon } from "@/lib/brand-icon";

// Browser tab favicon (32px) and a larger icon for Android and bookmarks (192px),
// both made from the logo badge on a transparent background.
const sizes = { favicon: 32, app: 192 } as const;

export function generateImageMetadata() {
  return Object.entries(sizes).map(([id, px]) => ({
    id,
    contentType: "image/png",
    size: { width: px, height: px },
  }));
}

export default async function Icon({ id }: { id: Promise<string | number> }) {
  const key = (await id) as keyof typeof sizes;
  return brandIcon(sizes[key] ?? 32);
}
