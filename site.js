/* Menu button: on narrow screens the navbar links sit behind it. */
(function () {
  var head = document.querySelector("header.nav"), nav = head && head.querySelector("nav");
  if (!nav) return;
  var m = document.createElement("button");
  m.type = "button"; m.className = "burger";
  m.setAttribute("aria-label", "Menu"); m.setAttribute("aria-expanded", "false");
  m.innerHTML = '<svg class="i-bars" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg>' +
    '<svg class="i-x" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>';
  function setOpen(o) { head.classList.toggle("open", o); m.setAttribute("aria-expanded", o ? "true" : "false"); }
  m.addEventListener("click", function (e) { e.stopPropagation(); setOpen(!head.classList.contains("open")); });
  nav.addEventListener("click", function (e) { if (e.target.closest("a")) setOpen(false); });
  document.addEventListener("click", function (e) { if (!head.contains(e.target)) setOpen(false); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") setOpen(false); });
  head.querySelector(".wrap").appendChild(m);
})();

(function(){var c=document.querySelector('.carousel');if(!c)return;var s=c.querySelectorAll('.slide'),i=0;
if(window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;
setInterval(function(){s[i].classList.remove('on');i=(i+1)%s.length;s[i].classList.add('on');},5000);})();

// footer: "Last updated" shows when this page was last published
(function(){function f(){var t=document.querySelector('time[data-updated]');if(!t)return;var d=new Date(document.lastModified);if(isNaN(d)||Date.now()-d<0)return;
t.textContent=d.toLocaleDateString('en-US',{year:'numeric',month:'long',day:'numeric'});t.setAttribute('datetime',d.toISOString().slice(0,10));}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',f);else f();})();
document.addEventListener('touchstart',function(){},{passive:true});
(function(){var sel='.card,.step,.plat,.flow>div,.item,.panel,.tier';var cur=null;document.addEventListener('pointerdown',function(e){if(e.pointerType==='mouse')return;var t=e.target.closest(sel);if(cur&&cur!==t)cur.classList.remove('lit');if(t){t.classList.add('lit');cur=t;}},{passive:true});})();
