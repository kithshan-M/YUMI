/*
 * PRODUCTS
 * To add a product, copy one { ... } block, paste it into the list and change the values.
 *
 * id          unique, lowercase-with-dashes. Also the image folder name: assets/images/products/<id>/
 * category    one of the category ids in site.js: "jewelry", "hand-dyed", "apparel"
 * price       a number (e.g. 4500), or null for "Made to Order"
 * images      first image = card photo, second = hover photo, the rest appear in the detail view
 * featured    true = shown on the Home page
 *
 * The entries below are SAMPLES. Replace them with your real pieces.
 */
window.YUMI_DATA = window.YUMI_DATA || {};

window.YUMI_DATA.products = [
  {
    id: "thornbloom-earrings",
    name: "Thornbloom Earrings",
    category: "jewelry",
    price: 3200,
    featured: true,
    images: [
      "assets/images/products/thornbloom-earrings/1.webp",
      "assets/images/products/thornbloom-earrings/2.webp",
      "assets/images/products/thornbloom-earrings/3.webp",
    ],
    materials: ["Antique brass wire", "Glass seed beads", "Pressed rose petals in resin"],
    size: "Drop length approx. 6 cm",
    story:
      "Twisted by hand around a single pressed petal, like a rose remembered after the garden has gone quiet.",
  },
  {
    id: "moth-veil-necklace",
    name: "Moth Veil Necklace",
    category: "jewelry",
    price: 5800,
    featured: false,
    images: [
      "assets/images/products/moth-veil-necklace/1.webp",
      "assets/images/products/moth-veil-necklace/2.webp",
    ],
    materials: ["Copper wire", "Resin wing pendant", "Garnet-tone beads"],
    size: "Chain 45 cm, pendant 5 × 4 cm",
    story: "A small night creature caught mid-flight, sealed in amber light.",
  },
  {
    id: "midnight-batik-scarf",
    name: "Midnight Batik Scarf",
    category: "hand-dyed",
    price: 7500,
    featured: true,
    images: [
      "assets/images/products/midnight-batik-scarf/1.webp",
      "assets/images/products/midnight-batik-scarf/2.webp",
    ],
    materials: ["Cotton voile", "Hand-applied wax resist", "Indigo and wine dyes"],
    size: "180 × 55 cm",
    story: "Each crack in the wax lets the dye in, so no two scarves hold the same night sky.",
  },
  {
    id: "ember-dye-tote",
    name: "Ember Dye Tote",
    category: "hand-dyed",
    price: 4200,
    featured: false,
    images: ["assets/images/products/ember-dye-tote/1.webp"],
    materials: ["Heavy cotton canvas", "Hand-dyed in rust and crimson"],
    size: "38 × 42 cm, handle drop 28 cm",
    story: "A slow, smouldering gradient folded and dipped by hand.",
  },
  {
    id: "velvet-reverie-corset",
    name: "Velvet Reverie Corset",
    category: "apparel",
    price: null,
    featured: true,
    images: [
      "assets/images/products/velvet-reverie-corset/1.webp",
      "assets/images/products/velvet-reverie-corset/2.webp",
      "assets/images/products/velvet-reverie-corset/3.webp",
    ],
    materials: ["Burgundy velvet", "Spiral steel boning", "Hand-embroidered gold thread detailing"],
    size: "Made to your measurements",
    story:
      "Built panel by panel around the body that will wear it, with a quiet vine of gold stitched along the seams.",
  },
  {
    id: "dusk-garden-dress",
    name: "Dusk Garden Dress",
    category: "apparel",
    price: null,
    featured: false,
    images: [
      "assets/images/products/dusk-garden-dress/1.webp",
      "assets/images/products/dusk-garden-dress/2.webp",
    ],
    materials: ["Silk-cotton blend", "Hand-dyed lining", "Covered buttons"],
    size: "Made to your measurements",
    story: "For the hour when the garden turns violet and every flower becomes a secret.",
  },
];
