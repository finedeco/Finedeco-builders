// npm run check -> checks links, metadata, canonicals, structured data and drafts in the live build
import fs from 'node:fs';import path from 'node:path';
const root=process.argv[2]||'.',O='https://finedecoltd.co.uk',bad=[],T={},D={};
const loc=[...fs.readFileSync(root+'/sitemap.xml','utf8').matchAll(/<loc>([^<]+)/g)].map(m=>m[1].replace(O,''));
const file=u=>path.join(root,u.split(/[?#]/)[0].endsWith('/')?u.split(/[?#]/)[0]+'index.html':u.split(/[?#]/)[0]);
let links=0,imgs=0;
for(const u of loc){const h=fs.readFileSync(file(u),'utf8'),one=(re,n)=>{const l=[...h.matchAll(re)];if(l.length!=1)bad.push(`${u}: ${l.length} × ${n}`);return l[0]?.[1]||''};
 const t=one(/<title>([^<]*)/g,'title').replace(/&amp;/g,'&'),d=one(/name="description" content="([^"]*)/g,'description'),c=one(/rel="canonical" href="([^"]*)/g,'canonical');one(/<h1[^>]*>([^<]*)/g,'h1');
 if(c!=O+u)bad.push(u+': canonical '+c);if(T[t])bad.push(u+': same title as '+T[t]);T[t]=u;if(D[d])bad.push(u+': same description as '+D[d]);D[d]=u;
 if(t.length>75)bad.push(`${u}: title ${t.length} characters`);if(d.length>165||d.length<70)bad.push(`${u}: description ${d.length} characters`);
 for(const m of h.matchAll(/ld\+json">(.*?)<\/script>/gs)){const g=JSON.parse(m[1])['@graph'];if(!g.some(x=>x['@type']=='GeneralContractor'))bad.push(u+': no business data')}
 if(root=='.'&&/class="draft"|data-staging|noindex|class="ribbon"/.test(h))bad.push(u+': unapproved draft in the live build');
 for(const m of h.matchAll(/(?:href|src|poster)="(\/[^"]*|#[^"]*)"/g)){links++;const v=m[1],[p,a]=v.split('#'),f=p?file(p):file(u);if(!fs.existsSync(f)){bad.push(u+': broken '+v);continue}if(a&&!v.startsWith('#i-')&&!new RegExp(`id="${a}"`).test(fs.readFileSync(f,'utf8')))bad.push(u+': no #'+a+' on '+(p||u))}
 for(const m of h.matchAll(/srcset="([^"]*)/g))for(const x of m[1].split(', ')){imgs++;if(!fs.existsSync(path.join(root,x.split(' ')[0])))bad.push(u+': missing '+x)}
 for(const m of h.matchAll(/<img (?![^>]*src="data:)[^>]*>/g)){if(!/width="\d+" height="\d+"/.test(m[0]))bad.push(u+': image without size');if(!/ alt="/.test(m[0]))bad.push(u+': image without alt')}}
console.log(`${loc.length} pages, ${links} links, ${imgs} image files checked. ${bad.length?bad.length+' problems:':'No problems.'}`);bad.forEach(b=>console.log(' - '+b));process.exitCode=bad.length?1:0;
