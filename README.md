# YUMI — Fashion Design Portfolio

A static portfolio website for showcasing fashion collections, lookbooks and design work.

## Project structure

```
.
├── index.html               # Home page
├── pages/
│   ├── collections.html     # Collections overview
│   ├── lookbook.html        # Photo gallery
│   ├── about.html           # Designer bio
│   └── contact.html         # Contact details / form
├── assets/
│   ├── css/
│   │   ├── reset.css        # CSS reset
│   │   ├── variables.css    # Design tokens (colors, fonts, spacing)
│   │   └── main.css         # Main stylesheet (imports the two above)
│   ├── js/
│   │   └── main.js          # Navigation and small UI scripts
│   ├── images/
│   │   ├── hero/            # Home page hero images
│   │   ├── collections/     # Collection images (one subfolder per collection)
│   │   ├── lookbook/        # Lookbook photos
│   │   └── about/           # Portrait / studio images
│   ├── fonts/               # Self-hosted fonts (optional)
│   └── icons/               # SVG icons, favicon
├── docs/                    # Notes, briefs, content drafts
├── .editorconfig
├── .gitignore
└── README.md
```

## Running locally

No build step. Open `index.html` in a browser, or serve the folder:

```bash
npx serve .
# or
python -m http.server 8000
```

## Image guidelines

- Use `.webp` or `.jpg`, compressed to around 300 KB or less where possible.
- Name files in lowercase kebab-case, e.g. `ss25-look-01.webp`.
