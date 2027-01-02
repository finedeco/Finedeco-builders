// npm run build    -> live pages in this folder (nothing unapproved)
// npm run staging  -> full preview in dist-staging/ (drafts labelled, noindex, sends nothing)
import fs from 'node:fs';import path from 'node:path';import crypto from 'node:crypto';
import {PurgeCSS} from 'purgecss';import {transform} from 'lightningcss';
import {CONFIG} from './config.mjs';import {SERVICES,AREAS,CASES,TOWNS} from './pages.mjs';import * as T from './templates.mjs';
const O=CONFIG.origin,ST=T.STAGING,OUT=ST?'dist-staging':'.',TODAY='2026-12-28',meta=JSON.parse(fs.readFileSync('src/meta.json')),{esc,SITE:s}=T;
const wr=(f,b)=>{f=path.join(OUT,f);fs.mkdirSync(path.dirname(f),{recursive:true});fs.writeFileSync(f,b)};
if(ST){fs.rmSync(OUT,{recursive:true,force:true});for(const d of['photos','fonts'])fs.cpSync(d,OUT+'/'+d,{recursive:true})}

/* ---------- structured data ---------- */
const BID=O+'/#business',city=n=>({'@type':'City',name:n}),AREA=['London',...new Set(TOWNS.flatMap(t=>t[1]))].map(city);
const business={'@type':'GeneralContractor','@id':BID,name:'Fine Deco Builders',legalName:'Fine Deco Ltd',url:O+'/',logo:O+'/photos/logo.png',image:O+'/photos/nb-aerial.jpg',telephone:'+442037977578',email:s.email,foundingDate:'2018-02-16',identifier:{'@type':'PropertyValue',propertyID:'Companies House',value:'11210778'},address:{'@type':'PostalAddress',streetAddress:'117 Bath Road',addressLocality:'Slough',postalCode:'SL1 3UW',addressCountry:'GB'},areaServed:AREA,openingHoursSpecification:{'@type':'OpeningHoursSpecification',dayOfWeek:['Monday','Tuesday','Wednesday','Thursday','Friday'],opens:'09:00',closes:'18:00'},sameAs:['https://www.instagram.com/finedecogroup/','https://www.facebook.com/FineDecoLTD/',s.reviewUrl]};
const crumbs=l=>({'@type':'BreadcrumbList',itemListElement:[['Home','/'],...l].map(([name,u],i)=>({'@type':'ListItem',position:i+1,name,item:O+u}))});
const svc=(name,u,description,areaServed=AREA)=>({'@type':'Service',name,serviceType:name,description,areaServed,provider:{'@id':BID},url:O+u});
/* The advertised from-prices, with their conditions, for the two services that have one */
const OFFER={extensions:{'@type':'Offer',priceCurrency:'GBP',description:'From £1,100 per square metre including VAT, for extensions over 30 square metres. Customer supplies second-fix items. Subject to specification and site survey.',priceSpecification:{'@type':'UnitPriceSpecification',minPrice:1100,priceCurrency:'GBP',unitCode:'MTK',valueAddedTaxIncluded:true,eligibleQuantity:{'@type':'QuantitativeValue',minValue:30,unitCode:'MTK'}}},conversions:{'@type':'Offer',priceCurrency:'GBP',description:'From £45,000 including VAT for a standard three-bedroom house, with en-suite and second fixes. Subject to property suitability, specification and site survey.',priceSpecification:{'@type':'PriceSpecification',minPrice:45000,priceCurrency:'GBP',valueAddedTaxIncluded:true}}};
const page=(type,u,name,description)=>({'@type':type,'@id':O+u+'#page',url:O+u,name,description,inLanguage:'en-GB',about:{'@id':BID}});

/* ---------- page list ---------- */
const P=[],add=(u,html,m,graph=[],hero)=>P.push({u,html,...m,og:m.og||hero,hero,graph:[business,...graph]});
const m=(u,title,desc)=>({...(meta[u]||{}),...(title?{title,desc}:{})});
add('/',T.home(),m('/'),[{'@type':'WebSite',name:'Fine Deco Builders',url:O+'/',publisher:{'@id':BID}}],'/photos/nb-aerial.jpg');
const better={
 extensions:['House Extensions in Slough and Maidenhead | Fine Deco Builders','Rear, side, wraparound and two-storey extensions in Slough, Maidenhead and London. See the types, the process and what decides the cost. Call 020 3797 7578.'],
 conversions:['Loft Conversions in Slough and Maidenhead | Fine Deco Builders','Rooflight, dormer, hip-to-gable and mansard loft conversions. What fits your roof, how the work runs and what decides the cost. Call 020 3797 7578.'],
 renovations:['House Renovations in Slough and Maidenhead | Fine Deco Builders','Whole-house renovations, kitchens, bathrooms and period homes in Slough, Maidenhead and London, run by one project manager. Call 020 3797 7578.']};
