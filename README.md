# Dip / Dev — Personal Portfolio

A responsive, light editorial-style portfolio with warm ivory surfaces, soft sage and terracotta accents, organic curves and compact layouts built with plain HTML, CSS and JavaScript. No framework or build step is required.

## Run locally
1. Extract the ZIP.
2. Open `index.html` in a browser, or use VS Code Live Server for a local server.
3. Edit the content and links before publishing.

## Project structure
```text
atelier-portfolio/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── main.js
└── README.md
```

## Important customisations before publishing
Search and replace these placeholders:
- `Dip` / `DIP/DEV`: your preferred public name or brand.
- `hello@example.com`: your real professional email (replace in both `index.html` and `js/main.js`).
- `https://github.com/` and `https://www.linkedin.com/`: your real profile URLs.
- Profile image placeholder: replace the `.profile-placeholder` element in `index.html` with an `<img>` and style it in `css/style.css`.
- Sample projects: all three current entries are explicitly marked as illustrative concepts. Replace visuals, descriptions, technologies, case-study text and links with your own verified work. Do not present sample concepts as client work.
- Journey timeline: add only milestones, courses and qualifications you have actually completed.

## Functionality
- Sticky responsive navigation and mobile menu.
- Smooth anchor navigation.
- Scroll reveal using IntersectionObserver, with reduced-motion support.
- Project category filters.
- Accessible native dialog for project case studies.
- Contact form validation and `mailto:` message preparation.

## Contact form note
The form does not send data to a server or store submissions. It validates the fields and opens the visitor's default email application. For production enquiries, connect a backend or form service and update the form handling in `js/main.js`.

## Deployment
This is a static website. It can be deployed to Netlify, GitHub Pages or a standard static hosting provider. Upload the contents of this folder (not the ZIP itself) as the site root.

## Accessibility and performance
- Semantic landmarks and labels.
- Keyboard-operable menu, filters and project dialog.
- Visible focus styles and skip link.
- `prefers-reduced-motion` support.
- No external JavaScript libraries. Google Fonts are loaded remotely; system fallbacks are defined.
