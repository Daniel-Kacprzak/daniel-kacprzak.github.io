import {
  defineConfig,
  envField,
  fontProviders,
  svgoOptimizer,
} from "astro/config";
import tailwindcss from "@tailwindcss/vite";
import mdx from "@astrojs/mdx";
import sitemap from "@astrojs/sitemap";
import { rehypeHeadingIds, unified } from "@astrojs/markdown-remark";
import rehypeCallouts from "rehype-callouts";
import {
  transformerNotationDiff,
  transformerNotationHighlight,
  transformerNotationWordHighlight,
} from "@shikijs/transformers";
import { transformerFileName } from "./src/utils/transformers/fileName";
import { rehypeTableWrapper } from "./src/utils/rehypeTableWrapper";
import {
  inlineTocDeprecation,
  rehypeInlineToc,
} from "./src/utils/rehypeInlineToc";

import config, {
  languages,
  defaultLanguage,
} from "./astro-paper.config";

// ==========================================
// LANGUAGE SETTINGS
// ==========================================

// Automatically select enabled languages.
// EN - English
// PL - Polish
// DE - German (future)

const activeLanguages = Object.entries(languages)
  .filter(([, language]) => language.enabled)
  .map(([code]) => code);

// ==========================================
// ASTRO CONFIGURATION
// ==========================================

export default defineConfig({
  site: config.site.url,

  integrations: [
    mdx(),
    sitemap({
      filter: page =>
        config.features?.showArchives !== false || !/\/archives\/?$/.test(page),
    }),
    inlineTocDeprecation(),
  ],

  // ==========================================
  // INTERNATIONALIZATION
  // ==========================================

  i18n: {
    locales: activeLanguages,
    defaultLocale: defaultLanguage,
    routing: {
      prefixDefaultLocale: false,
    },
  },

  // ==========================================
  // MARKDOWN
  // ==========================================

  markdown: {
    processor: unified({
      rehypePlugins: [
        rehypeHeadingIds,
        rehypeInlineToc,
        rehypeCallouts,
        rehypeTableWrapper,
      ],
    }),
    shikiConfig: {
      themes: {
        light: "min-light",
        dark: "night-owl",
      },
      defaultColor: false,
      wrap: false,
      transformers: [
        transformerFileName({
          style: "v2",
          hideDot: false,
        }),
        transformerNotationHighlight(),
        transformerNotationWordHighlight(),
        transformerNotationDiff({
          matchAlgorithm: "v3",
        }),
      ],
    },
  },

  // ==========================================
  // TAILWIND CSS
  // ==========================================

  vite: {
    plugins: [tailwindcss()],
  },

  // ==========================================
  // FONTS
  // ==========================================

  fonts: [
    {
      name: "Google Sans Code",
      cssVariable: "--font-google-sans-code",
      provider: fontProviders.google(),
      fallbacks: ["monospace"],
      weights: [300, 400, 500, 600, 700],
      styles: ["normal", "italic"],
      formats: ["woff", "ttf"],
    },
  ],

  // ==========================================
  // ENVIRONMENT
  // ==========================================

  env: {
    schema: {
      PUBLIC_GOOGLE_SITE_VERIFICATION: envField.string({
        access: "public",
        context: "client",
        optional: true,
      }),
    },
  },

  experimental: {
    svgOptimizer: svgoOptimizer(),
  },
});
