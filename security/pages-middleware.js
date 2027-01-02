// Header and file allowlist constants are injected by scripts/build-secure.cjs.
export async function onRequest(context) {
  const request = context.request;
  let pathname;
  try { pathname = decodeURIComponent(new URL(request.url).pathname); }
  catch { return new Response('Bad request', {status:400,headers:SECURITY_HEADERS}); }
  const privatePath = pathname.split('/').some(segment => segment.startsWith('.') || segment === '..');
  const allowed = PUBLIC_FILES.includes(pathname);
  const headers = new Headers(SECURITY_HEADERS);
  if (privatePath || !allowed) {
    headers.set('Cache-Control','no-store');
    return new Response('Not found',{status:404,headers});
  }
  if (!['GET','HEAD'].includes(request.method)) {
    headers.set('Allow','GET, HEAD');headers.set('Cache-Control','no-store');
    return new Response(null,{status:405,headers});
  }
  if (pathname === '/api/visitor-language.php') {
    headers.set('Content-Type','application/json; charset=utf-8');
    headers.set('Cache-Control','private, no-store');
    const language=String(request.cf?.country || '').toUpperCase()==='FR'?'fr':'en';
    return new Response(request.method==='HEAD'?null:JSON.stringify({language}),{headers});
  }
  // Every visitor gets the same search metadata. No bot-specific content or UI changes.
  const requestedOriginal=new URL(request.url).searchParams.get('original');
  const metadata=(pathname==='/artworks.html'||pathname==='/artworks')?(requestedOriginal&&Object.hasOwn(ORIGINAL_SEARCH,requestedOriginal)?ORIGINAL_SEARCH[requestedOriginal]:new URL(request.url).searchParams.get('collection')==='originals'?ORIGINAL_COLLECTION_SEARCH:null):null;
  let assetRequest=request;
  if(metadata){assetRequest=new Request(request);assetRequest.headers.delete('If-None-Match');assetRequest.headers.delete('If-Modified-Since');}
  const original=await context.next(assetRequest);
  if(metadata&&request.method==='GET'&&original.status===200&&original.headers.get('Content-Type')?.includes('text/html')){
    const esc=value=>String(value).replace(/[&<>"']/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
    let html=await original.text();
    html=html.replace(/<title>[\s\S]*?<\/title>/,'<title>'+esc(metadata.title)+'</title>')
      .replace(/<meta name="description" content="[^"]*">/,'<meta name="description" content="'+esc(metadata.description)+'">')
      .replace(/<link rel="canonical" href="[^"]*">/,'<link rel="canonical" href="'+esc(metadata.url)+'">');
    for(const [property,value]of Object.entries({'og:title':metadata.title,'og:description':metadata.description,'og:url':metadata.url,'og:image':metadata.image})){
      html=html.replace(new RegExp('<meta property="'+property+'" content="[^"]*">'),'<meta property="'+property+'" content="'+esc(value)+'">');
    }
    html=html.replace('</head>','<script type="application/ld+json">'+JSON.stringify(metadata.graph).replace(/</g,'\\u003c')+'</script></head>');
    const transformed=new Response(html,original);
    for(const [name,value]of Object.entries(SECURITY_HEADERS))transformed.headers.set(name,value);
    for(const header of ['Content-Length','Content-Encoding','ETag','Last-Modified','Access-Control-Allow-Origin','X-Powered-By'])transformed.headers.delete(header);
    transformed.headers.set('Cache-Control','public, max-age=0, must-revalidate');
    return transformed;
  }
  const response = new Response(original.body, original);
  for(const [name,value] of Object.entries(SECURITY_HEADERS)) response.headers.set(name,value);
  response.headers.delete('Access-Control-Allow-Origin');
  response.headers.delete('X-Powered-By');
  return response;
}
