// Kostta Loja - cache para abrir mesmo sem sinal. Rede primeiro: quando houver internet, pega sempre a versão mais nova.
const V = 'kostta-v65';
const CDN = 'kostta-cdn';   // motor do leitor de código de barras e do PDF: guardado entre versões
const BASE = ['./', 'index.html', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png', 'apple-touch-icon.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(V).then(c => c.addAll(BASE)).then(() => self.skipWaiting())); });
self.addEventListener('message', e => { if (e.data === 'skip') self.skipWaiting(); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== V && k !== 'kostta-share' && k !== CDN).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e=>{
  const u=new URL(e.request.url);
  if(e.request.method==='POST'&&u.searchParams.has('share')){
    e.respondWith((async()=>{
      try{
        const fd=await e.request.formData();
        const f=fd.get('arquivo');
        if(f&&f.size){
          const c=await caches.open('kostta-share');
          await c.put('/__compartilhado',new Response(f,{headers:{
            'content-type':f.type||'application/pdf',
            'x-nome':encodeURIComponent(f.name||'pedido.pdf')}}))}
      }catch(err){}
      return Response.redirect('./?share=1',303)})());
    return}
  const r = e.request;
  if (r.method !== 'GET') return;
  // biblioteca de CDN com versão fixa na URL: guarda uma vez e serve do cache, inclusive sem internet
  if (u.host === 'cdn.jsdelivr.net') {
    e.respondWith(caches.match(r).then(m => m || fetch(r).then(res => {
      if (res && res.ok) { const cp = res.clone(); caches.open(CDN).then(c => c.put(r, cp)); }
      return res; })));
    return}
  if (u.origin !== location.origin && !/fonts\.(googleapis|gstatic)\.com$/.test(u.host)) return;
  e.respondWith(fetch(r).then(res => { const cp = res.clone(); caches.open(V).then(c => c.put(r, cp)); return res; })
    .catch(() => caches.match(r).then(m => m || caches.match('index.html'))));
});
