// Rebuild downloads/Ladon-User-Manual.pdf from manual.html (print styles in site.css).
// Usage: node tools/make-manual-pdf.js "$PWD/manual.html" "$PWD/downloads/Ladon-User-Manual.pdf"
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage();
await p.goto('file://'+process.argv[2],{waitUntil:'networkidle'}).catch(e=>console.log('nav',e.message));
await p.emulateMedia({media:'print'});
await p.pdf({path:process.argv[3],format:'A4',printBackground:true,outline:true,tagged:true,displayHeaderFooter:true,
headerTemplate:'<div></div>',footerTemplate:'<div style="font-size:8px;color:#777;width:100%;padding:0 14mm;display:flex;justify-content:space-between"><span>Ladon user manual · ghosted.technologies</span><span><span class="pageNumber"></span> / <span class="totalPages"></span></span></div>',
margin:{top:'16mm',bottom:'18mm',left:'14mm',right:'14mm'}});
await b.close();})();
