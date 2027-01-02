// Search metadata for the native Originals URLs; the visible viewer is unchanged.
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
module.exports=function(root,out){
 const designs=JSON.parse(fs.readFileSync(path.join(root,'gallery.js'),'utf8').match(/^const designs = (\[.*\]);/m)[1]);
 const source=fs.readFileSync(path.join(root,'collection-choice.js'),'utf8');
 const start=source.indexOf('const acquisitionWorks='),end=source.indexOf('];if(acquisitionWorks',start)+2;
 if(start<0||end<2)throw Error('Missing native Originals catalogue');
 const context=vm.createContext({designs});
 vm.runInContext(source.slice(start,end)+';globalThis.works=acquisitionWorks;',context,{timeout:1000});
 const slugs=vm.runInContext(source.split('\n').find(line=>line.startsWith('const originalSlugs='))+';originalSlugs',context,{timeout:1000});
 if(slugs.length!==context.works.length)throw Error('Original slug mismatch');
 const origin='https://www.museesanch.com',metadata={};
 for(const [index,work]of context.works.entries()){
  const url=origin+'/artworks.html?original='+slugs[index],title=work.title+' — Œuvre unique · Original work | MUSÉE SANCH';
  const description=work.descriptionFr,image=new URL(work.image,origin).href;
  metadata[slugs[index]]={title,description,url,image,graph:{'@context':'https://schema.org','@graph':[
   {'@type':'VisualArtwork','@id':url+'#original',url,name:work.title,description:[work.descriptionFr,work.descriptionEn],dateCreated:work.year,inLanguage:['fr','en'],image,artMedium:work.technique||'Encre sur papier',size:work.dimensions,creator:{'@type':'Person','@id':'https://sanchitbabbar.com/#person',name:'Sanchit Babbar',url:'https://sanchitbabbar.com/'},mainEntityOfPage:{'@type':'WebPage','@id':url}},
   {'@type':'BreadcrumbList',itemListElement:[{'@type':'ListItem',position:1,name:'MUSÉE SANCH',item:origin+'/'},{'@type':'ListItem',position:2,name:'Originaux · Originals',item:origin+'/artworks.html'},{'@type':'ListItem',position:3,name:work.title,item:url}]}
  ]}};
 }
 const escape=value=>String(value).replace(/[&<>"']/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&apos;'}[char]));
 let sitemap=fs.readFileSync(path.join(out,'sitemap.xml'),'utf8');sitemap=sitemap.replace('</urlset>',Object.values(metadata).map(item=>'<url><loc>'+escape(item.url)+'</loc></url>').join('')+'</urlset>');fs.writeFileSync(path.join(out,'sitemap.xml'),sitemap);
 let images=fs.readFileSync(path.join(out,'image-sitemap.xml'),'utf8');images=images.replace('</urlset>',Object.values(metadata).map(item=>'<url><loc>'+escape(item.url)+'</loc><image:image><image:loc>'+escape(item.image)+'</image:loc></image:image></url>').join('')+'</urlset>');fs.writeFileSync(path.join(out,'image-sitemap.xml'),images);
 const collectionUrl=origin+'/artworks.html?collection=originals';
 const collection={title:'Original works · Œuvres originales | MUSÉE SANCH',description:'Original artworks by Sanchit Babbar. Œuvres originales de Sanchit Babbar.',url:collectionUrl,image:Object.values(metadata)[0].image,graph:{'@context':'https://schema.org','@type':'CollectionPage','@id':collectionUrl+'#collection',url:collectionUrl,name:'Original works · Œuvres originales',inLanguage:['fr','en'],mainEntity:{'@type':'ItemList',itemListElement:context.works.map((work,index)=>({work,index})).sort((a,b)=>a.work.minimumProposal-b.work.minimumProposal).map(({work,index},position)=>({'@type':'ListItem',position:position+1,name:work.title,url:metadata[slugs[index]].url}))}}};
 const updated=fs.readFileSync(path.join(out,'sitemap.xml'),'utf8').replace('</urlset>','<url><loc>'+escape(collectionUrl)+'</loc></url></urlset>');fs.writeFileSync(path.join(out,'sitemap.xml'),updated);
 return {originals:metadata,collection};
};