for(const x of T.LIVE_ITEMS.filter(x=>x.kind=='service')){const u=T.PATHS[x.id],mm=m(u,...(better[x.id]||[])),n=SERVICES[x.id]?.h1||x.title;add(u,T.service(x.id),mm,[crumbs([[n,u]]),{...svc(n,u,mm.desc),...(OFFER[x.id]&&CONFIG.approved.pricing?{offers:{...OFFER[x.id],url:O+u+'#cost'}}:{})}],'/'+x.img)}
add('/property-investors/',T.investors(),m('/property-investors/'),[crumbs([['Property investors','/property-investors/']]),svc('Building work for property investors','/property-investors/',meta['/property-investors/'].desc)],'/photos/hmo-loft.jpg');
for(const x of T.LIVE_ITEMS.filter(x=>x.kind=='project')){const u=T.PATHS[x.id],mm=m(u),g=x.gal.map(v=>v.split('|')).filter(v=>!/mp4$/.test(v[0]));add(u,T.project(x.id),mm,[crumbs([['Our projects','/our-projects/'],[x.title,u]]),{...page('WebPage',u,x.title,mm.desc),primaryImageOfPage:{'@type':'ImageObject',contentUrl:O+'/'+g[0][0],caption:g[0][1]}}],'/'+g[0][0])}
add('/our-projects/',T.projects(),m('/our-projects/','Our Building Projects: New Homes, Extensions, HMOs | Fine Deco','See finished work by Fine Deco Builders: eight new houses in Slough, a rear extension, a period renovation, a Harrow HMO conversion and more.'),[crumbs([['Our projects','/our-projects/']]),page('CollectionPage','/our-projects/','Our projects','Finished building work by Fine Deco Builders')]);
for(const a of Object.values(AREAS)){const by=[city(a.name)];add(a.path,T.area(a.name.toLowerCase()),m(a.path,a.title,a.desc),[crumbs([['Areas we cover','/areas/'],[a.name,a.path]]),page('WebPage',a.path,a.h1,a.desc),...['House extensions','Loft conversions','House renovations'].map((n,i)=>({...svc(`${n} in ${a.name}`,a.path,`${n} for homes in ${a.name}, by Fine Deco Builders.`,by),serviceType:n}))],a.name=='Slough'?'/photos/nb-front.jpg':'/photos/kitchen.jpg')}
add('/areas/',T.areaHub(),m('/areas/','Areas We Cover: London, Slough, Uxbridge, Wembley | Fine Deco','Builders covering London and the towns around it: Slough, Maidenhead, Uxbridge, Wembley, Harrow, Windsor, Reading, High Wycombe and Watford.'),[crumbs([['Areas we cover','/areas/']])]);
add('/planning-permission/',T.planningPage(),m('/planning-permission/','Got Planning Permission? Get a Building Quote | Fine Deco','Already have approved plans? Send your drawings to Fine Deco Builders for a written building quote in Slough, Maidenhead or London. Call 020 3797 7578.'),[crumbs([['Planning permission','/planning-permission/']])],'/photos/plot-site.jpg');
add('/about-us/',T.about(),m('/about-us/','About Fine Deco Builders, Slough | Fine Deco Ltd','Who Fine Deco Builders are, how we run a job, our registered company details and customer reviews. Based at 117 Bath Road, Slough. Call 020 3797 7578.'),[crumbs([['About us','/about-us/']]),page('AboutPage','/about-us/','About Fine Deco','About Fine Deco Builders')],'/photos/nb-aerial.jpg');
add('/contact-us/',T.contact(),m('/contact-us/','Contact Fine Deco Builders for a Quote | Slough','Get a written building quote from Fine Deco Builders. Send an enquiry, call 020 3797 7578, WhatsApp us or visit 117 Bath Road, Slough, by appointment.'),[crumbs([['Contact us','/contact-us/']]),page('ContactPage','/contact-us/','Contact Fine Deco Builders','Ask for a building quote')]);
add('/privacy/',T.privacy(),m('/privacy/'),[crumbs([['Privacy policy','/privacy/']])]);

