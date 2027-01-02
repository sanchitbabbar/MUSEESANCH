(() => {
// Artwork deep links open their existing detail view without an entry interruption.
if(!/\/artworks(?:\.html)?$/.test(location.pathname))return;
const grid=document.getElementById('artwork-grid');if(!grid)return;
document.documentElement.classList.add('collection-pending');
const entryStage=document.createElement('section');entryStage.className='collection-entry-stage';
const collectionHeader=document.getElementById('collection');collectionHeader.before(entryStage);
const scrollLink=document.querySelector('.prologue-scroll');
const reducedMotion=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;
let scrollFrame=0,cancelGlide=()=>{};
function glideTo(element){
 cancelGlide();
 const root=document.documentElement,previousScroll=root.style.scrollBehavior;root.style.scrollBehavior='auto';
 if(reducedMotion()){try{element.scrollIntoView({behavior:'auto'});}finally{root.style.scrollBehavior=previousScroll;}return Promise.resolve(true);}
 const start=scrollY,end=start+element.getBoundingClientRect().top;
 return new Promise(resolve=>{
  const began=performance.now(),duration=3000;
  const cleanup=()=>{root.style.scrollBehavior=previousScroll;removeEventListener('wheel',cancel);removeEventListener('touchstart',cancel);removeEventListener('keydown',cancel);cancelGlide=()=>{};};
  const cancel=()=>{cancelAnimationFrame(scrollFrame);cleanup();resolve(false);};cancelGlide=cancel;
  addEventListener('wheel',cancel,{passive:true});addEventListener('touchstart',cancel,{passive:true});addEventListener('keydown',cancel);
  function step(now){const t=Math.min(1,(now-began)/duration),e=t*t*t*(t*(t*6-15)+10);scrollTo({top:start+(end-start)*e,behavior:'auto'});if(t<1)scrollFrame=requestAnimationFrame(step);else{cleanup();resolve(true);}}
  scrollFrame=requestAnimationFrame(step);
 });
}
// CSS curtains return to a fully visible base state even if an animation is interrupted.
async function curtain(element,frames,options){
 await window.museeMotion.animate(element,frames,Math.min(options.duration,850));
 return ()=>{};
}
function dissolveIn(){curtain(sheet,[{opacity:.45},{opacity:1}],{duration:1600}).then(clear=>clear());}

scrollLink?.addEventListener('click',event=>{event.preventDefault();glideTo(document.documentElement.classList.contains('collection-pending')?entryStage:collectionHeader);});
const acquisitionWorks=[...['Celle qui se connaît','Deepa'].map(title=>({...designs.find(item=>item.title===title),dimensions:'50 × 32.5 cm',minimumProposal:title==='Celle qui se connaît'?1600000:1000000})),{"minimumProposal": 1000000, "dimensions": "28 × 21.5 cm", "title": "Instar", "year": "2025", "descriptionEn": "Present now in this moment—breathing, vulnerable, efflorescing like a flower, sharing life... Is what is shared felt deep within, yet what makes a sudden fog appear, luring towards past or future to compare or define? Does yielding to that sway mean crushing the blossoming rose right in front, or admiring a fallen leaf which is not even here? The curiosity in the source remains open, continuing for the feminine to be.", "descriptionFr": "Présente ici, en cet instant—respirante, vulnérable, s’épanouissant comme une fleur, offrant la vie… Ce qui est partagé est-il ressenti au plus profond, et pourtant, qu’est-ce qui fait apparaître une brume soudaine, attirant vers le passé ou l’avenir pour comparer ou définir ? Glisser dans ce penchant signifie-t-il écraser la rose en fleur juste devant soi, ou admirer une feuille morte qui n’est même pas là ? Demeure au cœur la curiosité ouverte, pour que le féminin continue d’être.", "image": "/images/auctions/instar-original.webp"},{...designs.find(item=>item.title==='Murmure des Pétales'),image:'/images/auctions/murmure-des-petales-original.webp?v=f8351c417791',minimumProposal:1600000,dimensions:'28 × 21.5 cm'},{...designs.find(item=>item.title==='La première onde'),image:'/images/auctions/la-premiere-onde-original.webp',minimumProposal:1600000,dimensions:'28 × 21.5 cm'},{...designs.find(item=>item.id==='la-ou-lon-arrive'),image:'./images/auctions/la-ou-lon-arrive-original.webp',minimumProposal:1600000,dimensions:'42 × 59.4 cm',technique:'Mixed media sur papier',techniqueEn:'Mixed media on paper'},{...designs.find(item=>item.id==='au-fil-de-ses-moi'),image:'./images/auctions/au-fil-de-ses-moi-original.webp',minimumProposal:80000,dimensions:'59.4 × 42 cm',technique:'Mixed media sur papier',techniqueEn:'Mixed media on paper'},{...designs.find(item=>item.id==='lombre-de-la-rose'),image:'./images/auctions/lombre-de-la-rose-original-no-logo.webp',previewImage:'./images/auctions/lombre-de-la-rose-preview-no-logo.webp',minimumProposal:20000,dimensions:'28 × 21.5 cm',technique:'Mixed media sur papier',techniqueEn:'Mixed media on paper'},{...designs.find(item=>item.id==='deesse-suave'),year:'2026',image:'./images/auctions/deesse-suave-original-no-logo.webp',previewImage:'./images/auctions/deesse-suave-preview-no-logo.webp',minimumProposal:60000,dimensions:'42 × 59.4 cm',technique:'Mixed media sur papier',techniqueEn:'Mixed media on paper'},{...designs.find(item=>item.id==='locean-de-sanch'),year:'2026',image:'./images/auctions/au-coeur-de-son-ocean-original-no-logo.webp',previewImage:'./images/auctions/au-coeur-de-son-ocean-preview-no-logo.webp',minimumProposal:300000,dimensions:'42 × 59.4 cm',technique:'Mixed media sur papier',techniqueEn:'Mixed media on paper'},{...designs.find(item=>item.id==='le-songe-oublie'),image:'./images/auctions/le-songe-oublie-original-no-logo.webp',previewImage:'./images/auctions/le-songe-oublie-preview-no-logo.webp',minimumProposal:300000,dimensions:'28 × 21.5 cm',technique:'Mixed media sur papier',techniqueEn:'Mixed media on paper'},{...designs.find(item=>item.id==='4'),image:'./images/auctions/londe-interieure-original-no-logo.webp',previewImage:'./images/auctions/londe-interieure-preview-no-logo.webp',minimumProposal:40000,dimensions:'28 × 21.5 cm',technique:'Mixed media sur papier',techniqueEn:'Mixed media on paper'},{...designs.find(item=>item.id==='leden'),image:'./images/auctions/leden-original-no-logo.webp',previewImage:'./images/auctions/leden-preview-no-logo.webp',minimumProposal:1600000,dimensions:'28 × 21.5 cm',technique:'Mixed media sur papier',techniqueEn:'Mixed media on paper'},{...designs.find(item=>item.id==='celle-qui-est'),image:'./images/auctions/celle-qui-est-original-no-logo.webp',previewImage:'./images/auctions/celle-qui-est-preview-no-logo.webp',minimumProposal:80000,dimensions:'42 × 59.4 cm',technique:'Mixed media sur papier',techniqueEn:'Mixed media on paper'},{...designs.find(item=>item.id==='insolence-divine'),image:'./images/auctions/insolence-divine-original-no-logo.webp',previewImage:'./images/auctions/insolence-divine-preview-no-logo.webp',minimumProposal:150000,dimensions:'42 × 59.4 cm',technique:'Mixed media sur papier',techniqueEn:'Mixed media on paper'}];if(acquisitionWorks.some(work=>!work))return;let work=acquisitionWorks[0];
const dialog=document.createElement('dialog');dialog.className='collection-choice';dialog.dataset.view='choices';dialog.setAttribute('aria-label','Choisir une collection');
dialog.innerHTML=`<div class="choice-atmosphere" aria-hidden="true"><div class="prologue-art prologue-art-left"><img src="./images/art-prints/leden.webp" alt="" width="500" height="700"></div><div class="prologue-art prologue-art-right"><img src="./images/art-prints/murmure-des-petales-final-signed.webp" alt="" width="500" height="700"></div><div class="choice-atmosphere-veil"></div></div><button type="button" class="choice-back"></button><button type="button" class="choice-scroll-up"><span aria-hidden="true"></span><small>Scroll</small></button><div class="collection-choice-options"><button type="button" data-editions></button><span class="collection-choice-rule" aria-hidden="true"></span><button type="button" data-originals></button></div><section class="choice-auction-preview" hidden><button type="button" class="choice-attend"><span data-upcoming></span><span class="choice-preview-title"></span><span data-attend></span></button></section><section class="choice-original" hidden><figure><img src="./images/auctions/celle-qui-se-connait-preview.webp" alt="Celle qui se connaît" width="1148" height="1800" loading="lazy" decoding="async"></figure><div><p class="choice-auction-label"></p><h2></h2><p class="choice-year">2025</p><p class="choice-medium"><span data-original-work style="display:block"></span><span data-medium></span><span class="choice-provenance"></span><span class="choice-authenticity"></span></p><p class="choice-proposal"></p><p class="choice-poetry"></p><button type="button" class="choice-interest"></button></div></section><section class="choice-form-view" hidden><p class="choice-auction-label"></p><h2>Celle qui se connaît</h2><form action="https://formspree.io/f/mrpgkojw" method="POST"><label><span data-label="name"></span><input name="name" autocomplete="name" maxlength="150" required></label><label><span data-label="email"></span><input type="email" name="email" autocomplete="email" maxlength="254" required></label><label><span data-label="message"></span><textarea name="message" rows="4" maxlength="5000" required></textarea></label><p class="choice-privacy"></p><button type="submit" class="choice-submit"></button></form><p class="choice-status" role="status" aria-live="polite"></p></section>`;
// Keep content and footer in one uninterrupted scroll surface.
const sheet=document.createElement('div');sheet.className='choice-sheet';
[...dialog.children].filter(element=>!element.classList.contains('choice-atmosphere')).forEach(element=>sheet.append(element));
dialog.append(sheet);
const printNotice=document.createElement('section');
printNotice.className='choice-print-notice';
printNotice.hidden=true;
printNotice.innerHTML=`
 <div class="choice-framing-preview"><video muted loop playsinline preload="auto"></video></div>
 <div class="choice-print-copy">
  <h2></h2>
  <p></p>
  <p class="choice-print-note"></p>
  <button type="button" class="choice-print-continue"></button>
 </div>`;
const printClose=document.createElement('button');
printClose.type='button';
printClose.className='choice-close';
printClose.textContent='×';
printClose.hidden=true;
printClose.onclick=()=>showView('choices');
sheet.append(printClose,printNotice);
const framingVideo=printNotice.querySelector('video');
const printContinue=printNotice.querySelector('.choice-print-continue');
const printCopy={
 fr:{title:'Œuvres d’art',paper:"Œuvres originales, reproduites avec une fidélité exceptionnelle sur papier d’art de qualité musée, préservant leur profondeur, leurs détails et leurs couleurs.",note:"Les œuvres sont vendues sans cadre. Un encadrement professionnel d'archives est recommandé pour une conservation et une mise en valeur optimales.",continue:'Voir la Collection',video:'Encadrement d’une édition d’art'},
 en:{title:'Artworks',paper:'Original works, reproduced with exceptional fidelity on museum-grade archival paper, preserving their depth, detail, and colour.',note:'Note: Prints are sold unframed. Professional archival framing is recommended for optimal preservation and display.',continue:'View Collection',video:'Framing a fine art edition'}
};
function translatePrintNotice(){
 const c=printCopy[lang()];
 printClose.setAttribute('aria-label',copy[lang()].close);
 printNotice.querySelector('h2').textContent=c.title;
 printNotice.querySelector('p').textContent=c.paper;
 printNotice.querySelector('.choice-print-note').textContent=c.note;
 printContinue.textContent=c.continue;
 framingVideo.setAttribute('aria-label',c.video);
}
function preloadFramingVideo(){
 if(framingVideo.firstElementChild)return;
 for(const format of ['webm','mp4']){
  const source=document.createElement('source');
  source.src='./images/art-prints/encadrement-preview.'+format;
  source.type='video/'+format;
  framingVideo.append(source);
 }
 framingVideo.load();
}
function showFramingVideo(){
 preloadFramingVideo();
 framingVideo.muted=true;
 void framingVideo.play().catch(()=>{});
}
const collectionFooter=document.querySelector('body > footer').cloneNode(true);
collectionFooter.classList.add('choice-footer');
collectionFooter.querySelector('.musee-cookie-reopen')?.addEventListener('click',()=>{const banner=document.querySelector('.musee-cookie-banner');if(banner)dialog.append(banner);document.querySelector('body > footer .musee-cookie-reopen')?.click();});
dialog.append(collectionFooter);
const languageSwitch=document.createElement('button');languageSwitch.type='button';languageSwitch.className='choice-language';languageSwitch.textContent='EN / FR';languageSwitch.setAttribute('aria-label','Choose language / Choisir la langue');languageSwitch.onclick=()=>document.querySelector('.language-choice').showModal();dialog.append(languageSwitch);
entryStage.append(dialog);
const preview=dialog.querySelector('.choice-auction-preview');
const originalInvitation=preview.querySelector('.choice-attend');
acquisitionWorks.slice(1).forEach(()=>preview.append(originalInvitation.cloneNode(true)));
const acquisitionHeading=document.createElement('p');acquisitionHeading.className='choice-acquisition-heading';acquisitionHeading.textContent='Acquisition';preview.prepend(acquisitionHeading);
const invitationList=document.createElement('div');invitationList.className='choice-invitation-scroll';invitationList.setAttribute('role','group');
preview.querySelectorAll('.choice-attend').forEach((button,index)=>{button.dataset.originalIndex=String(index);invitationList.append(button);});preview.append(invitationList);
const moreOriginals=document.createElement('button');moreOriginals.type='button';moreOriginals.className='choice-more-originals';moreOriginals.innerHTML='<span class="originals-scroll-light" aria-hidden="true"></span>';preview.append(moreOriginals);
function updateOriginalsHint(){const more=invitationList.scrollHeight-invitationList.clientHeight-invitationList.scrollTop>5;invitationList.dataset.more=String(more);moreOriginals.dataset.visible=String(more);moreOriginals.tabIndex=more?0:-1;moreOriginals.setAttribute('aria-hidden',String(!more));}
invitationList.addEventListener('scroll',updateOriginalsHint,{passive:true});new ResizeObserver(updateOriginalsHint).observe(invitationList);
moreOriginals.onclick=()=>invitationList.scrollBy({top:180,behavior:'smooth'});

preview.querySelectorAll('.choice-attend').forEach((button,index)=>button.onclick=()=>{if(changingView)return;work=acquisitionWorks[index];resetOriginalRequest();showView('original');});
preview.querySelectorAll('.choice-attend').forEach(button=>{const warm=()=>warmOriginalImage(Number(button.dataset.originalIndex));for(const event of ['pointerenter','focus','touchstart'])button.addEventListener(event,warm,{passive:true});});
[...invitationList.children].sort((a,b)=>acquisitionWorks[Number(a.dataset.originalIndex)].minimumProposal-acquisitionWorks[Number(b.dataset.originalIndex)].minimumProposal).forEach(button=>invitationList.append(button));
const options=dialog.querySelector('.collection-choice-options'),original=dialog.querySelector('.choice-original'),formView=dialog.querySelector('.choice-form-view'),form=dialog.querySelector('form'),status=dialog.querySelector('.choice-status'),submit=dialog.querySelector('.choice-submit');
let requestRevision=0;
function resetOriginalRequest(){
 requestRevision++;pending=false;sent=false;failed=false;
 form.reset();form.hidden=false;submit.disabled=false;
}
let returningIntro=false;
let view='choices',shown=false,pending=false,sent=false,failed=false,previousOverflow='',returnFocus;
const lang=()=>document.documentElement.lang==='en'?'en':'fr';
const copy={fr:{back:'← Retour',close:'Fermer',label:'Choisir une collection',editions:'Éditions d’Art',originals:'Œuvres Originales',auction:'Acquisition · Œuvre originale',interest:'Exprimer mon intérêt',name:'Nom complet',email:'Adresse e-mail',message:'Votre intérêt et votre proposition',submit:'ENVOYER MA DEMANDE',sending:'ENVOI…',defaultMessage:'Je souhaite manifester mon intérêt pour l’acquisition de « Celle qui se connaît » et vous soumettre la proposition suivante : [montant] EUR.',privacy:'Vos coordonnées sont transmises via Formspree pour répondre à votre demande.',policy:'Confidentialité',success:'Votre message a bien été envoyé. Nous vous recontacterons au sujet de votre proposition d’acquisition.',error:'Votre demande n’a pas pu être confirmée. Veuillez réessayer.'},en:{back:'← Back',close:'Close',label:'Choose a collection',editions:'Fine Art Editions',originals:'Originals',auction:'Acquisition · Original artwork',interest:'Express interest',name:'Full Name',email:'Email Address',message:'Your interest and proposed offer',submit:'PLACE YOUR REQUEST',sending:'SENDING…',defaultMessage:'I wish to express my interest in acquiring “Celle qui se connaît” and submit the following offer for your consideration: EUR [amount].',privacy:'Your details are sent through Formspree so we can respond to your enquiry.',policy:'Privacy',success:'Message sent successfully. We will be in touch regarding your acquisition proposal.',error:'Your request could not be confirmed. Please try again.'}};
function translate(){renderRelatedOriginals();translatePrintNotice();const c=copy[lang()];moreOriginals.setAttribute('aria-label',lang()==='fr'?'Voir les autres œuvres originales':'View more original artworks');invitationList.setAttribute('aria-label',lang()==='fr'?'Œuvres originales disponibles':'Available original artworks');
collectionFooter.querySelector('.mda-stamp + p').replaceChildren(document.createTextNode('ⓒ 2026 SANCHIT BABBAR'),document.createElement('br'),document.createTextNode(lang()==='fr'?'TOUS DROITS RÉSERVÉS.':'ALL RIGHTS RESERVED.'));
collectionFooter.querySelectorAll('nav a').forEach((link,i)=>{link.href='./'+['privacy-policy','terms','legal-notice'][i]+(lang()==='en'?'-en':'')+'.html';link.textContent=(lang()==='fr'?['CONFIDENTIALITÉ','CONDITIONS','MENTIONS LÉGALES']:['PRIVACY','TERMS','LEGAL NOTICE'])[i];});
preview.querySelectorAll('.choice-attend').forEach((button,index)=>{button.querySelector('[data-upcoming]').hidden=true;button.querySelector('.choice-preview-title').textContent=acquisitionWorks[Number(button.dataset.originalIndex)].title;button.querySelector('[data-attend]').textContent=lang()==='fr'?'Se renseigner':'Enquire';});if(view==='original')showOriginalImage();original.querySelector('img').alt=work.title;formView.querySelector('h2').textContent=work.title;dialog.setAttribute('aria-label',c.label);dialog.querySelector('.choice-scroll-up').hidden=view!=='choices';dialog.querySelector('.choice-scroll-up').setAttribute('aria-label',lang()==='fr'?'Remonter vers l’introduction':'Scroll up to the introduction');collectionHeader.querySelector('.back').setAttribute('aria-label',lang()==='fr'?'Retour aux collections':'Back to collections');dialog.querySelector('.choice-back').textContent=c.back;dialog.querySelector('.choice-back').hidden=view==='choices';dialog.querySelector('[data-editions]').textContent=c.editions;dialog.querySelector('[data-originals]').textContent=c.originals;dialog.querySelectorAll('.choice-auction-label').forEach(el=>el.textContent=c.auction);original.querySelector('h2').textContent=work.title;original.querySelector('.choice-year').textContent=work.year;original.querySelector('[data-original-work]').textContent=lang()==='fr'?'Œuvre unique':'Original work';original.querySelector('[data-medium]').textContent=(lang()==='fr'?(work.technique||'Encre sur papier'):(work.techniqueEn||'Ink on paper'))+(work.dimensions?' · '+work.dimensions:'');original.querySelector('.choice-provenance').textContent=lang()==='fr'?'Créée à la main à Montmartre, Paris.':'Created by hand in Montmartre, Paris.';original.querySelector('.choice-authenticity').textContent=lang()==='fr'?'Signée et datée · Certificat d’authenticité':'Signed & dated · Certificate of authenticity';original.querySelector('.choice-proposal').textContent=(lang()==='fr'?'Proposition — à partir de ':'Proposal — from ')+(work.minimumProposal||1000000).toLocaleString(lang()==='fr'?'fr-FR':'en-GB')+' EUR';original.querySelector('.choice-poetry').textContent=lang()==='fr'?work.descriptionFr:work.descriptionEn;dialog.querySelector('.choice-interest').textContent=c.interest;for(const key of ['name','email','message']){dialog.querySelector('[data-label="'+key+'"]').textContent=c[key];form.elements[key].placeholder=c[key];}submit.textContent=pending?c.sending:c.submit;status.textContent=sent?c.success:failed?c.error:'';const privacy=dialog.querySelector('.choice-privacy');privacy.replaceChildren(document.createTextNode(c.privacy+' '));const link=document.createElement('a');link.href=lang()==='fr'?'./privacy-policy.html':'./privacy-policy-en.html';link.textContent=c.policy;privacy.append(link);}
const collectionTitle=document.title;
const originalSlugs=['celle-qui-se-connait','deepa','instar','murmure-des-petales','la-premiere-onde','la-ou-lon-arrive','au-fil-de-ses-moi','lombre-de-la-rose','deesse-suave','au-coeur-de-son-ocean','le-songe-oublie','londe-interieure','leden','celle-qui-est','insolence-divine'];
const requestedOriginalImages=new Set(),decodedOriginalImages=new Set();
function originalSource(artwork){return (artwork.id==='la-ou-lon-arrive'||artwork.id==='au-fil-de-ses-moi'||artwork.id==='lombre-de-la-rose'||artwork.id==='deesse-suave'||artwork.id==='locean-de-sanch'||artwork.id==='le-songe-oublie'||artwork.id==='4'||artwork.id==='leden')?artwork.image:artwork.title==='La première onde'?'./images/auctions/la-premiere-onde-original.webp':artwork.title==='Murmure des Pétales'?'./images/auctions/murmure-des-petales-original.webp?v=f8351c417791':artwork.title==='Instar'?'./images/auctions/instar-original.webp':artwork.title==='Deepa'?'./images/auctions/deepa-original.webp':'./images/auctions/celle-qui-se-connait-original.webp';}
function originalPreviewSource(artwork,index){return artwork.previewImage||'./images/auctions/'+originalSlugs[index]+'-preview.webp';}
function warmOriginalAsset(src,priority='low'){
 if(requestedOriginalImages.has(src))return;
 requestedOriginalImages.add(src);const image=new Image();image.decoding='async';image.fetchPriority=priority;
 image.onload=async()=>{try{await image.decode();}catch{}decodedOriginalImages.add(src);};
 image.onerror=()=>requestedOriginalImages.delete(src);image.src=src;
}
function warmOriginalImage(index,priority='high'){warmOriginalAsset(originalSource(acquisitionWorks[index]),priority);}
function warmOriginals(){
 acquisitionWorks.forEach((artwork,index)=>warmOriginalAsset(originalPreviewSource(artwork,index)));
 const first=acquisitionWorks.reduce((best,artwork,index)=>artwork.minimumProposal<acquisitionWorks[best].minimumProposal?index:best,0);
 warmOriginalImage(first,'low');
}
function showOriginalImage(){
 const image=original.querySelector('img'),src=originalSource(work),index=acquisitionWorks.indexOf(work);
 if(image.dataset.originalSource===src)return;
 image.dataset.originalSource=src;image.decoding='async';image.fetchPriority='high';image.src=decodedOriginalImages.has(src)?src:originalPreviewSource(work,index);image.loading='eager';
 const full=new Image();full.decoding='async';full.fetchPriority='high';
 full.onload=async()=>{try{await full.decode();}catch{}decodedOriginalImages.add(src);if(image.dataset.originalSource===src)image.src=src;};full.src=src;
}
const relatedOriginals=document.createElement('nav');relatedOriginals.className='related-originals';original.append(relatedOriginals);
function renderRelatedOriginals(){
 relatedOriginals.setAttribute('aria-label',lang()==='fr'?'Autres œuvres originales':'Other original artworks');
 const rail=document.createElement('div');rail.className='originals-rail';
 acquisitionWorks.forEach((artwork,index)=>{
  if(artwork===work)return;
  const link=document.createElement('a');link.className='original-preview';
  const address=new URL(location.href);address.searchParams.set('original',originalSlugs[index]);link.href=address.pathname+address.search;
  const image=document.createElement('img');image.src=artwork.previewImage||'./images/auctions/'+originalSlugs[index]+'-preview.webp';image.alt='';image.width=image.height=420;image.loading='lazy';image.decoding='async';image.fetchPriority='low';
  const frame=document.createElement('span');frame.className='original-frame';frame.append(image);
  const title=document.createElement('span');title.textContent=artwork.title;link.append(frame,title);
  link.onclick=event=>{
   if(event.metaKey||event.ctrlKey||event.shiftKey||event.altKey)return;
   event.preventDefault();if(changingView)return;
   work=artwork;resetOriginalRequest();applyView('original');cancelGlide();
   entryStage.scrollIntoView({behavior:reducedMotion()?'auto':'smooth',block:'start'});
   const heading=original.querySelector('h2');heading.tabIndex=-1;heading.focus({preventScroll:true});
  };
  for(const event of ['pointerenter','focus','touchstart'])link.addEventListener(event,()=>warmOriginalImage(index),{passive:true});
  rail.append(link);
 });
 relatedOriginals.replaceChildren(rail);
}
function syncOriginalAddress(){const url=new URL(location.href);if(view==='original'||view==='form'){url.searchParams.delete('collection');url.searchParams.set('original',originalSlugs[acquisitionWorks.indexOf(work)]);document.title=work.title+' — '+(lang()==='fr'?'Œuvre originale':'Original artwork')+' | MUSÉE SANCH';}else{url.searchParams.delete('original');if(view==='preview'){url.searchParams.set('collection','originals');}else{url.searchParams.delete('collection');}document.title=collectionTitle;}try{history.replaceState(history.state,'',url);}catch{} }

let changingView=false;
function applyView(next){
 view=next;syncOriginalAddress();dialog.dataset.view=next;
 if(next==='preview')warmOriginals();
 printClose.hidden=printNotice.hidden=next!=='prints';
 if(next==='prints')showFramingVideo();
 else if(framingVideo.firstElementChild)framingVideo.pause();
 options.hidden=next!=='choices';preview.hidden=next!=='preview';original.hidden=next!=='original';formView.hidden=next!=='form';
 translate();requestAnimationFrame(updateOriginalsHint);
}
function showView(next){
 if(changingView||next===view)return;
 const release=typeof window!=='undefined'&&window.museeMotion?.hold?window.museeMotion.hold(sheet):()=>{};
 cancelGlide();
 // Navigation must never wait for a fade or leave the incoming collection transparent.
 try{sheet.getAnimations?.().forEach(animation=>animation.cancel());}catch{}
 sheet.classList.remove('museum-curtain-leaving','museum-curtain-arriving','collection-view-arriving');
 sheet.inert=false;
 applyView(next);
 // Older mobile Safari accepts auto/smooth, but can reject instant. Override CSS smooth scrolling for this handover.
 const root=document.documentElement,previousScroll=root.style.scrollBehavior;
 root.style.scrollBehavior='auto';
 try{entryStage.scrollIntoView({behavior:'auto',block:'start'});}finally{root.style.scrollBehavior=previousScroll;}
 const target=next==='choices'?dialog.querySelector('[data-editions]'):dialog.querySelector('.choice-back');
 target.focus({preventScroll:true});
 void sheet.offsetWidth;
 sheet.classList.add('collection-view-arriving');
 release();
}
async function revealEditions(){
 if(view!=='prints'||changingView)return;printContinue.disabled=true;changingView=true;sheet.inert=true;
 let clear=()=>{};
 try{
  clear=await curtain(sheet,reducedMotion()?[{opacity:1},{opacity:0}]:[{opacity:1,transform:'translateY(0)'},{opacity:0,transform:'translateY(-35px)'}],{duration:550,easing:'cubic-bezier(.45,0,.55,1)'});
  document.documentElement.classList.remove('collection-pending');document.documentElement.classList.add('collection-revealing');
  framingVideo.pause();entryStage.hidden=true;cancelGlide();
  const root=document.documentElement,previousScroll=root.style.scrollBehavior;root.style.scrollBehavior='auto';
  try{scrollTo({top:scrollY+collectionHeader.getBoundingClientRect().top,behavior:'auto'});}finally{root.style.scrollBehavior=previousScroll;}
  dialog.close();document.getElementById('works-tab').focus({preventScroll:true});
 }finally{clear();sheet.inert=false;printContinue.disabled=false;changingView=false;}
}
const editionsButton=dialog.querySelector('[data-editions]');
const framingPreloadObserver=new IntersectionObserver(entries=>{
 if(!entries.some(entry=>entry.isIntersecting))return;
 preloadFramingVideo();
 framingPreloadObserver.disconnect();
},{rootMargin:'300px'});
framingPreloadObserver.observe(editionsButton);
editionsButton.onclick=()=>showView('prints');
printContinue.onclick=revealEditions;
function returnToIntro(){
 if(view!=='choices')return;
 glideTo(document.querySelector('.collection-prologue'));
}
dialog.querySelector('.choice-scroll-up').onclick=returnToIntro;
let returningChoices=false;
collectionHeader.querySelector('.back').addEventListener('click',async event=>{
 event.preventDefault();event.stopImmediatePropagation();
 if(returningChoices)return;returningChoices=true;
 cancelGlide();
 const galleryParts=[collectionHeader,grid,document.querySelector('body > footer')].filter(Boolean);
 const departures=await Promise.all(galleryParts.map(element=>curtain(element,[{opacity:1},{opacity:0}],{duration:1800,easing:'cubic-bezier(.45,0,.55,1)'})));
 document.documentElement.classList.add('collection-pending');document.documentElement.classList.remove('collection-revealing');
 entryStage.hidden=false;dialog.querySelector('[data-editions]').disabled=false;
 
 applyView('choices');if(!dialog.open)dialog.show();dissolveIn();departures.forEach(clear=>clear());await glideTo(entryStage);returningChoices=false;dialog.querySelector('[data-editions]').focus({preventScroll:true});
},true);
dialog.querySelector('[data-originals]').onclick=()=>showView('preview');
for(const event of ['pointerenter','focus','touchstart'])dialog.querySelector('[data-originals]').addEventListener(event,warmOriginals,{passive:true});

dialog.querySelector('.choice-interest').onclick=()=>{if(!form.elements.message.value)form.elements.message.value=copy[lang()].defaultMessage.replace('Celle qui se connaît',work.title);showView('form');};
dialog.querySelector('.choice-back').onclick=()=>showView(view==='form'?'original':view==='original'?'preview':'choices');
dialog.addEventListener('cancel',event=>{event.preventDefault();if(view!=='choices')showView(view==='form'?'original':view==='original'?'preview':'choices');});
dialog.addEventListener('close',()=>{returnFocus?.focus({preventScroll:true});});
form.addEventListener('submit',async event=>{event.preventDefault();if(pending||!form.reportValidity())return;const revision=requestRevision;const data=new FormData(form);data.set('artwork',work.title+' — original artwork');data.set('product',work.title+' — Original artwork');data.set('website',location.hostname);data.set('request_type','Acquisition enquiry and proposed offer');data.set('_subject','Purchase Inquiry: '+work.title+' — Original artwork');data.set('_replyto',String(data.get('email')||''));data.set('language',lang());pending=true;failed=false;submit.disabled=true;translate();try{const response=await fetch(form.action,{method:'POST',body:data,headers:{Accept:'application/json'}});if(!response.ok)throw new Error('Submission failed');const result=await response.json();if(result.ok!==true)throw new Error('Submission not confirmed');if(revision===requestRevision){sent=true;form.hidden=true;}}catch{if(revision===requestRevision)failed=true;}finally{if(revision===requestRevision){pending=false;submit.disabled=false;translate();}}});
// The collection curtain is in the document from the beginning: no observer,
// scroll lock, top-layer swap, or second scroll container at its threshold.
function maybeOpen(){}
shown=true;
// Opening the lower collection dialog must not pull desktop entry past the introduction.
const entryScroll=matchMedia('(min-width:701px)').matches?{left:scrollX,top:scrollY}:null;
dialog.show();
if(entryScroll){
 const root=document.documentElement,previousScroll=root.style.scrollBehavior;
 root.style.scrollBehavior='auto';
 try{scrollTo({...entryScroll,behavior:'auto'});}finally{root.style.scrollBehavior=previousScroll;}
}
new MutationObserver(()=>{translate();syncOriginalAddress();requestAnimationFrame(maybeOpen);}).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
translate();
const requestedOriginal=originalSlugs.indexOf(new URLSearchParams(location.search).get('original'));if(requestedOriginal>=0){work=acquisitionWorks[requestedOriginal];applyView('original');dissolveIn();requestAnimationFrame(()=>entryStage.scrollIntoView({behavior:'auto'}));}else if(new URLSearchParams(location.search).get('collection')==='originals'){applyView('preview');dissolveIn();requestAnimationFrame(()=>entryStage.scrollIntoView({behavior:'auto'}));}
if(location.hash==='#collection')requestAnimationFrame(()=>entryStage.scrollIntoView({behavior:'auto'}));

// Scroll cues guide the next movement; their labels never pulse.
const downCue=document.querySelector('.prologue-scroll'),upCue=dialog.querySelector('.choice-scroll-up');
let cueFrame=0;
function updateScrollCues(){
 cueFrame=0;
 const downOpacity=Math.max(0,1-scrollY/100);
 if(downCue){downCue.style.opacity=String(downOpacity);downCue.style.pointerEvents=downOpacity>.1?'':'none';}
 const entryTop=entryStage.getBoundingClientRect().top;
 const upOpacity=view==='choices'?Math.max(0,1-Math.abs(entryTop)/120):0;
 upCue.style.opacity=String(upOpacity);upCue.style.pointerEvents=upOpacity>.1?'':'none';
}
function queueScrollCues(){if(!cueFrame)cueFrame=requestAnimationFrame(updateScrollCues);}
addEventListener('scroll',queueScrollCues,{passive:true});addEventListener('resize',queueScrollCues);
new MutationObserver(queueScrollCues).observe(dialog,{attributes:true,attributeFilter:['data-view']});
updateScrollCues();
})();
