# YUMI — Wear Your Fantasy

Showcase website for **YUMI**, a handmade fashion, craft and retail design studio by Sayumi Nimhara Udagedara (Kandy, Sri Lanka).

Plain HTML, CSS and JavaScript: no build step and no framework. It opens straight from the folder and can be hosted free on GitHub Pages or Netlify.

## Pages

| Page | File |
| --- | --- |
| Home: hero, intro, featured pieces, retail highlight, process | `index.html` |
| Collections: filterable grid and product detail popup | `collections.html` |
| Product detail (shareable link: `product.html?id=<id>`) | `product.html` |
| Retail Design / Spaces | `retail.html` |
| About / The Maker | `about.html` |
| Custom Orders, Retail Inquiries & Contact | `contact.html` |

## Folder structure

```
.
├── index.html, collections.html, product.html, retail.html, about.html, contact.html
├── data/                     ← EDIT CONTENT HERE
│   ├── site.js               # WhatsApp number, email, Instagram, categories, hero image
│   ├── products.js           # All products
│   └── retail.js             # Retail design projects
├── assets/
│   ├── css/
│   │   ├── reset.css
│   │   ├── variables.css     # Brand colours, fonts, spacing (dark + parchment themes)
│   │   └── main.css          # All layout and component styles
│   ├── js/
│   │   ├── core.js           # Shared helpers: cards, detail view, WhatsApp links, placeholders
│   │   ├── layout.js         # Header, footer, mobile menu, theme toggle, WhatsApp button
│   │   └── home.js, collections.js, product.js, retail.js, contact.js
│   ├── images/
│   │   ├── brand/            # logo
│   │   ├── hero/             # hero.webp (home banner)
│   │   ├── products/<id>/    # 1.webp, 2.webp, … per product
│   │   ├── retail/<id>/      # cover.webp, mood-1.webp, … per project
│   │   ├── process/          # sketch / source / make / finish .webp
│   │   └── about/            # portrait.webp, studio-1…4.webp
│   ├── fonts/
│   └── icons/
└── docs/
```

## Running locally

Needs [Node.js](https://nodejs.org) (v18 or newer).

```bash
npm install     # first time only
npm run dev     # starts http://localhost:3000 with live reload
```

The browser refreshes automatically whenever you save an HTML, CSS, JS or data file. Press `Ctrl+C` in the terminal to stop.

The address under **External** (e.g. `http://192.168.x.x:3000`) opens the site on your phone, as long as it's on the same Wi-Fi.

Without Node, you can also just double-click `index.html`.

## Editing content

### Contact details

Open `data/site.js` and set `whatsapp` (digits only, e.g. `94771234567`), `email` and `instagram`.

### Adding a product

1. Create a folder `assets/images/products/my-new-piece/` and add `1.webp`, `2.webp`, and so on.
   - `1` is the card photo and `2` is the hover photo. Every photo appears in the detail view.
2. In `data/products.js`, copy an existing `{ ... }` block and change the values:
   - `id: "my-new-piece"`, the same as the folder name
   - `category`: `"jewelry"`, `"hand-dyed"` or `"apparel"`
   - `price: 4500`, or `price: null` to show **Made to Order**
   - `featured: true` to show it on the Home page

### Adding a retail project

Same idea: add images to `assets/images/retail/<id>/` and copy a block in `data/retail.js`.

### Missing images

Any image that isn't there yet shows a YUMI-branded placeholder, so the site always looks complete.

## Images

- Use `.webp` (or `.jpg`), about 1600px on the long edge, ideally under 300 KB.
- Name files in lowercase with dashes (`velvet-corset-front.webp`).
- Product photos look best at a **4:5** portrait ratio.

## Inquiry flow

No checkout or payment. "Order via WhatsApp", "Inquire Now" and the contact form open WhatsApp or email with a pre-filled message that includes the item name.
