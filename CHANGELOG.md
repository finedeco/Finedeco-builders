# Change log: 28 December 2026
Approved by the owner and put live on 28 December 2026. The version before is saved in the `backup-before-relaunch` branch.

## Speed (local Lighthouse, same machine before and after)
| Homepage | Before | After |
|---|---|---|
| Download size, mobile | 5,200 KiB | 484 KiB |
| Mobile performance | 76 | 99 |
| Main content shown, mobile | 7.2 s | 2.3 s |
| Desktop performance | 97 | 100 |
| Accessibility, mobile / desktop | 93 / 96 | 100 / 100 |

- All photos now have WebP copies in several sizes, with srcset, sizes and fixed dimensions. Originals kept.
- First slideshow photo loads first. Other slides, the moving strip and photos lower down wait until needed.
- Fonts come from our own site, not Google. Styles are inside each page. The page script went from 75 KB to about 14 KB.

## Accessibility
- Dark text on green buttons (white on green was too faint).
- Slideshow dots, icons and links are easier to tap.
- 0 automated accessibility faults on all 22 pages, phone and desktop.

## Search
- New: Slough, Maidenhead, Areas we cover, Already have planning permission, Our projects, About us.
- Rewritten: extensions, loft conversions, renovations. All 7 projects are now case studies.
- `/rear-extension/` and `/portfolio/` were "not found" and still in search results. Now forwarded, along with likely old addresses.
- Structured data: services by town, page trails, company number. Sitemap: 16 to 23 pages.
- FAQ and review star markup left out on purpose: Google does not show them for a business marking up its own site.

## Enquiries
- Request a quote, Call us and WhatsApp on service, area, project-planning and About pages.
- Drawing upload with file checks: built, off.
- New Contact page with the enquiry form. It used to jump to the foot of the homepage.
- Consent banner and Google Analytics events: built, off.

## Removed
- `app.js` and `content.js` (included an unused dashboard). Content moved to `src/`. Old versions are in Git history.

## Confirmed by the owner, 28 December 2026
- From-prices include VAT: extensions £1,100 per m², loft conversions £45,000. The lists of what they cover are confirmed too.
- Every project shown, the Slough flats and the Maidenhead houses are Fine Deco’s.

## Added from the owner's Instagram, 28 December 2026
- Ongoing projects: twelve flats in Slough, two houses in Maidenhead, a detached house in Reading, a shared house in Watford.
- Maidenhead page: photos of the houses at three stages. New aerial photo and dates on the eight Slough houses.
- Towns: Feltham (rear extension, period home), Datchet (detached house), Cippenham (eight houses).
- Prices now follow the owner's posters. Extensions: over 30 m², first fix and second-fix fitting included, customer supplies second-fix items, 60 m² from £66,000. Lofts: standard three-bedroom house, en-suite and second fixes included.
- Number plate and address signs blurred. Site workers cropped out. Stock and illustrative images not used.

## Confirmed by the owner, later on 28 December 2026
- The Maidenhead houses have five bedrooms.
- The owners of the Feltham, Harrow and Datchet homes are happy for them to be shown.
- Feltham was one job, a renovation and an extension. The two pages now link to each other. Harrow is an HMO.

## Areas
- Areas page lists 34 towns around London, including Uxbridge and Wembley. Homepage wording and structured data widened to match.
- Homepage and contact page list every town too.
- New Wembley and Uxbridge pages, from Brent's and Hillingdon's own rules. Approved by the owner.

## Header
- Instagram name now shown as a link in the top bar of every page.

## About page
- Director section and photo approved by the owner and shown.

## Ruislip, Ickenham, Pinner, homepage prices, tracking (approved and live 28 December 2026)
- Three new area pages from Hillingdon's and Harrow's own rules. Ickenham, Ruislip and Uxbridge show the company's real Ickenham new-build, started March 2023 and completed (confirmed by the owner).
- Homepage shows both starting prices with their conditions, taken from the same data as the service pages. Price details added to structured data.
- Nearby areas linked from every area page. All area pages in the menu, footer and sitemap.
- 12 more old or short addresses forwarded. True 301s ready in `_redirects`, but GitHub Pages cannot send them.
- Google Ads conversions prepared beside GA4: successful enquiry, phone tap, WhatsApp tap. Off until real IDs are added. The build refuses badly formed IDs.

## Left out because nothing proves it yet
Insurance, qualifications, warranty terms. The four-house development, as its town is not stated. Purchase prices and valuations.

## Phone number, 2 January 2027
- Landline changed from 01753 983002 to 020 3797 7578 on every page, at the owner's request. WhatsApp stays 07429 636162.
