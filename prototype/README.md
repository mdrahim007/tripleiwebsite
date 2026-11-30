# Triple i website prototype

An interactive, high-fidelity prototype of the redesigned tripleibd.com: products and services, with motion.

## Open it

- **Quickest:** double-click `dist/triple-i-website.html` (one file, works offline except fonts and animation library).
- **To edit:** open `index.html`, or serve the folder: `python -m http.server 5180 --directory prototype`.
- After editing source files, rebuild the single file: `node build.mjs`.

## Pages (hash routes)

| Route | Page |
|---|---|
| `#home` | Home: live POS counter, suite map, "follow one sale" scroll story, POS editions, LLM demo, services, work, testimonials |
| `#products` | Catalog with industry filter, bundles, integrations, rollout, FAQ |
| `#product-<id>` | Product detail for `pos inv crm acc hrm erp prj edu hms llm` |
| `#product-pos-<edition>` | POS editions: `grocery pharmacy restaurant tiles` (includes the tiles calculator) |
| `#services` | Services, engagement models, weekly status report, process, stack |
| `#work` | Case studies with filter and detail drawer |
| `#about` | Story, the three i's, leader, offices with live clocks |
| `#careers`, `#job-<id>` | Roles, filters, job detail with application form |
| `#contact`, `#contact-<intent>` | Contact with intents `demo project support careers` |

## Files

- `css/styles.css`: design tokens (light and dark) and all components
- `js/brand.js`: logo mark and "Triple i" wordmark, extracted from `Brandings/Logo.pdf`
- `js/data.js`: all content (products, services, cases, jobs, offices). Edit copy here.
- `js/ui.js`: icons, product UI mocks, generated case-study art
- `js/views.js`: page templates
- `js/widgets.js`: interactive pieces (POS counter, chat, filters, forms, calculator)
- `js/motion.js`: GSAP animations (scroll reveals, pinned sections, page transitions)
- `js/app.js`: header, menus, footer, router

## Design system

- Colours come from the vector logo: red `#DE5235`, blue `#2790B1`, green `#88B341` (plus amber, cyan, lime shades). Products are colour-coded by family: Commerce = red, Operations = blue, Institutions = green, LLM = ink.
- Type: Saira (display, echoes the squared wordmark), Instrument Sans (text), Martian Mono (data, receipts), Hind Siliguri (Bangla).
- Motifs: thermal-receipt tear edges, the logo's three loops (suite map, page transitions, footer), BDT amounts in lakh grouping (৳ 1,25,000).
- Respects `prefers-reduced-motion`; light and dark themes.

## To confirm before launch

1. Product copy and claims: offline billing, Mushak-6.3 VAT, the integration list, and Triple i LLM's deployment and Bangla support.
2. Prices on product pages are placeholders (`৳ [price]`), and the 5-day rollout plan is illustrative.
3. Stats (50+ projects, 95%, 30+ people, 5+ years), testimonials and case studies come from the current site. Testimonials need real, approved quotes.
4. Leader portrait (placeholder now).
5. All four job deadlines (31 Aug to 15 Oct 2026) have passed.
6. Store names in the demos (Nobanno Super Shop, Shefa Pharmacy, Kacchi Ghor, Mosaic Tiles) are fictional sample data.
7. Wordmark: "Tripple" was re-set to "Triple" by removing one "p" from the vector. A designer should check the spacing.
8. Bangla language version, Privacy and Terms pages are not built yet.
