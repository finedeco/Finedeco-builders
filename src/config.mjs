// Switches and facts that need the owner's say-so.
// Anything false or empty stays OFF the live build. The staging build shows it with a "Draft" label.
export const CONFIG={
  origin:'https://finedecoltd.co.uk',
  // Formspree form ID (the part after /f/). Empty = visitors finish by WhatsApp or email.
  formId:'',
  // Turn on only when the Formspree plan accepts files AND its server-side file rules are set. See README.
  uploads:false,
  // GA4 Measurement ID, e.g. G-XXXXXXXXXX. Empty = no Google code, no cookies, no banner.
  ga4Id:'',
  approved:{
    pricing:true,    // from-prices, what they include, and VAT treatment (owner confirmed 28 Dec 2026)
    director:true,    // director's section on the About page (owner approved 28 Dec 2026)
    ongoing:true     // jobs in progress, from the owner's Instagram posts (he asked for these 28 Dec 2026)
  }
};
export const FILES={max:5,each:10,total:20,types:'.pdf,.jpg,.jpeg,.png',say:'PDF, JPG or PNG. Up to 5 files, 10 MB each and 20 MB in total.'};
