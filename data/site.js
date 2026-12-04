/*
 * SITE SETTINGS
 * Edit contact details, links and categories here. Every page reads from this file.
 */
window.YUMI_DATA = window.YUMI_DATA || {};

window.YUMI_DATA.site = {
  brand: "YUMI",
  tagline: "Wear Your Fantasy",
  founder: "Sayumi Nimhara Udagedara",
  location: "Kandy, Sri Lanka",

  // Logo files (SVG). Leave empty ("") to show a plain text wordmark instead.
  logo: "assets/images/brand/logo-header.svg",        // header
  logoFull: "assets/images/brand/logo-wordmark.svg",  // footer (with tagline)

  contact: {
    // WhatsApp number in international format, digits only (no +, spaces or dashes).
    // Example for Sri Lanka: "94771234567"
    whatsapp: "94700000000",
    email: "hello@example.com",
    instagram: "yumi.studio", // handle without @
  },

  currency: "LKR",

  // Product categories. "id" must match the "category" field in products.js.
  categories: [
    { id: "jewelry", label: "Jewelry & Accessories", note: "Wire, beads, resin and botanical pieces" },
    { id: "hand-dyed", label: "Hand-Dyed & Batik", note: "Hand-dyed and batik textiles" },
    { id: "apparel", label: "Made-to-Order Apparel", note: "Corsets, dresses and tops" },
  ],

  hero: {
    image: "assets/images/hero/hero.webp",
    alt: "Editorial portrait wearing a YUMI handmade piece",
  },
};
