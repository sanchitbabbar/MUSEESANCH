const fs=require('fs'),path=require('path');
module.exports=function(root,out){
const source=fs.readFileSync(path.join(root,'gallery.js'),'utf8');
const designs=JSON.parse(source.match(/^const designs = (\[.*\]);/m)[1]);
const template=fs.readFileSync(path.join(root,'artworks.html'),'utf8');
function artworkSizeSummary(work){return [...new Set(work.sizes.map(size=>size.dimensions))].join(' · ');}
const origin='https://www.museesanch.com',urls=[];
const esc=s=>String(s).replace(/[&<>\"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
for(const work of designs)for(const lang of ['en','fr']){
 const url=origin+'/artworks/'+lang+'/'+work.id+'.html';urls.push(url);
 const en=origin+'/artworks/en/'+work.id+'.html',fr=origin+'/artworks/fr/'+work.id+'.html';
 const description=lang==='fr'?work.descriptionFr:work.descriptionEn;
 const workTitle=work.title;
 const title=workTitle+' — '+(lang==='fr'?'Art et poésie':'Art and poetry')+' | MUSÉE SANCH';
 const image=new URL(work.image,origin).href;
 const schema={'@context':'https://schema.org','@type':'VisualArtwork','@id':url+'#artwork',url,name:workTitle,description,image,dateCreated:work.year,inLanguage:lang,creator:{'@type':'Person','@id':'https://sanchitbabbar.com/#person',name:'Sanchit Babbar',url:'https://sanchitbabbar.com/'}};
 if(work.techniqueEn)schema.artMedium=lang==='fr'?work.technique:work.techniqueEn;
 const availableSizes=work.sizes.filter(size=>size.availability!=='sold-out');
 const sizes=availableSizes.length?availableSizes:work.sizes;
 const prices=sizes.flatMap(size=>(work.qualities.length?work.qualities:[{priceMultiplier:1}]).map(quality=>size.price*quality.priceMultiplier));
 const product={'@type':'Product','@id':url+'#print',name:work.title,description,url,sku:'print-'+work.id,category:'Signed limited-edition fine art prints',image,
  brand:{'@type':'Brand',name:'Sanchit Babbar'},mainEntityOfPage:{'@type':'WebPage','@id':url},
  offers:{'@type':'AggregateOffer',url,priceCurrency:'EUR',lowPrice:Math.min(...prices).toFixed(2),highPrice:Math.max(...prices).toFixed(2),offerCount:prices.length,
   availability:work.availablePieces===0||!availableSizes.length?'https://schema.org/OutOfStock':'https://schema.org/InStock',
   seller:{'@type':'Organization','@id':'https://studiosanch.com/#organization',name:'Studio Sanch',url:'https://studiosanch.com/'}}};
 const breadcrumbs={'@type':'BreadcrumbList',itemListElement:[{'@type':'ListItem',position:1,name:'MUSÉE SANCH',item:origin+'/'},{'@type':'ListItem',position:2,name:lang==='fr'?'Les œuvres':'Artworks',item:origin+'/artworks.html'},{'@type':'ListItem',position:3,name:work.title,item:url}]};
 const searchGraph={'@context':'https://schema.org','@graph':[schema,product,breadcrumbs]};

 let html=template.replace(/\b(href|src)="\.\//g,'$1="/').replace('<html lang="fr">','<html lang="'+lang+'">');
 html=html.replace(/<title>.*?<\/title>/,'<title>'+esc(title)+'</title>');
 html=html.replace(/<meta name="description" content="[^"]*">/,'<meta name="description" content="'+esc(description)+'">');
 html=html.replace(/<link rel="canonical" href="[^"]*">/,'<link rel="canonical" href="'+url+'">');
 for(const [property,value]of Object.entries({'og:title':title,'og:description':description,'og:url':url,'og:image':image}))html=html.replace(new RegExp('<meta property="'+property+'" content="[^"]*">'),'<meta property="'+property+'" content="'+esc(value)+'">');
 html=html.replace('</head>','<link rel="alternate" hreflang="en" href="'+en+'"><link rel="alternate" hreflang="fr" href="'+fr+'"><link rel="alternate" hreflang="x-default" href="'+en+'"><script type="application/ld+json">'+JSON.stringify(searchGraph).replace(/</g,'\\u003c')+'</script></head>');
 html=html.replace('<dialog id="artwork-detail"','<dialog open id="artwork-detail"');
 html=html.replace('<img id="detail-image" alt="">','<img id="detail-image" src="'+(work.unframedImage??work.thumbnail??work.displayImage??work.image)+'" alt="'+esc(workTitle)+'">');
 for(const [id,value]of Object.entries({'detail-title':workTitle,'detail-description':description,'detail-year':work.year,'detail-price':(lang==='fr'?'À partir de €':'From €')+work.basePrice,'detail-sizes':artworkSizeSummary(work,lang)}))html=html.replace(new RegExp('(<[^>]+id="'+id+'"[^>]*>).*?(<\\/[^>]+>)'),(_,a,b)=>a+esc(value)+b);
 if(work.techniqueEn)html=html.replace('<p id="detail-technique" hidden></p>','<p id="detail-technique">'+esc(lang==='fr'?'Technique : '+work.technique:'Technique: '+work.techniqueEn)+'</p>');
 if(work.id==='telle-que-mon-coeur-la-voit')html=html.replace('id="detail-description"','id="detail-description" style="white-space:pre-line"');
 // Reuse the real collection's viewer and enquiry form, not a separate design.
 html=html.replace('</body>','<script src="/artwork-search-entry.js" data-artwork="'+work.id+'" data-language="'+lang+'"></script></body>');
 const file=path.join(out,'artworks',lang,work.id+'.html');fs.mkdirSync(path.dirname(file),{recursive:true});fs.writeFileSync(file,html);
}
fs.writeFileSync(path.join(out,'artwork-search-entry.js'),`(function(){const script=document.currentScript,id=script.dataset.artwork,lang=script.dataset.language;document.documentElement.lang=lang;window.addEventListener('load',()=>{window.dispatchEvent(new CustomEvent('musee:language',{detail:lang}));const workIndex=designs.findIndex(w=>w.id===id);const dialog=document.getElementById('artwork-detail');if(dialog.open)dialog.close();const card=document.querySelectorAll('.artwork-card')[workIndex];if(card)card.click();});})();`);
const imageEntries=designs.flatMap(work=>['en','fr'].map(lang=>'<url><loc>'+origin+'/artworks/'+lang+'/'+work.id+'.html</loc><image:image><image:loc>'+esc(new URL(work.image,origin).href)+'</image:loc><image:title>'+esc(work.title)+'</image:title></image:image></url>')).join('');
fs.writeFileSync(path.join(out,'image-sitemap.xml'),'<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">'+imageEntries+'</urlset>');
let sitemap=fs.readFileSync(path.join(out,'sitemap.xml'),'utf8');
sitemap=sitemap.replace('<urlset ','<urlset xmlns:xhtml="http://www.w3.org/1999/xhtml" ');
const bilingualEntries=designs.flatMap(work=>['en','fr'].map(lang=>{const en=origin+'/artworks/en/'+work.id+'.html',fr=origin+'/artworks/fr/'+work.id+'.html';return '<url><loc>'+(lang==='en'?en:fr)+'</loc><xhtml:link rel="alternate" hreflang="en" href="'+en+'"/><xhtml:link rel="alternate" hreflang="fr" href="'+fr+'"/><xhtml:link rel="alternate" hreflang="x-default" href="'+en+'"/></url>';})).join('');
sitemap=sitemap.replace('</urlset>',bilingualEntries+'</urlset>');fs.writeFileSync(path.join(out,'sitemap.xml'),sitemap);
// Nonvisual collection identities link the museum catalogue to the real artist.
for(const filename of ['index.html','artworks.html']){
 const file=path.join(out,filename);let page=fs.readFileSync(file,'utf8');
 const graph={'@context':'https://schema.org','@graph':[
  {'@type':'WebSite','@id':origin+'/#website',url:origin+'/',name:'MUSÉE SANCH',inLanguage:['fr','en'],about:{'@type':'Person','@id':'https://sanchitbabbar.com/#person',name:'Sanchit Babbar',jobTitle:['Artist','Designer','Actor','Dancer','Creative Director'],url:'https://sanchitbabbar.com/'},publisher:{'@type':'Person','@id':'https://sanchitbabbar.com/#person',name:'Sanchit Babbar',url:'https://sanchitbabbar.com/'}},
  {'@type':'CollectionPage','@id':origin+'/'+(filename==='index.html'?'':filename),url:origin+'/'+(filename==='index.html'?'':filename),name:'MUSÉE SANCH — Sanchit Babbar',isPartOf:{'@id':origin+'/#website'},mainEntity:{'@type':'ItemList',itemListElement:designs.map((work,index)=>({'@type':'ListItem',position:index+1,name:work.title,url:origin+'/artworks/fr/'+work.id+'.html'}))}}
 ]};
 page=page.replace('</head>','<meta name="robots" content="index,follow,max-image-preview:large"><script type="application/ld+json">'+JSON.stringify(graph).replace(/</g,'\\u003c')+'</script></head>');fs.writeFileSync(file,page);
}

fs.appendFileSync(path.join(out,'robots.txt'),'\nSitemap: '+origin+'/image-sitemap.xml\n');
const publicArtworkPaths=urls.map(url=>url.replace(origin,''));
return [...publicArtworkPaths,...publicArtworkPaths.map(url=>url.replace(/\.html$/,'')),'/artwork-search-entry.js','/image-sitemap.xml'];
};