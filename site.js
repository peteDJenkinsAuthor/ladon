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

(function(){var c=document.querySelector('.carousel');if(!c)return;var s=c.querySelectorAll('.slide'),d=c.querySelectorAll('.dots button'),i=0,t;
function go(n){s[i].classList.remove('on');d[i].removeAttribute('aria-current');i=(n+s.length)%s.length;s[i].classList.add('on');d[i].setAttribute('aria-current','true');}
function start(){clearInterval(t);if(!window.matchMedia('(prefers-reduced-motion: reduce)').matches)t=setInterval(function(){go(i+1)},5000);}
d.forEach(function(b,n){b.addEventListener('click',function(){go(n);start();});});start();})();
