# Mohammed Basraoui — Portfolio

A trilingual (**EN / FR / AR**) single-page portfolio for **Mohammed Basraoui**, Full-Stack Developer · QA & Automation · IT Systems (Full-Stack Developer & IT Systems Engineer), based in Oujda, Morocco. English and French render left-to-right; Arabic renders right-to-left with a mirrored layout (`dir="rtl"`, `assets/css/rtl.css`).

It is a **static site with no build step and no dependencies**: plain HTML, CSS and JavaScript. It works when `index.html` is opened straight from disk (`file://`), as well as from any static host.

---

## Quick start

- **Preview locally:** double-click `index.html` (or run `python -m http.server` in this folder and open `http://localhost:8000`).
- **Language override:** append `?lang=en`, `?lang=fr` or `?lang=ar` to the URL (or use the EN / FR / AR switch in the header; on small screens it stays visible in the top bar). Otherwise the visitor's saved choice (`localStorage`) or browser language is used (Arabic browsers get AR automatically).
- **Deep links:** every case study has its own URL — `#case/<id>` with `smart-expertise`, `campus`, `sales-commander`, `supmti-api`, `revue`, `storymotion`, `viralforge`, `leadforge`, `motoride` or `smart-school` (e.g. `index.html?lang=fr#case/campus`, `index.html?lang=ar#case/storymotion`). Opening one directly loads the page with that modal open; browser Back/Forward and the modal's **Copy link** button use the same URLs.
- **Deploy:** upload the whole folder to any static host — GitHub Pages, Vercel, Netlify, Cloudflare Pages, or classic hosting.

### Deploying to GitHub Pages

```bash
cd portfolio-mohammed-basraoui
git init
git add .
git commit -m "Portfolio"
git branch -M main
git remote add origin https://github.com/medbasraoui/<repo-name>.git
git push -u origin main
```

Then in the repository: **Settings → Pages → Source: Deploy from a branch → `main` / `/ (root)`**.

> After the site is online, replace the relative `og:image` value in `index.html` with the absolute URL (e.g. `https://your-domain.com/assets/images/og-image.png`) so LinkedIn, WhatsApp and other social platforms display the preview card correctly. Adding `<meta property="og:url" content="https://your-domain.com/">` is also recommended.

---

## What's inside

| Section | Highlights |
| --- | --- |
| **Hero** | Role line, portrait with floating cards, animated availability badge, primary CTAs |
| **Quick facts** | Dark recruiter strip: experience, core stack, languages (Arabic · French · English C2), availability |
| **Tech marquee** | 31 technologies scrolling continuously, paused on hover |
| **Selected Work** | Bento grid of 10 case studies + “More on GitHub” band + a compact **Product concepts / blueprints** strip (5 prompt-only ideas clearly marked as concepts, not built). Category filters with honest counts: All 10 / Platforms 4 / AI & Automation 5 / Backend 1 (in a filtered view the single odd last card runs full width; the More band and concepts strip are hidden; they return on “All”). New private builds offer a “Request a walkthrough” / “Demander une démonstration” email link |
| **Case-study modals** | Problem → build → outcome, key highlights, tech stack, links, keyboard navigation and focus trap, shareable `#case/<id>` deep links with one-click **Copy link**; the SUPMTI Digital Campus modal includes an 8-screen gallery with captions and a full-screen click-to-zoom lightbox |
| **About** | Story, count-up stats (70+ students mentored, 2+ years at SUPMTI, 21K training images, 3 languages), “At a glance” card (current role, location, languages, degree, target roles), focus tags, four working principles |
| **Experience & Education** | SUPMTI Oujda (7 responsibility areas), technical mentoring (70+), NASA Space Apps Challenge volunteer, earlier experience cards (MIDI Peinture, Yassin PC, ONEE), 4 education entries, 8 certifications (2026), 3 languages |
| **Expertise** | Four pillars: Software engineering, AI & automation, IT infrastructure, Quality & delivery — with translated skill chips |
| **Contact** | Email with copy-to-clipboard, phone, WhatsApp (pre-filled message in the active language), LinkedIn, GitHub, vCard download (`Mohammed-Basraoui.vcf` — “Save contact”), CV card (EN/FR PDFs; in AR the links fall back to the EN PDF with a notice), mailto contact form with validation, availability note (references on request · driving licence B) |
| **Systems console** | A working mini-terminal (`help`, `projects`, `open <id>`, `audit`, `lang en|fr|ar`, `cv`, `contact`, …) with history and Tab completion, plus a **live QA audit** that really executes 14 checks against the rendered page in your browser (language, landmarks, anchors, alt text, accessible names, i18n bindings, dictionary parity, contact links, JSON-LD, metadata, project cards, CV links, horizontal overflow) and re-runs when you switch language. The audit passes 14/14 in EN, FR and AR |
| **60-second recruiter tour** | 10-step spotlight tour (`tour.1`…`tour.10`) that scrolls to and frames each key area (intro, quick facts, flagship case, new builds, concepts strip, experience, certifications, capabilities, console, contact), with progress bar, keyboard `←` / `→` / `PageUp` / `PageDown`, `Esc` to close and focus return. In Arabic (RTL) the arrow keys mirror: `←` advances and `→` goes back. If a project filter is active when the tour starts, the grid temporarily returns to **All** so every case-study card and the concepts strip are visible, then restores the visitor's filter on exit |
| **Command palette** | `Ctrl / ⌘ + K` (or the header / mobile trigger) opens a searchable quick-actions dialog: jump to sections, open any case study, start the tour, launch the audit, download the CV (English, French, or Arabic — currently the English file with a notice), download the vCard, message on WhatsApp, copy email/phone, open LinkedIn/GitHub, open the shortcuts sheet, cycle the language (EN → FR → AR → EN). Arabic and Latin keywords both search the projects. Arrow keys navigate, `Enter` runs, `Esc` closes |
| **Keyboard shortcuts sheet** | `?` (or the header keyboard button / footer link) opens a localized cheat-sheet of every shortcut; `Esc` closes it, focus stays trapped inside and returns to the opener, and `?` typed in any input is never intercepted. Key chords stay LTR-ordered inside the RTL sheet |
| **Image lightbox** | The case-study gallery zooms to full screen from the zoom button or a click on the image: caption, `NN / NN` counter, previous/next buttons, `←` / `→` keys, `Esc` or backdrop click to close (returns focus to the zoom button). In Arabic the previous/next buttons and the arrow keys are mirrored and the counter stays LTR |
| **Extras** | Scroll progress bar, sticky glass header, back-to-top, scroll-reveal animations, toast notifications, mobile menu, JSON-LD `Person` structured data |

