/* Downloads: the percentage shows inside the button, the file is checked, then saved. No GitHub page in between.
   Any link with a "download" attribute gets this. If anything here can't work, the plain link still does. */
(function () {
  var ua = navigator.userAgent, inApp = /FBAN|FBAV|FB_IAB|Instagram|Messenger|Line\/|Snapchat|TikTok/i.test(ua);
  function hex(b) { return Array.from(new Uint8Array(b)).map(function (n) { return n.toString(16).padStart(2, "0"); }).join(""); }
  document.querySelectorAll("a[download]").forEach(function (a) {
    var label = a.innerHTML, busy = false, timer = 0;
    if (a.classList.contains("btn")) a.classList.add("dlb");
    function say(t, p, cls) {
      a.textContent = t; a.style.setProperty("--p", p == null ? "0%" : p + "%");
      a.classList.toggle("busy", cls === "busy"); a.classList.toggle("ok", cls === "ok"); a.classList.toggle("bad", cls === "bad");
    }
    function rest() { clearTimeout(timer); a.innerHTML = label; a.style.minWidth = ""; a.classList.remove("busy", "ok", "bad"); a.removeAttribute("aria-busy"); }
    a.addEventListener("click", async function (e) {
      if (e.ctrlKey || e.metaKey || e.shiftKey || e.button) return;
      if (inApp) { // these built-in browsers can't save files
        e.preventDefault(); clearTimeout(timer); say("Open this page in Chrome to download", 0, "bad"); timer = setTimeout(rest, 9000); return;
      }
      if (!window.fetch || !window.ReadableStream || !window.URL) return; // very old browser: normal download
      e.preventDefault(); if (busy) return; busy = true; clearTimeout(timer);
      a.style.minWidth = a.offsetWidth + "px"; a.setAttribute("aria-busy", "true");
      say("Downloading 0%", 0, "busy");
      try {
        var r = await fetch(a.href); if (!r.ok) throw new Error("HTTP " + r.status);
        var total = +a.dataset.size || +r.headers.get("content-length") || 0, got = 0, bits = [], rd = r.body.getReader(), last = -1;
        for (;;) {
          var x = await rd.read(); if (x.done) break;
          bits.push(x.value); got += x.value.length;
          var p = total ? Math.min(99, Math.floor(got / total * 100)) : -1;
          if (p !== last) { last = p; if (p >= 0) say("Downloading " + p + "%", p, "busy"); else say("Downloading " + (got / 1048576).toFixed(1) + " MB", 0, "busy"); }
        }
        var b = new Blob(bits, { type: r.headers.get("content-type") || "application/octet-stream" }), checked = false;
        if (a.dataset.sha && window.crypto && crypto.subtle) {
          say("Checking the file…", 100, "busy");
          if (hex(await crypto.subtle.digest("SHA-256", await b.arrayBuffer())) !== a.dataset.sha) throw new Error("damaged");
          checked = true;
        }
        var u = URL.createObjectURL(b), l = document.createElement("a");
        l.href = u; l.download = a.getAttribute("download") || a.pathname.split("/").pop();
        document.body.appendChild(l); l.click(); l.remove(); setTimeout(function () { URL.revokeObjectURL(u); }, 120000);
        say(checked ? "100% ✓ Checked and saved" : "100% ✓ Saved", 100, "ok"); timer = setTimeout(rest, 9000);
      } catch (err) {
        say(err.message === "damaged" ? "File was damaged. Tap to try again" : "Download stopped. Tap to try again", 0, "bad");
      }
      busy = false; a.removeAttribute("aria-busy");
    });
  });
})();
