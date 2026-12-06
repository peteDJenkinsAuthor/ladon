// Rebuild downloads/Ladon-User-Manual.pdf from manual.html (print styles in site.css; the cover and page footer are CSS @page rules there).
// Usage: node tools/make-manual-pdf.js "$PWD/manual.html" "$PWD/downloads/Ladon-User-Manual.pdf"
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage();
await p.goto('file://'+process.argv[2],{waitUntil:'networkidle'}).catch(e=>console.log('nav',e.message));
await p.emulateMedia({media:'print'});
// cover page: copy the version from the manual header so it stays current
await p.evaluate(()=>{const m=(document.querySelector('.mhead .muted')||{}).textContent||'';const v=m.match(/version\s+(.+?)\s+for Android/i);const c=document.getElementById('coverVer');if(v&&c)c.textContent='Manual for Ladon '+v[1]+' · Android';});
await p.evaluate(()=>Promise.all([...document.images].map(i=>i.complete?0:new Promise(r=>{i.onload=i.onerror=r}))));
await p.pdf({path:process.argv[3],format:'A4',printBackground:true,outline:true,tagged:true,preferCSSPageSize:true});
await b.close();})();