### Projects featured

1. **Smart-Expertise IA** — end-to-end AI-assisted automotive damage assessment with repair estimation and anti-fraud checks (Laravel, Nuxt.js, FastAPI, YOLOv8, MySQL, Redis, Docker Compose, Nginx); evaluated on 21,000 annotated images (6 classes): 91% precision, 89% recall, 90% F1, 92% mAP@50.
2. **SUPMTI Digital Campus** — public portal + 7 role-based workspaces (Laravel, React.js, MySQL, REST APIs).
3. **Sales Commander AI** — multi-tenant AI operations platform with approval gates (FastAPI, React 19, PostgreSQL, Docker). Proprietary build.
4. **SUPMTI Backend API** — REST + real-time API, 12 route groups, 17 models (Node.js, Express, MongoDB, JWT, Socket.IO).
5. **SUPMTI Revue Platform** — academic journal editorial workflow (React, Node.js, Express, MySQL). Private institutional project.
6. **StoryMotion AI** — *MVP build (self-directed).* AI story studio that turns a one-paragraph idea into a written story, cast, storyboard, narrated illustrations, an assembled short film and a storybook PDF (Laravel 12, React 19, TypeScript, FastAPI, MySQL, FFmpeg, DomPDF); 13 models, 47 Laravel + 11 Python tests, runs locally in demo mode or with live providers. Private source — walkthrough on request.
7. **ViralForge AI** — *early MVP.* Vertical-video content factory: topic → structured AI script → editable scene plan → real FFmpeg render job behind a Laravel REST API (Laravel 12, React, TypeScript, Vite, Tailwind CSS, FFmpeg, Sanctum); 6 models, 6 controllers, 2 queue jobs, demo and live modes labelled honestly. Private source — walkthrough on request.
8. **LeadForge AI** — *working build (phases 1–7 complete, phase 8 pending).* AI-powered lead-generation and outreach SaaS: website audit, lead scoring, personalised outreach, proposals, Stripe billing and referrals (Next.js 14, React 18, Express, Prisma, PostgreSQL, OpenAI, Stripe); 46 Prisma models, 26 app routes, 9 API modules. Private source — walkthrough on request.
9. **MotoRide Oujda** — *early prototype.* Localised moto ride-hailing foundation: Laravel 10 API, Next.js 14 client portal, admin dashboard and Expo apps scaffolded across 5 Docker Compose services (PostgreSQL, Redis). 3 models, core scaffolding before production features. Private source — walkthrough on request.
10. **Smart School AI** — *foundation stage.* Multi-school management platform: Laravel 12 API with roles and permissions (13 models, 5 role dashboards scaffolded) paired with a React 19 / TypeScript dashboard shell; academic and financial modules are not built yet. Private source — walkthrough on request.

