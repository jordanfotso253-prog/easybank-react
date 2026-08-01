# Easybank Landing Page

Responsive React (Vite) recreation of the Easybank digital banking landing page.

## Features

- Fully responsive (mobile-first)
- Mobile hamburger menu with overlay
- Hero section with phone mockups and decorative background
- Features section (Online Banking, Simple Budgeting, Fast Onboarding, Open API)
- Latest Articles grid
- Footer with social links and navigation
- Gradient CTA buttons matching the design

## Getting Started

```bash
cd easybank
npm install
npm run dev
```

Open the URL shown in the terminal (usually http://localhost:5173).

## Build for production

```bash
npm run build
npm run preview
```

## Project structure

```
easybank/
├── public/images/     # All assets (logos, icons, photos, backgrounds)
├── src/
│   ├── components/
│   │   ├── Header.jsx
│   │   ├── Hero.jsx
│   │   ├── Features.jsx
│   │   ├── Articles.jsx
│   │   └── Footer.jsx
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── index.html
├── package.json
└── vite.config.js
```

## Design notes

- Font: Public Sans (300 / 400 / 700)
- Colors follow the original Easybank palette (Dark Blue, Lime Green, Bright Cyan, Grayish Blue)
- Layout matches the provided design screenshot
