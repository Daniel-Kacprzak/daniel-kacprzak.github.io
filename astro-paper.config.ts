import { defineAstroPaperConfig } from "./src/types/config";

// ==========================================
// LANGUAGE SETTINGS
// ==========================================

export const languages = {
  en: {
    label: "English",
    short: "EN",
    enabled: true,
    description:
      "Excel, Power Query, VBA and Data Analytics. Practical tutorials, tools and automation.",
  },
  pl: {
    label: "Polski",
    short: "PL",
    enabled: true,
    description:
      "Excel, Power Query, VBA i analiza danych. Praktyczne poradniki, narzędzia i automatyzacja.",
  },
  de: {
    label: "Deutsch",
    short: "DE",
    enabled: false,
    description:
      "Excel, Power Query, VBA und Datenanalyse. Praktische Anleitungen, Tools und Automatisierung.",
  },
} as const;

export const defaultLanguage = "en";

// ==========================================
// WEBSITE CONFIGURATION
// ==========================================

export default defineAstroPaperConfig({
  site: {
    url: "https://daniel-kacprzak.github.io/",
    title: "Daniel Kacprzak",
    description: languages[defaultLanguage].description,
    author: "Daniel Kacprzak",
    profile: "https://github.com/Daniel-Kacprzak",
    ogImage: "default-og.jpg",
    lang: defaultLanguage,
    timezone: "Europe/Warsaw",
    dir: "ltr",
  },

  // BLOG POSTS

  posts: {
    perPage: 4,
    perIndex: 4,
  },

  // WEBSITE FEATURES

  features: {
    lightAndDarkMode: true,
    dynamicOgImage: true,
    showArchives: true,
    showBackButton: true,

    editPost: {
      enabled: false,
      url: "https://github.com/Daniel-Kacprzak/daniel-kacprzak.github.io/edit/main/",
    },

    search: "pagefind",
    toc: true,
  },

  // SOCIAL MEDIA

  socials: [
    {
      name: "github",
      url: "https://github.com/Daniel-Kacprzak",
    },

    // LINKEDIN - TO BE ADDED
    // {
    //   name: "linkedin",
    //   url: "https://www.linkedin.com/in/username/",
    // },

    // EMAIL - TO BE ADDED
    // {
    //   name: "mail",
    //   url: "mailto:yourmail@gmail.com",
    // },
  ],

  // SHARE BUTTONS

  shareLinks: [
    {
      name: "whatsapp",
      url: "https://wa.me/?text=",
    },
    {
      name: "facebook",
      url: "https://www.facebook.com/sharer.php?u=",
    },
    {
      name: "x",
      url: "https://x.com/intent/post?url=",
    },
    {
      name: "telegram",
      url: "https://t.me/share/url?url=",
    },
    {
      name: "pinterest",
      url: "https://pinterest.com/pin/create/button/?url=",
    },
    {
      name: "mail",
      url: "mailto:?subject=See%20this%20post&body=",
    },
  ],
});
