/* navigation.js — sticky header, mobile drawer, accessible dropdown */
(function () {
  "use strict";
  var header = document.querySelector(".site-header");
  var toggle = document.querySelector(".nav-toggle");
  var drawer = document.getElementById("site-nav");
  var body = document.body;

  /* Sticky shadow */
  function onScroll() { if (header) header.classList.toggle("scrolled", window.scrollY > 8); }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* Mobile drawer */
  function setOpen(open) {
    if (!drawer || !toggle) return;
    drawer.classList.toggle("open", open);
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    body.classList.toggle("nav-open", open);
  }
  if (toggle) toggle.addEventListener("click", function () { setOpen(!drawer.classList.contains("open")); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") { setOpen(false); closeAllDrops(); } });
  var scrim = document.querySelector(".nav-scrim");
  if (scrim) scrim.addEventListener("click", function () { setOpen(false); });
  window.addEventListener("resize", function () { if (window.innerWidth > 1180) setOpen(false); });

  /* Dropdowns: hover on desktop (CSS), click/tap + keyboard everywhere */
  var drops = document.querySelectorAll(".has-drop");
  function closeAllDrops(except) {
    drops.forEach(function (d) {
      if (d !== except) { d.classList.remove("open"); var b = d.querySelector(".drop-btn"); if (b) b.setAttribute("aria-expanded", "false"); }
    });
  }
  drops.forEach(function (d) {
    var btn = d.querySelector(".drop-btn");
    if (!btn) return;
    btn.addEventListener("click", function (e) {
      e.preventDefault();
      var open = !d.classList.contains("open");
      closeAllDrops(d);
      d.classList.toggle("open", open);
      btn.setAttribute("aria-expanded", String(open));
    });
    d.addEventListener("focusout", function (e) {
      if (!d.contains(e.relatedTarget) && window.innerWidth > 1180) { d.classList.remove("open"); btn.setAttribute("aria-expanded", "false"); }
    });
  });
  document.addEventListener("click", function (e) { if (!e.target.closest(".has-drop")) closeAllDrops(); });

  /* Mark current page */
  var here = location.pathname.replace(/index\.html$/, "");
  document.querySelectorAll(".nav-list a[href]").forEach(function (a) {
    var p = new URL(a.href, location.href).pathname.replace(/index\.html$/, "");
    if (p === here && !a.hash) a.setAttribute("aria-current", "page");
  });
})();
