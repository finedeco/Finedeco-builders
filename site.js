/* Fine Deco Builders: the pages are complete without this file. It adds the slideshow, photo viewer, form and tracking. */
{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)],D=document.documentElement.dataset;
const STAGING='staging'in D,GA=D.ga||'',ADS=D.ads||'',LAB=JSON.parse(D.adLabels||'{}'),TAG=GA||ADS,FORM=D.form||'',calm=matchMedia('(prefers-reduced-motion:reduce)');

/* links shared before December 2026 used #builders-extensions and similar */
const OLD={newbuilds:'/new-builds/',renovations:'/renovations/',extensions:'/extensions/',conversions:'/loft-conversions/',garages:'/garage-conversions/',team:'/trades-and-project-management/',investors:'/property-investors/',job1:'/projects/eight-new-build-houses-slough/',job3:'/projects/rear-extension-kitchen-dining-room/',job4:'/projects/period-home-renovation/',job7:'/projects/hmo-conversion-harrow/',job2:'/projects/detached-new-build-house/',job8:'/projects/dark-marble-bathroom/',job6:'/projects/fitted-media-walls/'};
const old=()=>{const p=OLD[location.hash.replace('#builders-','')];if(p&&location.hash.startsWith('#builders-'))location.replace(p)};old();addEventListener('hashchange',old);

let tt;const toast=m=>{const t=$('#toast');t.textContent=m;t.style.display='flex';clearTimeout(tt);tt=setTimeout(()=>t.style.display='none',4500)};

/* ---------- consent and tracking ---------- */
/* A yes given for analytics alone does not cover adverts, so adding Ads asks again */
const KEY=ADS?'fd-analytics-ads':'fd-analytics';const saved=()=>{try{return localStorage.getItem(KEY)}catch{return null}};let agreed=saved()=='yes',loaded=false;
const load=()=>{if(loaded||!TAG)return;loaded=true;window.dataLayer=window.dataLayer||[];window.gtag=function(){dataLayer.push(arguments)};
 gtag('consent','default',{analytics_storage:GA?'granted':'denied',ad_storage:ADS?'granted':'denied',ad_user_data:ADS?'granted':'denied',ad_personalization:'denied'});gtag('js',new Date());if(GA)gtag('config',GA,{allow_google_signals:false,allow_ad_personalization_signals:false});if(ADS)gtag('config',ADS,{allow_ad_personalization_signals:false});
 if(STAGING)return;const s=document.createElement('script');s.async=true;s.src='https://www.googletagmanager.com/gtag/js?id='+encodeURIComponent(TAG);document.head.append(s)};
