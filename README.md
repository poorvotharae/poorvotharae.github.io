# Poorvothara Enterprises

Reusable frontend built with HTML, SCSS, vanilla JavaScript and Vite.

## Folder structure

```text
poorvothara-enterprises/
├── assets/
│   └── images/
│       ├── poorvothara-logo-full.webp
│       └── poorvothara-mark.webp
├── js/
│   ├── components/
│   │   ├── footer.js
│   │   ├── header.js
│   │   └── product-card.js
│   ├── data/
│   │   └── products.js
│   ├── utils/
│   │   └── enquiry.js
│   └── main.js
├── scss/
│   ├── abstracts/
│   ├── base/
│   ├── components/
│   ├── layout/
│   ├── sections/
│   └── main.scss
├── index.html
├── package.json
├── package-lock.json
└── README.md
```

## Install and run

```bash
npm install
npm run dev
```

## Production build

```bash
npm run build
npm run preview
```

Vite creates the production website in `dist/`.

## Notes

- `assets/`, `js/` and `scss/` are at the project root as requested.
- `node_modules/` is intentionally not included in the ZIP. Run `npm install` to create it locally; it is machine-specific and should not be shared in source archives.
- Product content is centralised in `js/data/products.js`.
- The enquiry form currently opens the visitor's email application. A backend or form service is required for direct website submissions.
- Replace sample stock photos with approved Poorvothara project/product photographs before launch.
- Confirm technical product specifications before publishing them.
