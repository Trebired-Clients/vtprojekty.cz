# Changelog

All notable changes to `vtprojekty-cz` will be documented here.

This project follows semantic versioning once published.

## 1.1.0

- Moved to `@trebired/frontend` 32.1.1. Every page is rendered on the server and nothing is hydrated; the header, its group sheets, the language switch, the lightbox and the map and menu embeds are bound by the runtime from the server markup.

## 1.0.7

- Moved to `@trebired/frontend` 29.8.0.

## 1.0.6

- Updated `@trebired/frontend` to 29.7.0. Phones and tablets scroll without a live blur behind text, without blocks sliding in, and with page heights that no longer follow the address bar.

## 1.0.5

- Cached the fingerprinted font files for a year. The browser checked them with the server on every page, so each preload lost the race to its own cached copy and was reported as unused; now a repeat visit takes them from cache at once, with no warnings.

## 1.0.4

- Updated `@trebired/frontend` to 29.6.0 and `@trebired/bundler` to 5.19.0. Pages preload only the fonts their first screen uses, Manrope 400 and 700 and Urbanist 800, instead of every declared weight, so a first visit fetches fewer font files up front and the browser no longer reports unused preloads.

## 1.0.3

- Updated `@trebired/frontend` to 29.5.2. A removed frame is logged as one short line, such as `Removed tbf-unverified iframe#id "Title"`, instead of the whole element.

## 1.0.2

- Updated `@trebired/frontend` to 29.5.1. A frame a script appends to the page while it is still loading is now removed as well, not only hidden.

## 1.0.1

- Updated `@trebired/frontend` to 29.5.0. A frame the site did not declare, such as one a script adds to the page after it loads, is removed before it shows and reported in the browser console. The lunch menu and the maps carry the declaration and load as before.

## 1.0.0

- Released the VT projekty website: Restaurace Kulturní dům and Kavárna Gól in Střílky, Koupaliště Koryčany, and accommodation in Střílky and Lískovec, prerendered in Czech at the unprefixed URLs and English under `/en`.
- Added the company landing page and three areas, Gastronomie, Volný čas and Ubytování, as link categories: header groups that open each area's sub-pages, footer columns and sections of the phone menu.
- Added a page for every venue, a celebrations page and a contact page, with breadcrumbs on every sub-page, the restaurant's lunch menu embedded from Meníčka, photograph galleries, maps and the pool's facilities, linking to koupaliste-korycany.cz for its prices and opening hours.
- Added the VT projekty logo, full and minimal, in a light and a dark tone, a favicon made from the minimal logo, and a social card.
- Added a privacy page, linked from the footer, the operator's company details in the footer and on the contact page, and the consumer dispute body on the contact page.
- Added "Vytvořil Trebired" at the end of the footer ("Made by Trebired" in English), linking to trebired.com in a new tab.
- Added a click before the Meníčka menu and the Google maps load, and contact buttons that go to the contact page instead of opening a call or an email.
- Added a home page hero that cuts the VT mark into photographs of the restaurant and the pool, one photograph in each of its shapes.
- Added per-page titles, descriptions, canonical URLs, language alternates, Open Graph locales with their countries, structured data for the organization, the website, each venue and each sub-page's breadcrumb trail in the page's own language, and a sitemap, checked by the SEO audit on every build.
