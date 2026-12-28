# Fine Deco Builders website (finedecoltd.co.uk)

`main` is the live site (GitHub Pages). `staging` is for work waiting for the owner's approval. **Never merge without a clear yes.**

## Changing the site
Pages are generated. Edit files in `src/`, not the `index.html` files.

| File | What it holds |
|---|---|
| `src/content.json` | Contact details, services, projects, reviews, questions, privacy policy |
| `src/pages.mjs` | Service pages, Slough and Maidenhead pages, case studies |
| `src/config.mjs` | Form, drawing upload, analytics and approval switches |
| `src/templates.mjs` | Page layouts |
| `src/site.css`, `src/site.js` | Look and behaviour |

```
npm install
npm run images    # after adding or changing a photo
npm run staging   # preview in dist-staging/: drafts labelled, noindex, forms send nothing
npm run build     # live pages: anything unapproved is left out
npm run check     # links, titles, descriptions, canonicals, structured data, stray drafts
```

## Switches in `src/config.mjs`
- `approved.*`: set to `true` only after the owner has confirmed the facts.
- `formId`: Formspree form ID. Send one real test from the live site afterwards.
- `uploads`: needs a paid Formspree plan. First set the server-side rule there (Workflow > Validation > File, field `drawings`), because checks in the browser can be bypassed. Switch on file access protection if the plan has it.
- `ga4Id`: Google Analytics Measurement ID. In GA4 mark only `generate_lead` as a key event, and turn off form interactions in Enhanced measurement so nothing is counted twice.

- `adsId` and `adsLabels`: Google Ads conversion ID and the label of each conversion action (`lead`, `phone`, `whatsapp`). `lead` fires only after Formspree accepts an enquiry. Make `lead` the primary action in Google Ads and keep the two click actions secondary. Do not also import the same events from GA4, or they are counted twice.

Turning on `uploads`, `ga4Id` or `adsId` also adds the matching privacy policy lines and content security rules.

## Events
| Event | When |
|---|---|
| `generate_lead` | The form service confirms it received an enquiry. Never on a button tap |
| `drawing_submitted` | The same, when drawings were attached |
| `phone_click`, `whatsapp_click` | A phone or WhatsApp link is tapped. An interest signal, not a lead |

Nothing loads or is recorded until the visitor agrees. Names, contact details, postcodes and file names are never sent.

## Hosting limits
GitHub Pages fixes caching at 10 minutes and cannot send 301 redirects or custom headers. Old addresses use instant refresh pages with a canonical link. `_redirects` and `_headers` hold real 301s, long caching and security headers, ready for Cloudflare Pages or Netlify.

## Permanent (301) redirects
GitHub Pages cannot send a real 301. The old addresses are small pages that forward at once, which Google treats as a permanent move.
`_redirects` holds the same list as true 301s and works as soon as the site is served by Cloudflare Pages or Netlify.