/* ---------- styles and script ---------- */
const js=fs.readFileSync('src/site.js','utf8'),v=crypto.createHash('sha1').update(js).digest('hex').slice(0,8);wr('site.js',js);
const shell='<dialog id="lb"><img><p></p></dialog><div id="toast"></div><p class="ribbon"></p><div id="ck" class="row"><button class="btn ghost"></button></div>';
const [{css}]=await new PurgeCSS().purge({content:[{raw:P.map(p=>p.html).join('')+shell+'<body><main><html>',extension:'html'},{raw:js,extension:'js'}],css:[{raw:fs.readFileSync('src/site.css','utf8')}],safelist:{standard:['builders',/^:/]},fontFace:false});
const min=transform({filename:'site.css',code:Buffer.from(css),minify:true,targets:{safari:14<<16,chrome:90<<16}}).code.toString();

/* ---------- write pages ---------- */
if(CONFIG.ga4Id&&!/^G-[A-Z0-9]{8,12}$/.test(CONFIG.ga4Id))throw Error('ga4Id should look like G-XXXXXXXXXX');
if(CONFIG.adsId&&!/^AW-\d{8,12}$/.test(CONFIG.adsId))throw Error('adsId should look like AW-123456789');
if(CONFIG.adsId&&!Object.values(CONFIG.adsLabels).some(Boolean))throw Error('adsId is set but adsLabels is empty');
const GO=T.ga||T.ads,AD=(a,b)=>T.ads?a:(b||'');
const G=GO?{s:' https://www.googletagmanager.com'+AD(' https://www.googleadservices.com https://googleads.g.doubleclick.net https://www.google.com'),c:' https://*.google-analytics.com https://*.analytics.google.com https://*.googletagmanager.com'+AD(' https://www.googleadservices.com https://googleads.g.doubleclick.net https://pagead2.googlesyndication.com https://www.google.com https://www.google.co.uk'),i:' https://*.google-analytics.com https://*.googletagmanager.com'+AD(' https://googleads.g.doubleclick.net https://www.google.com https://www.google.co.uk https://www.googleadservices.com'),f:AD("; frame-src https://www.googletagmanager.com https://td.doubleclick.net")}:{s:'',c:'',i:'',f:''};
const csp=`default-src 'self'; script-src 'self'${G.s}; style-src 'self' 'unsafe-inline'; font-src 'self'; img-src 'self' data:${G.i}; media-src 'self'; connect-src 'self' https://formspree.io${G.c}; object-src 'none'; base-uri 'self'; form-action 'self'${G.f}`;
const sizes=u=>u=='/'?'100vw':'(max-width:820px) 90vw, 590px';
for(const p of P){const t=esc(p.title.replace(/&amp;/g,'&')),d=esc(p.desc.replace(/&amp;/g,'&').replace(/&#39;/g,"'")),c=O+p.u,og=O+(p.og||'/photos/nb-aerial.jpg'),pre=p.hero&&!/projects\/./.test(p.u);
wr(p.u.slice(1)+'index.html',`<!DOCTYPE html>
<html lang="en-GB"${ST?' data-staging':''}${T.ga?` data-ga="${T.ga}"`:''}${T.ads?` data-ads="${T.ads}" data-ad-labels='${JSON.stringify(T.adLabels)}'`:''}${CONFIG.formId?` data-form="${CONFIG.formId}"`:''}><head><meta charset="utf-8">
<meta http-equiv="Content-Security-Policy" content="${csp}"><meta name="referrer" content="strict-origin-when-cross-origin">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${t}</title>
<meta name="description" content="${d}">${ST?'\n<meta name="robots" content="noindex,nofollow">':''}
<link rel="canonical" href="${c}">
<link rel="preload" as="font" type="font/woff2" href="/fonts/noto-serif-display.woff2" crossorigin>${pre?`\n<link rel="preload" as="image" imagesrcset="${T.set(p.hero)}" imagesizes="${sizes(p.u)}" fetchpriority="high">`:''}
<link rel="icon" href="/photos/r/logo-208.webp" type="image/webp"><link rel="apple-touch-icon" href="/photos/logo.png">
<meta property="og:title" content="${t}"><meta property="og:description" content="${d}"><meta property="og:type" content="website"><meta property="og:site_name" content="Fine Deco Builders"><meta property="og:locale" content="en_GB"><meta property="og:url" content="${c}"><meta property="og:image" content="${og}"><meta name="twitter:card" content="summary_large_image">
<script type="application/ld+json">${JSON.stringify({'@context':'https://schema.org','@graph':p.graph}).replace(/</g,'\\u003c')}</script>
<style>${min}</style></head>
<body>
${T.sprite()}
${ST?'<p class="ribbon">Staging preview, not the live website. Forms here send nothing. Yellow boxes need your approval.</p>':''}<main id="app" class="builders">${p.html}</main>
<dialog id="lb" class="builders" aria-label="Photo"><img src="data:," alt=""><p></p><div class="row"><button data-lb="-1">Previous</button><button data-lb="1">Next</button><button data-lb="0">Close</button></div></dialog>
<div id="toast" role="status" aria-live="polite"></div>${GO?`
<div id="ck" class="builders" role="region" aria-label="Cookies" hidden><p>${T.ga&&T.ads?'Can we use Google Analytics and Google Ads to see which pages and adverts help people?':T.ads?'Can we use Google Ads to see which adverts help people?':'Can we use Google Analytics to see which pages help people?'} ${T.ga&&T.ads?'They set':'It sets'} cookies. The site works the same either way. <a href="/privacy/">Privacy policy</a></p><div class="row"><button class="ghost" data-ck="yes">Yes, that is fine</button><button class="ghost" data-ck="no">No thanks</button></div></div>`:''}
<script src="/site.js?v=${v}" defer></script>
</body></html>
`)}

/* ---------- old addresses ---------- */
export const MOVED={'extension':'/extensions/','rear-extension':'/extensions/','loft-conversion':'/loft-conversions/','renovation':'/renovations/','new-build':'/new-builds/','garage-conversion':'/garage-conversions/','architectural-finesse':'/trades-and-project-management/','portfolio':'/our-projects/','projects':'/our-projects/','areas-we-cover':'/areas/','services':'/#services','reviews':'/#reviews','contact':'/contact-us/','about':'/about-us/','house-extensions':'/extensions/','home-extensions':'/extensions/','slough':'/areas/slough/','maidenhead':'/areas/maidenhead/','wembley':'/areas/wembley/','uxbridge':'/areas/uxbridge/','ruislip':'/areas/ruislip/','ickenham':'/areas/ickenham/','pinner':'/areas/pinner/','builders-in-slough':'/areas/slough/','builders-in-maidenhead':'/areas/maidenhead/'};
for(const[a,b]of Object.entries(MOVED))wr(a+'/index.html',`<!DOCTYPE html><html lang="en-GB"><head><meta charset="utf-8"><title>This page has moved | Fine Deco Builders</title><meta name="viewport" content="width=device-width,initial-scale=1"><link rel="canonical" href="${O}${b.split('#')[0]}"><meta http-equiv="refresh" content="0;url=${b}"></head><body><p><a href="${b}">This page has moved</a></p></body></html>\n`);
wr('404.html',fs.readFileSync('src/404.html','utf8'));
/* Used only if the site moves to Cloudflare Pages or Netlify. GitHub Pages ignores both files. */
wr('_redirects',Object.entries(MOVED).flatMap(([a,b])=>[`/${a} ${b} 301`,`/${a}/ ${b} 301`]).join('\n')+'\n');
wr('_headers',`/*
  Strict-Transport-Security: max-age=31536000
  X-Content-Type-Options: nosniff
  X-Frame-Options: DENY
  Referrer-Policy: strict-origin-when-cross-origin
  Permissions-Policy: camera=(), microphone=(), geolocation=()
/photos/*
  Cache-Control: public, max-age=2592000, stale-while-revalidate=86400
/fonts/*
  Cache-Control: public, max-age=31536000, immutable
/site.js
  Cache-Control: public, max-age=31536000, immutable
`);
wr('robots.txt',ST?'User-agent: *\nDisallow: /\n':`User-agent: *\nAllow: /\n\nSitemap: ${O}/sitemap.xml\n`);
wr('sitemap.xml',`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${P.map(p=>`<url><loc>${O}${p.u}</loc><lastmod>${TODAY}</lastmod></url>`).join('\n')}\n</urlset>\n`);
console.log(`${ST?'Staging':'Live'} build: ${P.length} pages, ${Object.keys(MOVED).length} moved addresses, CSS ${(min.length/1024).toFixed(1)} KB`);
