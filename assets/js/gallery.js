/* gallery.js — portfolio category filter (hash based) and a lightbox */
(function () {
  "use strict";

  /* ---------- Filter ---------- */
  var grid = document.querySelector("[data-filter-grid]");
  var tabs = document.querySelectorAll("[data-filter]");
  function apply(cat) {
    if (!grid) return;
    cat = cat || "all";
    var any = false;
    tabs.forEach(function (t) {
      var on = t.getAttribute("data-filter") === cat;
      t.classList.toggle("active", on);
      t.setAttribute("aria-pressed", String(on));
      if (on) any = true;
    });
    if (!any) { cat = "all"; tabs.forEach(function (t) { if (t.getAttribute("data-filter") === "all") { t.classList.add("active"); t.setAttribute("aria-pressed", "true"); } }); }
    grid.querySelectorAll("[data-cat]").forEach(function (item) {
      item.hidden = !(cat === "all" || item.getAttribute("data-cat").split(" ").indexOf(cat) > -1);
    });
    var label = document.querySelector("[data-filter-label]");
    if (label) {
      var active = document.querySelector("[data-filter].active");
      label.textContent = active ? active.textContent : "All";
    }
  }
  tabs.forEach(function (t) {
    t.addEventListener("click", function () {
      var c = t.getAttribute("data-filter");
      history.replaceState(null, "", location.pathname + location.search + (c === "all" ? "" : "#" + c));
      apply(c);
    });
  });
  if (grid) {
    apply(location.hash.replace("#", ""));
    window.addEventListener("hashchange", function () { apply(location.hash.replace("#", "")); });
  }

  /* ---------- Lightbox ---------- */
  var items = Array.prototype.slice.call(document.querySelectorAll("[data-lightbox]"));
  if (!items.length) return;
  var box = document.createElement("div");
  box.className = "lightbox";
  box.hidden = true;
  box.setAttribute("role", "dialog");
  box.setAttribute("aria-modal", "true");
  box.setAttribute("aria-label", "Image viewer");
  box.innerHTML =
    '<button class="lb-close" aria-label="Close viewer">&times;</button>' +
    '<button class="lb-prev" aria-label="Previous image">&#8249;</button>' +
    '<figure><img alt=""><figcaption></figcaption></figure>' +
    '<button class="lb-next" aria-label="Next image">&#8250;</button>';
  document.body.appendChild(box);
  var img = box.querySelector("img"), cap = box.querySelector("figcaption"), idx = 0, last = null;

  function visible() { return items.filter(function (i) { return !i.closest("[hidden]"); }); }
  function show(i) {
    var list = visible();
    if (!list.length) return;
    idx = (i + list.length) % list.length;
    var a = list[idx];
    img.src = a.getAttribute("href");
    var inner = a.querySelector("img");
    img.alt = inner ? inner.alt : "";
    cap.textContent = a.getAttribute("data-caption") || img.alt;
  }
  function open(a) {
    last = document.activeElement;
    show(visible().indexOf(a));
    box.hidden = false;
    document.body.classList.add("no-scroll");
    box.querySelector(".lb-close").focus();
  }
  function close() { box.hidden = true; document.body.classList.remove("no-scroll"); img.removeAttribute("src"); if (last) last.focus(); }

  items.forEach(function (a) { a.addEventListener("click", function (e) { e.preventDefault(); open(a); }); });
  box.querySelector(".lb-close").addEventListener("click", close);
  box.querySelector(".lb-prev").addEventListener("click", function () { show(idx - 1); });
  box.querySelector(".lb-next").addEventListener("click", function () { show(idx + 1); });
  box.addEventListener("click", function (e) { if (e.target === box) close(); });
  document.addEventListener("keydown", function (e) {
    if (box.hidden) return;
    if (e.key === "Escape") close();
    if (e.key === "ArrowLeft") show(idx - 1);
    if (e.key === "ArrowRight") show(idx + 1);
  });
  var sx = null;
  box.addEventListener("touchstart", function (e) { sx = e.touches[0].clientX; }, { passive: true });
  box.addEventListener("touchend", function (e) {
    if (sx === null) return;
    var dx = e.changedTouches[0].clientX - sx;
    if (Math.abs(dx) > 40) show(idx + (dx < 0 ? 1 : -1));
    sx = null;
  });
})();
