import { satteri } from "@astrojs/markdown-satteri";
import sitemap from "@astrojs/sitemap";
import { defineConfig } from "astro/config";

export default defineConfig({
  site: "https://loopback.ardenlab.dev",
  trailingSlash: "always",
  // Leave out the page a QR code opens: it is marked noindex and only makes sense with a code.
  integrations: [sitemap({ filter: (page) => !page.endsWith("/connect/") })],
  markdown: {
    // Code in the documentation, in a theme that sits on the site's warm black.
    shikiConfig: { theme: "vesper" },
    // Keep the policy text exactly as written: no automatic curly quotes or dashes.
    processor: satteri({ features: { smartPunctuation: false } }),
  },
});
