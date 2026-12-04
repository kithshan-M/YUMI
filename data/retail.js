/*
 * RETAIL DESIGN / SPACES PROJECTS
 * To add a project, copy one { ... } block, paste it into the list and change the values.
 * Put images in assets/images/retail/<id>/
 *
 * moodboard   list of image paths shown as a moodboard grid
 * spatial     short layout / spatial ideas, one per line
 * palette     materials and colors: { name, color } where color is a hex code
 * featured    true = highlighted on the Home page (only the first featured project is used)
 *
 * The entries below are SAMPLES. Replace them with your real projects.
 */
window.YUMI_DATA = window.YUMI_DATA || {};

window.YUMI_DATA.retail = [
  {
    id: "the-curiosity-cabinet",
    title: "The Curiosity Cabinet",
    type: "Boutique interior concept",
    year: "2026",
    featured: true,
    cover: "assets/images/retail/the-curiosity-cabinet/cover.webp",
    concept:
      "A jewelry boutique imagined as an antique collector's study: every piece is discovered rather than displayed, tucked into drawers, bell jars and velvet-lined niches.",
    moodboard: [
      "assets/images/retail/the-curiosity-cabinet/mood-1.webp",
      "assets/images/retail/the-curiosity-cabinet/mood-2.webp",
      "assets/images/retail/the-curiosity-cabinet/mood-3.webp",
      "assets/images/retail/the-curiosity-cabinet/mood-4.webp",
    ],
    spatial: [
      "Narrow entry that opens into a warm, circular central room",
      "Wall-to-ceiling cabinets with pull-out drawer displays",
      "A single spotlit plinth as the focal point",
    ],
    lighting: "Low ambient light with warm 2700K pin spots on each display; candle-tone glass pendants.",
    palette: [
      { name: "Oxblood velvet", color: "#5C162E" },
      { name: "Aged brass", color: "#C5A059" },
      { name: "Smoked walnut", color: "#3A2A22" },
      { name: "Parchment plaster", color: "#E8DFCC" },
    ],
  },
  {
    id: "indigo-tide-popup",
    title: "Indigo Tide Pop-Up",
    type: "Window & pop-up display",
    year: "2026",
    featured: false,
    cover: "assets/images/retail/indigo-tide-popup/cover.webp",
    concept:
      "A temporary display for hand-dyed textiles where fabric becomes architecture: long batik lengths fall from the ceiling like slow waves.",
    moodboard: [
      "assets/images/retail/indigo-tide-popup/mood-1.webp",
      "assets/images/retail/indigo-tide-popup/mood-2.webp",
      "assets/images/retail/indigo-tide-popup/mood-3.webp",
    ],
    spatial: [
      "Hanging fabric 'waves' guide visitors in a loop",
      "Low wooden benches for folded pieces",
      "Dye-process corner showing tools and wax",
    ],
    lighting: "Diffused daylight through hanging fabric; cool accents on the dye-process corner.",
    palette: [
      { name: "Deep indigo", color: "#1F2A44" },
      { name: "Raw linen", color: "#D9CFBC" },
      { name: "Teak", color: "#7A5233" },
      { name: "Wax white", color: "#F4EFEA" },
    ],
  },
];
