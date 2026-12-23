const V='exam-maker-v1.21.2';
const CORE=['./','index.html','manifest.webmanifest','icons/icon-192.png','icons/icon-512.png','icons/icon-maskable-512.png','icons/apple-touch-icon.png','icons/favicon-32.png','icons/ui/add.svg','icons/ui/ai-generate.svg','icons/ui/answer-key.svg','icons/ui/arabic-text.svg','icons/ui/calendar.svg','icons/ui/check.svg','icons/ui/close.svg','icons/ui/color.svg','icons/ui/copy.svg','icons/ui/delete.svg','icons/ui/design.svg','icons/ui/document.svg','icons/ui/download.svg','icons/ui/edit.svg','icons/ui/font-size.svg','icons/ui/header.svg','icons/ui/home.svg','icons/ui/install.svg','icons/ui/move-down.svg','icons/ui/move-up.svg','icons/ui/new-exam.svg','icons/ui/preview.svg','icons/ui/print.svg','icons/ui/question-add.svg','icons/ui/questions.svg','icons/ui/save.svg','icons/ui/scan-ai.svg','icons/ui/scan.svg','icons/ui/section.svg','icons/ui/settings.svg','icons/ui/student.svg','icons/ui/subject.svg','icons/ui/timer.svg','icons/ui/upload.svg'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
 const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);
 if(r.mode==='navigate'){e.respondWith(fetch(r).then(res=>{const cp=res.clone();caches.open(V).then(c=>c.put('index.html',cp));return res}).catch(()=>caches.match('index.html')));return}
 if(u.origin===location.origin){e.respondWith(caches.match(r).then(h=>h||fetch(r).then(res=>{const cp=res.clone();caches.open(V).then(c=>c.put(r,cp));return res})));return}
 if(/fonts\.(googleapis|gstatic)\.com$/.test(u.hostname)){e.respondWith(caches.open(V).then(c=>c.match(r).then(h=>{const n=fetch(r).then(res=>{c.put(r,res.clone());return res}).catch(()=>h);return h||n})))}
});