**Product concepts (not built):** **DocuMind AI**, **BizPilot AI**, **CareerPilot AI**, **SocialPilot AI** and **AdGenius AI** are prompt-only product blueprints and UI specifications. They are deliberately non-interactive, labelled “Concept · not built” / “Concept · non développé” / “مفهوم · غير مبني” and no code has been written for them.

---

## Folder structure

```
portfolio-mohammed-basraoui/
├── index.html                  Page structure, icon sprite, modal, lightbox, shortcuts sheet, console, palette, tour and form markup, i18n attributes
├── README.md
└── assets/
    ├── favicon.svg             “MB” mark
    ├── css/
    │   ├── fonts.css           Self-hosted Latin fonts (Instrument Serif, Manrope, JetBrains Mono) embedded as data URIs
    │   ├── styles.css          Complete design system, project artwork, responsive & accessibility rules
    │   ├── experience.css      Terminal, live audit, command palette, 60-second tour and keyboard-shortcuts sheet styling
    │   └── rtl.css             Arabic typography + right-to-left overrides (loaded after experience.css; scoped to html[dir="rtl"] / html[lang="ar"])
    ├── js/
    │   ├── i18n.js             EN/FR dictionary + mbT() / mbTF() helpers
    │   ├── i18n-ar.js          AR dictionary (added onto window.MB_I18N.ar)
    │   ├── data.js             Contact details, CV paths, marquee list, projects & case studies, concepts, custom artwork
    │   ├── data-ar.js          Arabic content attached onto window.MB_DATA (`.ar` on projects, case studies, gallery, More items, concepts)
    │   ├── main.js             App logic: language switch + RTL direction, rendering, filters, modal, deep links, lightbox, form, animations
    │   └── experience.js       Terminal commands, live QA audit, command palette, guided tour and shortcuts sheet (incl. RTL arrows and Arabic keywords)
    ├── docs/
    │   ├── Mohammed-Basraoui-CV.pdf      CV (English, 2 pages A4)
    │   ├── Mohammed-Basraoui-CV-FR.pdf   CV (French, 2 pages A4 — canonical FR CV)
    │   └── Mohammed-Basraoui.vcf         vCard 3.0 contact card (name, role, phone, email, links, Oujda)
    ├── images/                 Portrait, YOLOv8 sample, SUPMTI screenshots, og-image.png
    └── fonts/                  Source .woff2 files (reference only — the site reads fonts from fonts.css)
```

Scripts load in order at the end of `<body>`: `i18n.js` → `i18n-ar.js` → `data.js` → `data-ar.js` → `main.js` → `experience.js`. No modules, no `fetch`, no build tools.

> **Note on the self-check:** the 14 audit checks verify that the page is internally consistent (anchors resolve, EN/FR/AR dictionaries match key-for-key with identical placeholders, every `data-i18n` key exists, images have `alt`, the page does not overflow horizontally at the current width, …). They confirm the live DOM matches the content in `data.js` / `data-ar.js` and `i18n.js` / `i18n-ar.js` — they are a structural health check, not a spell-check of the copy itself. To re-run after edits, open the page, go to **Systems console → Live audit → Re-run audit**.

---

## Editing content

### Contact details, CVs, projects

Open `assets/js/data.js`:

