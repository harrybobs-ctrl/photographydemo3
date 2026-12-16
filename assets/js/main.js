/* main.js — picks the tenant, fills business details into every page,
   keeps the tenant in internal links, builds schema, handles enquiry forms. */
(function () {
  "use strict";
  var cfg = window.SITE_CONFIG || { tenants: {} };
  var KEY = "pd_tenant";

  /* ---------- 1. Resolve tenant ---------- */
  function resolveSlug() {
    var p = new URLSearchParams(location.search);
    var s = (p.get("c") || p.get("client") || "").trim().toLowerCase();
    if (s && cfg.tenants[s]) { try { sessionStorage.setItem(KEY, s); } catch (e) {} return s; }
    if (s) console.warn("[site] Unknown customer slug:", s);
    try { var saved = sessionStorage.getItem(KEY); if (saved && cfg.tenants[saved]) return saved; } catch (e) {}
    return cfg.defaultTenant;
  }
  var slug = resolveSlug();
  var t = Object.assign({}, window.DEFAULT_TENANT || {}, cfg.tenants[slug] || {});

  function fmtPhone(d) {
    d = String(d || "").replace(/\D/g, "");
    if (d.length === 12 && d.indexOf("91") === 0) return "+91 " + d.slice(2, 7) + " " + d.slice(7);
    return d ? "+" + d : "";
  }
  var year = new Date().getFullYear();
  var since = parseInt(t.since, 10) || year;
  var areas = Array.isArray(t.areasServed) ? t.areasServed : [String(t.areasServed || t.city)];

  var tokens = {
    business: t.businessName,
    tagline: t.tagline,
    photographer: t.photographerName,
    phone: fmtPhone(t.phone),
    whatsapp: fmtPhone(t.whatsapp),
    email: t.email,
    address: t.address,
    city: t.city,
    state: t.state || "Tamil Nadu",
    areas: areas.join(", "),
    areasShort: areas.slice(0, 3).join(" · "),
    since: String(since),
    years: String(Math.max(1, year - since)) + "+",
    year: String(year),
    celebrations: t.celebrations,
    team: t.teamSize,
    awards: t.awards,
    initials: (t.businessName || "S").split(/\s+/).map(function (w) { return w[0]; }).join("").slice(0, 2).toUpperCase(),
    slug: slug,
    siteUrl: (cfg.siteUrl || "").replace(/\/$/, "")
  };
  var links = {
    tel: "tel:+" + String(t.phone).replace(/\D/g, ""),
    wa: "https://wa.me/" + String(t.whatsapp).replace(/\D/g, ""),
    mail: "mailto:" + t.email,
    maps: t.googleMapsUrl,
    facebook: t.facebook,
    instagram: t.instagram,
    youtube: t.youtube,
    pinterest: t.pinterest
  };
  window.TENANT = { slug: slug, data: t, tokens: tokens, links: links };

  /* ---------- 2. Replace {{tokens}} in text and attributes ---------- */
  var RX = /\{\{(\w+)\}\}/g;
  function sub(str, json) {
    return str.replace(RX, function (m, k) {
      if (!(k in tokens)) return m;
      var v = String(tokens[k] == null ? "" : tokens[k]);
      return json ? JSON.stringify(v).slice(1, -1) : v;
    });
  }
  function fill(root) {
    var w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null), n, list = [];
    while ((n = w.nextNode())) if (n.nodeValue.indexOf("{{") > -1) list.push(n);
    list.forEach(function (node) {
      var isJson = node.parentNode && node.parentNode.nodeName === "SCRIPT";
      node.nodeValue = sub(node.nodeValue, isJson);
    });
    var attrs = ["alt", "title", "content", "href", "aria-label", "placeholder", "value", "data-caption"];
    root.querySelectorAll("*").forEach(function (el) {
      attrs.forEach(function (a) {
        var v = el.getAttribute(a);
        if (v && v.indexOf("{{") > -1) el.setAttribute(a, sub(v));
      });
    });
  }
  document.title = sub(document.title);
  fill(document.documentElement);

  /* data-link="tel|wa|mail|maps|facebook|..." sets the href */
  document.querySelectorAll("[data-link]").forEach(function (a) {
    var k = a.getAttribute("data-link");
    var msg = a.getAttribute("data-wa-text");
    if (links[k]) a.setAttribute("href", links[k] + (k === "wa" && msg ? "?text=" + encodeURIComponent(sub(msg)) : ""));
    if (/^(wa|maps|facebook|instagram|youtube|pinterest)$/.test(k)) { a.target = "_blank"; a.rel = "noopener"; }
  });

  /* ---------- 4. Areas served lists ---------- */
  document.querySelectorAll("[data-areas]").forEach(function (box) {
    var mode = box.getAttribute("data-areas");
    var tpl = box.querySelector("template");
    if (mode === "chips") {
      box.innerHTML = areas.map(function (a) { return '<li class="chip">' + esc(a) + "</li>"; }).join("");
    } else if (tpl) {
      var html = tpl.innerHTML;
      box.innerHTML = areas.map(function (a, idx) {
        return html.replace(/\{\{area\}\}/g, esc(a)).replace(/\{\{n\}\}/g, String(idx + 1).padStart(2, "0"));
      }).join("");
      fill(box);
    }
  });
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }

  /* ---------- 3. Keep tenant on internal links ---------- */
  document.querySelectorAll("a[href]").forEach(function (a) {
    var h = a.getAttribute("href");
    if (!h || /^(https?:|mailto:|tel:|#|javascript:)/i.test(h) || a.hasAttribute("data-link")) return;
    var hash = "", i = h.indexOf("#");
    if (i > -1) { hash = h.slice(i); h = h.slice(0, i); }
    h += (h.indexOf("?") > -1 ? "&" : "?") + "c=" + encodeURIComponent(slug);
    a.setAttribute("href", h + hash);
  });

  /* ---------- 5. Schema.org LocalBusiness + ProfessionalService ---------- */
  var base = (cfg.siteUrl || "").replace(/\/$/, "");
  var ld = {
    "@context": "https://schema.org",
    "@type": ["LocalBusiness", "ProfessionalService"],
    "name": t.businessName,
    "slogan": t.tagline,
    "founder": { "@type": "Person", "name": t.photographerName },
    "telephone": tokens.phone,
    "email": t.email,
    "url": base + "/?c=" + slug,
    "image": document.querySelector('meta[property="og:image"]') ? document.querySelector('meta[property="og:image"]').content : undefined,
    "foundingDate": String(since),
    "address": { "@type": "PostalAddress", "streetAddress": t.address, "addressLocality": t.city, "addressRegion": t.state, "addressCountry": "IN" },
    "areaServed": areas.map(function (a) { return { "@type": "City", "name": a }; }),
    "hasMap": t.googleMapsUrl,
    "sameAs": [t.facebook, t.instagram, t.youtube, t.pinterest].filter(Boolean),
    "priceRange": "₹₹"
  };
  var s = document.createElement("script");
  s.type = "application/ld+json";
  s.textContent = JSON.stringify(ld);
  document.head.appendChild(s);

  /* ---------- 6. Enquiry forms -> WhatsApp ---------- */
  document.querySelectorAll("form[data-wa-form]").forEach(function (f) {
    f.addEventListener("submit", function (e) {
      e.preventDefault();
      if (!f.checkValidity()) { f.reportValidity(); return; }
      var lines = ["Hello " + t.businessName + ", I would like to check availability."];
      Array.prototype.forEach.call(f.elements, function (el) {
        if (!el.name || !el.value) return;
        var label = el.getAttribute("data-label") || el.name;
        lines.push(label + ": " + el.value);
      });
      window.open(links.wa + "?text=" + encodeURIComponent(lines.join("\n")), "_blank", "noopener");
    });
  });
  var dateInputs = document.querySelectorAll('input[type="date"]');
  var today = new Date().toISOString().slice(0, 10);
  dateInputs.forEach(function (d) { d.min = today; });

  /* ---------- 7. Modal (Check Your Date) ---------- */
  var modal = document.getElementById("date-modal");
  var lastFocus = null;
  function openModal() {
    if (!modal) return;
    lastFocus = document.activeElement;
    modal.hidden = false;
    document.body.classList.add("no-scroll");
    var first = modal.querySelector("input,select,button");
    if (first) setTimeout(function () { first.focus(); }, 30);
  }
  function closeModal() {
    if (!modal) return;
    modal.hidden = true;
    document.body.classList.remove("no-scroll");
    if (lastFocus) lastFocus.focus();
  }
  document.addEventListener("click", function (e) {
    var o = e.target.closest("[data-open-modal]");
    if (o) { e.preventDefault(); openModal(); return; }
    if (e.target.closest("[data-close-modal]") || e.target === modal) closeModal();
  });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && modal && !modal.hidden) closeModal(); });

  /* ---------- 8. FAQ accordions: one open at a time per list ---------- */
  document.querySelectorAll(".faq").forEach(function (list) {
    list.addEventListener("toggle", function (e) {
      if (e.target.open) list.querySelectorAll("details[open]").forEach(function (d) { if (d !== e.target) d.open = false; });
    }, true);
  });

  /* ---------- 9. Broken image fallback ---------- */
  document.querySelectorAll("img").forEach(function (img) {
    function bad() { img.classList.add("img-missing"); img.removeAttribute("srcset"); }
    if (img.complete && img.naturalWidth === 0 && img.getAttribute("src")) bad();
    img.addEventListener("error", bad, { once: true });
  });

  /* ---------- 10. Reveal on scroll ---------- */
  if ("IntersectionObserver" in window && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } });
    }, { rootMargin: "0px 0px -8% 0px" });
    document.querySelectorAll(".reveal").forEach(function (el) { io.observe(el); });
  } else {
    document.querySelectorAll(".reveal").forEach(function (el) { el.classList.add("in"); });
  }

  /* Go to top */
  var top = document.querySelector(".to-top");
  if (top) {
    window.addEventListener("scroll", function () { top.classList.toggle("show", scrollY > 600); }, { passive: true });
    top.addEventListener("click", function (e) { e.preventDefault(); scrollTo({ top: 0, behavior: "smooth" }); });
  }

  document.documentElement.classList.add("cfg-ready");
})();
