const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
(async()=>{
const root=path.resolve(__dirname,'..'),source=fs.readFileSync(root+'/dist/functions/_middleware.js','utf8');const {onRequest}=await import('data:text/javascript;base64,'+Buffer.from(source).toString('base64'));const map=JSON.parse(source.match(/^const ORIGINAL_SEARCH = (.*);/m)[1]);const template=fs.readFileSync(root+'/dist/artworks.html','utf8');const body=html=>html.slice(html.indexOf('<body'));
let assetRequest;const run=(query,ua='Mozilla/5.0')=>onRequest({request:new Request('https://www.museesanch.com/artworks.html'+query,{headers:{'User-Agent':ua,'If-None-Match':'old-gallery'}}),next:async request=>{assetRequest=request;return new Response(template,{headers:{'Content-Type':'text/html; charset=utf-8','ETag':'old-gallery','Content-Length':String(Buffer.byteLength(template))}})}});
assert.equal(Object.keys(map).length,13);
for(const [slug,metadata]of Object.entries(map)){
 const response=await run('?original='+slug),html=await response.text();assert.equal(response.status,200);assert.equal(body(html),body(template),'all visible markup, scripts and interactions stay identical');assert(html.includes(metadata.title.replace(/[&<>"']/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]))));assert(html.includes('<link rel="canonical" href="'+metadata.url+'">'));assert.equal(response.headers.get('etag'),null);assert.equal(assetRequest.headers.get('If-None-Match'),null);assert(response.headers.get('Content-Security-Policy'));assert(!JSON.stringify(metadata.graph).includes('"@type":"Offer"'));const bot=await (await run('?original='+slug,'OAI-SearchBot')).text();assert.equal(bot,html,'no cloaking');
}
for(const query of ['','?original=unknown','?original=__proto__','?original=%3Cscript%3E'])assert.equal(await (await run(query)).text(),template);
console.log('PASS 13 native Original URLs: specific metadata, identical viewer/body, no fake offers, unchanged security, no cloaking, safe cache invalidation and invalid-query handling.');
})().catch(error=>{console.error(error);process.exit(1)});