/* Never pass names, contact details or file names here */
const CONV={generate_lead:'lead',phone_click:'phone',whatsapp_click:'whatsapp'};
const track=(n,p={})=>{if(!TAG||!agreed)return;load();if(GA)gtag('event',n,{...p,send_to:GA});const l=LAB[CONV[n]];if(ADS&&l)gtag('event','conversion',{send_to:ADS+'/'+l});if(STAGING)toast('Test only. Would record: '+n)};
const choose=v=>{const was=agreed;agreed=v;try{localStorage.setItem(KEY,v?'yes':'no')}catch{}$('#ck').hidden=true;if(v)load();else if(was)try{if(GA)window['ga-disable-'+GA]=true;if(ADS)gtag('consent','update',{ad_storage:'denied',ad_user_data:'denied',analytics_storage:'denied'});for(const c of document.cookie.split(';')){const n=c.split('=')[0].trim();if(/^_(ga|gcl)/.test(n))for(const d of['','; domain='+location.hostname,'; domain=.'+location.hostname])document.cookie=n+'=; Max-Age=0; path=/'+d}}catch{}};
if(TAG){if(agreed)load();else if(!saved())$('#ck').hidden=false}
document.addEventListener('click',e=>{const a=e.target.closest('a[href]'),b=e.target.closest('button');
 if(b?.dataset.ck)return choose(b.dataset.ck=='yes');
 if(b&&'cookies'in b.dataset){$('#ck').hidden=false;$('#ck button').focus();return}
 if(!a)return;const h=a.getAttribute('href'),where={link_page:location.pathname};
 if(h.startsWith('tel:'))track('phone_click',where);else if(/^https:\/\/wa\.me\//.test(h))track('whatsapp_click',where)});

const get=m=>{if(m.dataset.src){m.srcset=m.dataset.srcset;m.src=m.dataset.src;delete m.dataset.src;delete m.dataset.srcset}};

/* ---------- slideshow ---------- */
const show=$('.show');if(show){const im=$$(':scope>img',show),dots=$$('[data-dot]',show),cap=$('.cap',show),n=im.length;let at=0,paused=false,last=Date.now(),px=null;
 const go=i=>{at=(i+n)%n;last=Date.now();get(im[at]);get(im[(at+1)%n]);im.forEach((m,j)=>{m.classList.toggle('on',j==at);j==at?m.removeAttribute('aria-hidden'):m.setAttribute('aria-hidden','true')});dots.forEach((d,j)=>j==at?d.setAttribute('aria-current','true'):d.removeAttribute('aria-current'));cap.textContent=im[at].dataset.t;cap.href=im[at].dataset.h};
 setInterval(()=>{if(paused||calm.matches||document.hidden||show.matches(':hover')||$(':focus-visible',show)||Date.now()-last<5000||show.getBoundingClientRect().bottom<0)return;const nx=im[(at+1)%n];if(nx.dataset.src){get(nx);last=Date.now()-3500;return}go(at+1)},500);
 show.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;if(d.slide)go(at+ +d.slide);else if(d.dot)go(+d.dot);else if('pause'in d){paused=!paused;b.textContent=paused?'▶':'❚❚';b.setAttribute('aria-label',(paused?'Play':'Pause')+' slideshow')}});
 show.addEventListener('pointerdown',e=>px=e.clientX);show.addEventListener('pointerup',e=>{if(px!=null&&Math.abs(e.clientX-px)>45)go(at+(e.clientX<px?1:-1));px=null});
 show.addEventListener('keydown',e=>{if(/^Arrow(Left|Right)$/.test(e.key))go(at+(e.key=='ArrowRight'?1:-1))})}

/* ---------- photo viewer ---------- */
const lb=$('#lb'),V={l:[],i:0,at(i){V.i=(i+V.l.length)%V.l.length;const m=V.l[V.i],t=$('img',lb);t.srcset=m.srcset;t.sizes='96vw';t.src=m.src;t.alt=m.alt;$('p',lb).textContent=`${m.alt} (${V.i+1} of ${V.l.length})`;$$('[data-lb="1"],[data-lb="-1"]',lb).forEach(b=>b.hidden=V.l.length<2)}};
lb.addEventListener('click',e=>{const b=e.target.closest('button');if(!b){if(e.target==lb)lb.close();return}b.dataset.lb=='0'?lb.close():V.at(V.i+ +b.dataset.lb)});
lb.addEventListener('keydown',e=>{if(e.key=='ArrowRight')V.at(V.i+1);if(e.key=='ArrowLeft')V.at(V.i-1)});
const open=(l,i)=>{V.l=l;V.at(i);lb.showModal()};

/* ---------- moving strip ---------- */
const run=$('.run');if(run){const real=$$('img',run);
 for(const f of $$('figure',run)){const c=f.cloneNode(true);c.setAttribute('aria-hidden','true');$$('a,button',c).forEach(x=>x.tabIndex=-1);$('img',c).alt='';run.append(c)}
 const near=new IntersectionObserver(l=>l.forEach(e=>{if(e.isIntersecting){get(e.target);near.unobserve(e.target)}}),{root:run,rootMargin:'0px 500px'});$$('img[data-src]',run).forEach(m=>near.observe(m));
 run.addEventListener('click',e=>{const b=e.target.closest('[data-quick]');if(b)open(real.map(m=>(get(m),m)),+b.dataset.quick)});
 let hold=0,pos=0,was=0,raf=0;const wait=ms=>hold=Date.now()+ms;run.addEventListener('pointerdown',()=>wait(4000));run.addEventListener('touchmove',()=>wait(4000),{passive:true});run.addEventListener('wheel',e=>{if(e.deltaX)wait(3000)},{passive:true});
 const tick=n=>{raf=requestAnimationFrame(tick);const dt=Math.min(50,n-was);was=n;if(calm.matches)return;const half=run.scrollWidth/2;if(Date.now()<hold||(run.matches(':hover')&&matchMedia('(hover:hover)').matches)||$(':focus-visible',run)||lb.open){pos=run.scrollLeft;return}if(Math.abs(run.scrollLeft-pos)>2)pos=run.scrollLeft;pos+=dt*.04;if(pos>=half)pos-=half;run.scrollLeft=pos};
 new IntersectionObserver(([e])=>{cancelAnimationFrame(raf);if(e.isIntersecting)raf=requestAnimationFrame(tick)}).observe(run)}

/* ---------- small parts ---------- */
$('#ba')?.addEventListener('input',e=>e.target.parentNode.style.setProperty('--x',e.target.value+'%'));
document.addEventListener('click',e=>{const t=e.target.closest('button'),d=t?.dataset||{};
 if(d.ph)open($$('.ph img'),+d.ph);
 if(d.step){$$('[data-step]').forEach(b=>b.setAttribute('aria-pressed',b==t));$$('.panel').forEach((p,i)=>p.hidden=i!=d.step)}
 if('cat'in d){$$('[data-cat]').forEach(b=>b.setAttribute('aria-pressed',b==t));$$('#work [data-c]').forEach(c=>c.hidden=!!d.cat&&c.dataset.c!=d.cat)}
 $$('.dd[open]').forEach(x=>{if(!x.contains(e.target)||e.target.closest('.dd a'))x.open=false})});
document.addEventListener('keydown',e=>{if(e.key=='Escape')$$('.dd[open]').forEach(d=>d.open=false)});
if(!calm.matches)document.documentElement.style.scrollBehavior='smooth';

/* ---------- enquiry form ---------- */
const MB=1048576,MAX={n:5,each:10*MB,all:20*MB},f=$('[data-enq]');
if(f){const pick=$('#q-files',f),err=$('#q-files-err',f),list=$('#q-files-list',f);let files=[],checking=Promise.resolve();
 /* the first bytes must match the file ending, so a renamed file is refused */
 const real=async x=>{const b=new Uint8Array(await x.slice(0,1024).arrayBuffer()),e=x.name.split('.').pop().toLowerCase(),is=(...v)=>v.every((q,i)=>b[i]==q);
  if(e=='pdf')return new TextDecoder('latin1').decode(b).includes('%PDF-');if(e=='png')return is(0x89,0x50,0x4e,0x47);if(e=='jpg'||e=='jpeg')return is(0xff,0xd8,0xff);return false};
 const draw=()=>{list.replaceChildren(...files.map((x,i)=>{const li=document.createElement('li'),b=document.createElement('button');li.textContent=`${x.name} (${(x.size/MB).toFixed(1)} MB)`;b.type='button';b.className='ghost';b.textContent='Remove';b.setAttribute('aria-label','Remove '+x.name);b.onclick=()=>{files.splice(i,1);draw();err.textContent='';pick.focus()};li.append(b);return li}))};
 const add=async l=>{let m='';for(const x of l){if(files.length>=MAX.n){m=`You can add up to ${MAX.n} files. Send the rest by email.`;break}
   if(!x.size||!await real(x))m=`${x.name} is not a PDF, JPG or PNG we can open. Save it as a PDF and try again.`;else if(x.size>MAX.each)m=`${x.name} is over 10 MB. Email it to us instead.`;else if(files.reduce((a,y)=>a+y.size,x.size)>MAX.all)m='Those files come to more than 20 MB. Send the rest by email.';else if(!files.some(y=>y.name==x.name&&y.size==x.size))files.push(x)}
  err.textContent=m;draw()};
 pick?.addEventListener('change',()=>{const l=[...pick.files];pick.value='';checking=checking.then(()=>add(l))});
 f.addEventListener('submit',async e=>{e.preventDefault();const v=n=>($('#q-'+n,f)?.value||'').trim(),b=$('button:not([type])',f);if(v('trap'))return;b.disabled=true;await checking;
  const q={name:v('name'),phone:v('phone'),email:v('email'),service:v('service'),postcode:v('postcode').toUpperCase(),start:v('start'),message:v('message')};
  const T=$('#contact a[href^="tel:"]'),tel=T.getAttribute('href'),num=T.textContent,mail=$('#contact a[href^="mailto:"]').textContent,wa=$('#contact a[href^="https://wa.me/"]').getAttribute('href').split('?')[0];
  const show=(h,...p)=>{f.replaceChildren();const t=document.createElement('h3');t.textContent=h;t.tabIndex=-1;f.append(t,...p);t.focus()},P=(s,c)=>{const p=document.createElement('p');p.textContent=s;if(c)p.className=c;return p},A=(s,h,c)=>{const a=document.createElement('a');a.textContent=s;a.href=h;if(c)a.className=c;if(/^https/.test(h)){a.target='_blank';a.rel='noopener'}return a};
  const call=()=>{const p=P('Need us sooner? Call ');p.append(A(num,tel),'.');return p};
  const done=()=>{track('generate_lead',{form_page:location.pathname,service:q.service,with_drawings:files.length?'yes':'no'});if(files.length)track('drawing_submitted',{form_page:location.pathname,file_count:files.length})};
  /* staging never sends anything */
  if(STAGING&&!FORM.startsWith('test:')){done();return show('Test only: nothing was sent',P(`On the live site this would say: “Thank you, ${q.name.split(' ')[0]}. We have your enquiry.”${files.length?` ${files.length} drawing${files.length>1?'s':''} would go with it.`:''}`))}
  if(FORM){b.textContent='Sending';try{const d=new FormData();for(const[k,x]of Object.entries(q))if(x)d.append(k,x);d.append('page',location.pathname);d.append('_subject',`Website enquiry: ${q.service}${q.postcode?', '+q.postcode:''}`);files.forEach(x=>d.append('drawings',x,x.name));
    const r=await fetch(FORM.startsWith('test:')?FORM.slice(5):'https://formspree.io/f/'+FORM,{method:'POST',headers:{Accept:'application/json'},body:d,signal:AbortSignal.timeout?.(files.length?60000:15000)});if(!r.ok)throw 0;done();
    return show(`Thank you, ${q.name.split(' ')[0]}. We have your enquiry.`,P('We will get back to you during opening hours: weekdays, 9am to 6pm.'),call())}catch{}}
  const txt=`New enquiry from the website\nName: ${q.name}\nPhone: ${q.phone}${q.email?`\nEmail: ${q.email}`:''}\nNeeds: ${q.service}\nPostcode: ${q.postcode||'-'}\nStart: ${q.start}${q.message?`\n\n${q.message}`:''}`,row=document.createElement('div');row.className='row';
  row.append(A('Send on WhatsApp',`${wa}?text=${encodeURIComponent(txt)}`,'btn'),A('Send by email',`mailto:${mail}?subject=${encodeURIComponent('Website enquiry: '+q.service)}&body=${encodeURIComponent(txt)}`,'btn ghost'));
  const or=P('Or call us on ','small');or.append(A(num,tel),'.');
  show('One more tap to send it',P(`${FORM?'We could not send that from here.':'Your enquiry has not reached us yet.'} Choose WhatsApp or email and press send. Your details are filled in for you.${files.length?' Please attach your drawings again before you send.':''}`),row,or)})}
}
