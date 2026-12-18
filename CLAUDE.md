# seocourseinbangladesh.com

Free bilingual (English/Bangla) SEO learning site. Static output in `docs/`, served by GitHub Pages with the custom domain in `docs/CNAME`.

## Layout
- `source/src/`: parts of the single-page app. `01-head.html` (head and CSS), `10..57-*.js` English lessons (66 lessons, 8 chapters), `60..86-*.js` Bangla translations, `88-pages.js` the 5 info pages, `90-app.js` the app (router, language switch, quiz, progress).
- `source/build.js`: assembles the parts, prerenders each page with jsdom, writes `docs/`. Run `npm install` then `npm run build`.
- `docs/`: generated output. Never edit by hand; edit `source/src` and rebuild.

## URL rules (decided by the owner)
- Only 6 URLs: `/`, `/about`, `/contact`, `/privacy-policy`, `/terms`, `/refund-policy`. Lessons are in-page anchors on `/` (`/#lesson-id`), not separate URLs.
- The main keyword "SEO Course in Bangladesh" belongs only to the home page. The 5 info pages must not contain the term "SEO Course" in title, meta description, Open Graph tags or body text. Titles and descriptions stay unique per page.
- The contact email is still empty: set `window.CONTACT_EMAIL` in `source/src/88-pages.js` when the owner provides it.

## Owner preferences
- Reply in Banglish using "apni". Write full forms instead of abbreviations (WordPress, not WP). Do not take screenshots to check work; verify with code and jsdom instead.