- `EMAIL` — the address shown in the contact section, in the header/menu email icons, in the JSON-LD block and used by the mailto links and the form (`[data-email-link]` links are synced to it at runtime).
- `PHONE` / `PHONE_HREF` — displayed phone number and its `tel:` link (also mirrored in the JSON-LD block in `index.html`).
- `WHATSAPP` — WhatsApp number in international format without `+` or spaces (`212680239370` → `https://wa.me/…`). The contact link and the command-palette action rebuild their `?text=` pre-filled message from the active language (`contact.whatsappPrefill` in `i18n.js`).
- `VCARD` — path to the `.vcf` contact card (default `assets/docs/Mohammed-Basraoui.vcf`); keep the file's name, phone, email and links in sync if they change.
- `CV.en` / `CV.fr` — paths to the two PDF resumes (the header, hero and contact buttons follow the active language via `[data-cv-link]`; the About card offers both files explicitly). There is no Arabic CV PDF yet, so in AR every CV link and the `cv ar` / palette Arabic CV action fall back to `CV.en` and show a short Arabic notice.
- `MARQUEE` — the list of technologies in the scrolling band.
- `PROJECTS` — one object per case study: `id`, `cat` (`ai` / `platforms` / `backend`), `span`, `title`, `stack`, `meta`, `links`, `gallery` (screenshots array, or `null` to hide the gallery/lightbox), English/French card copy in `card.en` / `card.fr` (`tagline`, `proof`) and full case-study copy in `case.en` / `case.fr` (`tagline`, `challenge`, `built`, `outcome`, `highlights`, `role`, `note`). The five newest builds use a `mailto:` “walkthrough request” link instead of a public repository URL.
- `ART` — HTML/CSS/SVG artwork used as each project's cover and modal hero; it is built per project id and re-used in both places (swap in a real screenshot by replacing the builder with an `<img>` if you prefer). The five new covers (`storymotion`, `viralforge`, `leadforge`, `motoride`, `smart-school`) use container-query layouts so they stay legible from 320 px cards to the modal hero.
- `MORE` — items listed in the “More on GitHub” band.
- `CONCEPTS` — the five prompt-only product blueprints shown in the non-interactive concepts strip (`id`, `name`, `tag`, `desc.en` / `desc.fr`). They are ideas, not shipped projects.

Arabic content lives in `assets/js/data-ar.js` so `data.js` stays the English/French source of truth. It attaches an `.ar` sibling to the same objects at load time: `meta.ar`, each `links[].label.ar`, every `gallery[].alt.ar` / `gallery[].caption.ar`, `card.ar` / `case.ar` (including `highlights.ar` with the same length as EN), `MORE.items[].desc.ar` and `CONCEPTS[].desc.ar`. Keep the `id`s and array lengths in sync when adding a project, screenshot, More item or concept. Technical identifiers (project names, stack names, `MB`, `MotoRide Oujda`, etc.) stay in Latin script and rely on the browser's bidi handling inside the RTL page; artwork mockups (`.project-media-inner`, `.modal-hero`, `.campus-collage`) are forced LTR so the original UI screenshots keep their layout.

> The source repositories for the five newest builds are private; no `.env` files, secrets or large binaries were copied into the site.

To replace a CV, drop the new PDF into `assets/docs/` and update the filenames in `CV` if they change.

### Translating text

All interface strings live in `assets/js/i18n.js` inside the `I18N` object, under `en` and `fr`, and in `assets/js/i18n-ar.js` under `window.MB_I18N.ar` (loaded right after `i18n.js`, same 572 keys). Elements in `index.html` reference keys with:

- `data-i18n="key"` — replaces the element's text;
- `data-i18n-html="key"` — replaces the element's HTML (used where a string contains `<em>` accents);
- `data-i18n-aria`, `data-i18n-alt`, `data-i18n-placeholder`, `data-i18n-title` — set `aria-label`, `alt`, `placeholder` and `title`.

Switching language updates `<html lang>`, `<html dir>` (`rtl` for Arabic, `ltr` otherwise) and `data-lang`, the page title, meta description, Open Graph tags (`og:title`, `og:description`, `og:locale`, `og:locale:alternate` — the two alternates always list the other two locales), and the CV link. All visible text — including the descriptive skill chips and every case study — is translated in EN, FR and AR.

> **Parity rule:** the three dictionaries must keep identical keys, identical `{placeholder}` tokens and identical `<em>` tags (the live audit and the QA scripts check this). If you add a key, add it in `en`, `fr` and `ar` at once.

> **Adding or changing a language:** add the dictionary block, add the matching button in the header `.lang-switch` (`data-lang-btn="xx"`, `lang="xx"`), include it in `LANG_CYCLE` / `LANG_LABELS` / `OG_LOCALES` in `main.js` and `experience.js`, and add any RTL rules to `rtl.css` (never inside `styles.css` / `experience.css` so LTR layouts stay untouched).

> **Structured data:** the `application/ld+json` block in `index.html` describes the Person profile (role, Gmail address, phone, Oujda address, SUPMTI / CFMNTIC alumni, languages, skills, GitHub / LinkedIn, 8 credentials). Keep it in sync if contact details or certifications change.

> **Before publishing:** add the absolute site URL (`og:url`, `og:image`, and optionally `"url"` / `"image"` in the JSON-LD) once a domain is chosen.

### Design tokens

In `assets/css/styles.css`, `:root` defines the palette and type:

