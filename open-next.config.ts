import { defineCloudflareConfig } from "@opennextjs/cloudflare";

// Default setup. The site has no pages that need to be re-generated while running, so no
// extra cache storage is configured.
export default defineCloudflareConfig();
