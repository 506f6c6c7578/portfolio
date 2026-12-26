import mdx from "@astrojs/mdx";
import node from "@astrojs/node";
import react from "@astrojs/react";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig, envField, fontProviders } from "astro/config";
import { site } from "./src/config/site.ts";
import { defaultLocale, locales } from "./src/i18n/config.ts";

const bundleServerDependencies = {
  name: "bundle-server-dependencies",
  apply: "build",
  config: () => ({ ssr: { noExternal: true } }),
};

export default defineConfig({
  site: site.url,
  output: "static",
  trailingSlash: "always",
  adapter: node({ mode: "standalone", staticHeaders: true, bodySizeLimit: 64 * 1024 }),
  security: {
    allowedDomains: [{ protocol: "https", hostname: site.hostname }],
    csp: {
      directives: [
        "default-src 'none'",
        "base-uri 'none'",
        "connect-src 'self'",
        "font-src 'self'",
        "form-action 'self'",
        "frame-ancestors 'none'",
        "img-src 'self'",
      ],
    },
  },
  env: {
    schema: {
      PUBLIC_TURNSTILE_SITE_KEY: envField.string({ context: "client", access: "public", min: 1 }),
      TURNSTILE_SECRET_KEY: envField.string({ context: "server", access: "secret", min: 1 }),
      RESEND_API_KEY: envField.string({ context: "server", access: "secret", min: 1 }),
      CONTACT_FROM_EMAIL: envField.string({ context: "server", access: "secret", min: 1 }),
    },
  },
  markdown: {
    shikiConfig: { theme: "github-dark-default" },
  },
  i18n: {
    defaultLocale,
    locales: [...locales],
  },
  redirects: {
    "/projects/nucleus": "https://nucleus.paulviandier.com/",
    "/en/projects/nucleus": "https://nucleus.paulviandier.com/en/",
  },
  integrations: [
    mdx(),
    react(),
    sitemap({
      i18n: {
        defaultLocale,
        locales: Object.fromEntries(locales.map((locale) => [locale, locale])),
      },
    }),
  ],
  vite: {
    plugins: [tailwindcss(), bundleServerDependencies],
  },
  fonts: [
    {
      provider: fontProviders.local(),
      name: "Geist",
      cssVariable: "--font-geist",
      fallbacks: ["system-ui", "sans-serif"],
      options: {
        variants: [
          {
            src: ["@fontsource-variable/geist/files/geist-latin-wght-normal.woff2"],
            weight: "100 900",
            style: "normal",
          },
        ],
      },
    },
    {
      provider: fontProviders.local(),
      name: "Space Grotesk",
      cssVariable: "--font-space-grotesk",
      fallbacks: ["system-ui", "sans-serif"],
      options: {
        variants: [
          {
            src: ["@fontsource-variable/space-grotesk/files/space-grotesk-latin-wght-normal.woff2"],
            weight: "300 700",
            style: "normal",
          },
        ],
      },
    },
    {
      provider: fontProviders.local(),
      name: "JetBrains Mono",
      cssVariable: "--font-jetbrains-mono",
      fallbacks: ["ui-monospace", "monospace"],
      options: {
        variants: [
          {
            src: [
              "@fontsource-variable/jetbrains-mono/files/jetbrains-mono-latin-wght-normal.woff2",
            ],
            weight: "100 800",
            style: "normal",
          },
        ],
      },
    },
  ],
});