| Token | Value | Use |
| --- | --- | --- |
| `--ink` | `#080D18` | Dark bands, project cards |
| `--cream` | `#F2EEE4` | Light bands, primary text on dark |
| `--coral` | `#FF5B2E` | Primary accent |
| `--mint` | `#8FE3C0` | Secondary accent |

Instrument Serif (display italic accents), Manrope (UI/body) and JetBrains Mono (labels/code) are embedded in `assets/css/fonts.css` so they render offline and under `file://`. Those embedded files are Latin-only, so in Arabic (`html[dir="rtl"]` / `html[lang="ar"]`) `rtl.css` swaps `--font-body`, `--font-display` and `--font-mono` to a local/system Arabic-capable stack (`"Segoe UI"`, `"Noto Sans Arabic"`, Tahoma, `"Geeza Pro"`, `"Arial"`, sans-serif): no webfont download, zero external requests, and Arabic letter-spacing/italics are normalised.

---

## Accessibility & performance

- Semantic landmarks, skip link, visible focus rings, ARIA labels and live regions (filters, form status, copy toast).
- Modal: `role="dialog"`, `aria-modal`, labelled by the project title, focus moves to the close button, focus is trapped inside, `Esc` closes and focus returns to the card that opened it; `←` / `→` switch gallery images. Opening a case writes `#case/<id>` to the URL (via `history.pushState`; closing uses Back when the page pushed the entry, otherwise clears the hash in place), and `popstate` / `hashchange` keep the modal in sync, including on direct load and on `file://`.
- Lightbox: `role="dialog"` + `aria-modal`, labelled by its caption, focus moves to the close button and is trapped, `Esc` closes the viewer only (the case modal stays open) and focus returns to the zoom button, `←` / `→` step through the same gallery state as the modal, and the image click target is a real button (zoom badge) with an accessible name.
- Keyboard shortcuts sheet: `role="dialog"` + `aria-modal` labelled by its title, opened only when no other layer is active, `Esc` closes and restores focus to the opener, `Tab` / `Shift + Tab` stay inside the panel, body scroll is locked while open, and `?` typed in inputs, textareas, selects or contenteditable areas is ignored.
- Mobile menu: `aria-expanded`, closes on `Esc` and on link selection, restores focus, locks background scroll, and full keyboard support.
- Contact form validation messages are announced and focus the first invalid field; submission opens the visitor's mail app with a pre-filled message (no backend needed).
- Command palette: `role="dialog"` + `listbox` / `option` semantics, `aria-activedescendant` follows the highlight, focus stays in the search field, `Esc` closes and restores focus; `Ctrl / ⌘ + K` toggles it from anywhere.
- Guided tour: the tour card is a focus trap with `Esc` to exit and focus return; the spotlight is drawn from the live target geometry and follows scroll / resize; `←` / `→` step through the tour (mirrored in RTL: `←` next, `→` back; the console tablist follows the same rule).
- Right-to-left: Arabic sets `dir="rtl"` and `lang="ar"` on `<html>`; `rtl.css` mirrors navigation, header, hero, cards, console, palette, tour, modal, lightbox, shortcuts and mobile layouts, while keeping numeric/technical fragments (`21K`, `70+`, `01 / 08`, `#work`, `Ctrl K`, `0.1 ms`) in logical LTR order. Case-study artwork stays LTR. The header fit contract (full / compact / palette label / nav / shortcuts / palette trigger breakpoints) and the 320–1440 px overflow check are verified in AR as well as EN/FR.
- Terminal: `aria-live` log, labelled input, history with `↑` / `↓`, `Tab` completion, `Ctrl + L` clears; it stays keyboard-only friendly.
- Respects `prefers-reduced-motion` (audit results appear instantly, scrolling jumps, reveal/transition animations are disabled); layout is container-query and breakpoint driven from 320 px to wide desktops; print stylesheet included.
- Zero external requests: fonts are inlined, images are local WebP/JPG/SVG, and no analytics or third-party scripts are loaded.
- `<noscript>` copy remains readable even with JavaScript disabled.

## Credits

Fonts: [Instrument Serif](https://fonts.google.com/specimen/Instrument+Serif), [Manrope](https://fonts.google.com/specimen/Manrope) and [JetBrains Mono](https://fonts.google.com/specimen/JetBrains+Mono) via Google Fonts (SIL Open Font License). Arabic text uses the visitor's local system Arabic font (Segoe UI / Noto Sans Arabic / Tahoma fallbacks) — no additional font is downloaded.
