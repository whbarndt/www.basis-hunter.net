/* Scale \u2014 shared site script (v10, 3 Nov 2026)
   1. SITE: the site map. Every page's header and footer are built from it, so adding a
      section page means changing one entry here (status "soon" -> "live", plus href).
   2. Header (wordmark, breadcrumbs, Sections panel) and footer (site map) rendering.
   3. Small helpers shared by pages: segmented filters and table search. */
(function () {
  "use strict";

  var SITE = {
    name: "Scale",
    home: "index.html",
    // where Scale lives on the owner's website (the user, 2026-12-21): a small link back in every header
    back: { href: "https://www.basis-hunter.net/vibe-jects/", site: "basis-hunter.net", tab: "Vibe-jects" },
    updated: "26 October 2026",
    sections: [
      { id: "foundations", title: "Foundations", status: "live", href: "foundations.html",
        pages: [
          { id: "fitting", title: "Fitting and testing", href: "foundations-fitting.html" },
          { id: "mechanisms", title: "Mechanisms", href: "foundations-mechanisms.html" },
          { id: "log-bases", title: "Log bases and slopes", href: "foundations-log-bases.html" }
        ],
        blurb: "What a power law is, how to fit one honestly, and the mechanisms that produce them.",
        reports: ["Power laws, fractals and chaos", "Power law foundations and mechanisms"] },
      { id: "life", title: "Life and physiology", status: "live", href: "life.html",
        pages: [
          { id: "metabolic", title: "Metabolic scaling and networks", href: "life-metabolic.html" },
          { id: "morphology", title: "Fractal morphology", href: "life-morphology.html" },
          { id: "physiology", title: "Physiological rhythms and molecules", href: "life-physiology.html" }
        ],
        blurb: "Metabolic scaling, branching transport networks, tissue morphology and physiological rhythms.",
        reports: ["Metabolic scaling and transport networks", "Fractal morphology and its measurement", "Physiological, cellular and molecular scaling"] },
      { id: "brain", title: "Brain", status: "live", href: "brain.html",
        pages: [
          { id: "morphology", title: "Neuron and brain shape", href: "brain-morphology.html" },
          { id: "dynamics", title: "Brain dynamics and criticality", href: "brain-dynamics.html" }
        ],
        blurb: "Neuron shape and the criticality debate in brain dynamics.",
        reports: ["Fractal neurons and brain morphology", "Brain dynamics and criticality"] },
      { id: "physics", title: "Physics of scaling", status: "live", href: "physics.html",
        pages: [
          { id: "critical", title: "Critical phenomena", href: "physics-critical.html" },
          { id: "turbulence", title: "Turbulence, noise and growth", href: "physics-turbulence.html" },
          { id: "chaos", title: "Nonlinear dynamics and chaos", href: "physics-chaos.html" }
        ],
        blurb: "Critical phenomena, turbulence, growth, noise and chaos: where scaling is measured best.",
        reports: ["Critical phenomena and disordered matter", "Turbulence, noise, transport and growth", "Nonlinear dynamics, chaos and fractals"] },
      { id: "ecology", title: "Ecology and evolution", status: "live", href: "ecology.html",
        pages: [
          { id: "populations", title: "Populations and communities", href: "ecology-populations.html" },
          { id: "landscapes", title: "Movement, size and landscapes", href: "ecology-landscapes.html" }
        ],
        blurb: "Taylor's law, species\u2013area curves, body sizes and population chaos.",
        reports: ["Ecology and evolution scaling laws"] },
      { id: "earth", title: "Earth and climate", status: "live", href: "earth.html",
        pages: [
          { id: "solid", title: "Solid Earth and hazards", href: "earth-solid.html" },
          { id: "climate", title: "Fire, water, air and climate", href: "earth-climate.html" }
        ],
        blurb: "Earthquakes, fires, rivers, coastlines, clouds and climate tipping.",
        reports: ["Earth and climate scaling laws"] },
      { id: "cosmos", title: "Astrophysics and cosmology", status: "live", href: "cosmos.html",
        pages: [
          { id: "distributions", title: "Particles, stars, flares and debris", href: "cosmos-distributions.html" },
          { id: "structure", title: "Structure, galaxies and black holes", href: "cosmos-structure.html" }
        ],
        blurb: "Cosmic rays, interstellar turbulence, stellar masses and the galaxy distribution.",
        reports: ["Astrophysics and cosmology scaling laws"] },
      { id: "networks", title: "Networks, information and language", status: "live", href: "networks.html",
        pages: [
          { id: "graphs", title: "Scale-free networks and growth", href: "networks-graphs.html" },
          { id: "language", title: "Language, citations and information", href: "networks-language.html" },
          { id: "behaviour", title: "The Internet and human behaviour", href: "networks-behaviour.html" }
        ],
        blurb: "The scale-free network dispute, Zipf's law and the Internet.",
        reports: ["Networks, information and language scaling laws"] },
      { id: "economics", title: "Economics and finance", status: "live", href: "economics.html",
        pages: [
          { id: "distribution", title: "Income, wealth and firms", href: "economics-distribution.html" },
          { id: "markets", title: "Returns and market microstructure", href: "economics-markets.html" },
          { id: "risk", title: "Venture, insurance and risk", href: "economics-risk.html" }
        ],
        blurb: "Fat tails, Pareto wealth and the inverse-cubic law of returns.",
        reports: ["Economics and finance scaling laws"] },
      { id: "society", title: "Cities, society and conflict", status: "live", href: "society.html",
        pages: [
          { id: "urban", title: "Urban scaling and the pace of life", href: "society-urban.html" },
          { id: "form", title: "City sizes and urban form", href: "society-form.html" },
          { id: "conflict", title: "War, terrorism and pandemics", href: "society-conflict.html" }
        ],
        blurb: "Urban scaling, war sizes, pandemics and other contested claims.",
        reports: ["Cities, society and conflict scaling laws"] },
      { id: "technology", title: "Technology and infrastructure", status: "live", href: "technology.html",
        pages: [
          { id: "grids", title: "Power grids and engineered accidents", href: "technology-grids.html" },
          { id: "software", title: "Software and cyber incidents", href: "technology-software.html" },
          { id: "progress", title: "Learning curves and machine-learning scaling", href: "technology-progress.html" }
        ],
        blurb: "Blackouts, accidents, software, cyber risk, learning curves and machine-learning scaling.",
        reports: ["Technology and infrastructure risk scaling laws"] },
      { id: "fractals", title: "Fractals", status: "live", href: "fractals.html",
        blurb: "Exact fractals of mathematics and the finite-range fractals of nature.",
        pages: [
          { id: "mathematical", title: "Mathematical fractals", href: "fractals-mathematical.html" },
          { id: "statistical", title: "Statistical fractals", href: "fractals-statistical.html" }
        ],
        reports: ["Mathematical fractals and their geometry", "Statistical fractals in nature"] }
    ]
  };
  window.PL_SITE = SITE;

  function el(tag, attrs, html) {
    var n = document.createElement(tag);
    if (attrs) for (var k in attrs) { if (attrs[k] != null) n.setAttribute(k, attrs[k]); }
    if (html != null) n.innerHTML = html;
    return n;
  }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }

  // Wordmark glyph: a straight line on log\u2013log axes, the site's subject in one mark.
  var GLYPH = '<svg viewBox="0 0 26 26" aria-hidden="true"><rect x="1" y="1" width="24" height="24" rx="4" fill="none" stroke="currentColor" stroke-width="1.5"/>' +
    '<path d="M5 20 L21 6" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>' +
    '<circle cx="7.3" cy="18" r="1.6" fill="currentColor"/><circle cx="11.3" cy="14.5" r="1.6" fill="currentColor"/><circle cx="15.3" cy="11" r="1.6" fill="currentColor"/><circle cx="19.3" cy="7.5" r="1.6" fill="currentColor"/></svg>';

  function sectionById(id) { for (var i = 0; i < SITE.sections.length; i++) if (SITE.sections[i].id === id) return SITE.sections[i]; return null; }

  function buildHeader(h) {
    var secId = h.getAttribute("data-section");
    var pageTitle = h.getAttribute("data-page");
    var sec = sectionById(secId);
    var crumbs = "";
    if (sec) {
      crumbs = '<span class="crumb-root"><a href="' + esc(SITE.home) + '#sections">All sections</a><span class="sep">/</span></span>';
      if (pageTitle && sec.href) crumbs += '<a href="' + esc(sec.href) + '">' + esc(sec.title) + '</a><span class="sep">/</span><span aria-current="page">' + esc(pageTitle) + '</span>';
      else crumbs += '<span aria-current="page">' + esc(sec.title) + '</span>';
    }
    h.innerHTML =
      '<div class="wrap bar">' +
        '<a class="wordmark" href="' + esc(SITE.home) + '" title="' + esc(SITE.name) + '">' + GLYPH + '<span>' + esc(SITE.name) + '</span></a>' +
        '<nav class="crumbs" aria-label="Breadcrumb">' + crumbs + '</nav>' +
        '<span class="spacer"></span>' +
        (SITE.back ? '<a class="back" href="' + esc(SITE.back.href) + '">' + esc(SITE.back.site) + '<span> \u00b7 ' + esc(SITE.back.tab) + '</span></a>' : '') +
        '<button class="nav-toggle" id="nav-toggle" type="button" aria-expanded="false" aria-controls="nav-panel">Sections <span aria-hidden="true">\u25be</span></button>' +
      '</div>' +
      '<div class="nav-panel" id="nav-panel" hidden><div class="wrap grid">' + navItems(secId) + '</div></div>';
    var btn = h.querySelector("#nav-toggle"), panel = h.querySelector("#nav-panel");
    btn.addEventListener("click", function () {
      var open = panel.hidden;
      panel.hidden = !open;
      btn.setAttribute("aria-expanded", String(open));
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && !panel.hidden) { panel.hidden = true; btn.setAttribute("aria-expanded", "false"); btn.focus(); }
    });
    panel.addEventListener("click", function (e) { if (e.target.closest("a")) { panel.hidden = true; btn.setAttribute("aria-expanded", "false"); } });
  }

  function navItems(currentId) {
    return SITE.sections.map(function (s) {
      var live = s.status === "live";
      var title = live && s.href
        ? '<a class="t" href="' + esc(s.href) + '"' + (s.id === currentId ? ' aria-current="true"' : "") + '>' + esc(s.title) + '</a>'
        : '<span class="t">' + esc(s.title) + '<span class="state state--soon">In preparation</span></span>';
      var subs = (s.pages || []).map(function (p) { return '<a href="' + esc(p.href) + '">' + esc(p.title) + '</a>'; }).join("");
      return '<div class="nav-item">' + title + '<span class="d">' + esc(s.blurb) + '</span>' + (subs ? '<span class="subs">' + subs + '</span>' : "") + '</div>';
    }).join("");
  }

  function buildFooter(f) {
    // A Live badge says something only while some section is still in preparation.
    var allLive = SITE.sections.every(function (s) { return s.status === "live"; });
    var items = SITE.sections.map(function (s) {
      var live = s.status === "live";
      var head = live && s.href ? '<a class="t" href="' + esc(s.href) + '">' + esc(s.title) + '</a>' : '<span class="t">' + esc(s.title) + '</span>';
      var sub = (s.pages || []).map(function (p) { return '<a href="' + esc(p.href) + '">' + esc(p.title) + '</a>'; }).join("");
      var st = live ? (allLive ? "" : '<span class="state state--live" style="margin-left:0;justify-self:start">Live</span>') : '<span class="state state--soon" style="margin-left:0;justify-self:start">In preparation</span>';
      return '<li>' + head + st + sub + '</li>';
    }).join("");
    f.innerHTML =
      '<div class="wrap">' +
        '<h2>All sections</h2>' +
        '<ul class="sitemap">' + items + '</ul>' +
        '<h2>Research reports</h2>' +
        '<p class="small">Every claim on these pages comes from one of these reports, and each report cites its sources. Written by Claude, an AI model: check the original source before relying on a claim.</p>' +
        '<ul class="sitemap">' + SITE.sections.map(function (s) {
          return (s.reports || []).map(function (r) { return '<li><a href="report-' + reportSlug(r) + '.html">' + esc(r) + '</a></li>'; }).join("");
        }).join("") + '</ul>' +
        '<div class="foot-note">' +
          '<p><b class="ui" style="color:var(--ink)">' + esc(SITE.name) + '</b> compiles power-law and fractal phenomena across the sciences and grades each claim by the strength of its evidence. Every page states the scaling range in decades, the estimator and the status of each result.</p>' +
          '<p>Content last updated ' + esc(SITE.updated) + '. Pages marked \u201cIn preparation\u201d have finished research reports and are being turned into pages.</p>' +
        '</div>' +
      '</div>';
  }

  // The research reports are pages too (tools/build_reports.py writes report-<slug>.html; the user,
  // 2026-12-21: every claim must lead to a source). A report's name in italics anywhere on a page,
  // as in "Full research report: <i>Name</i>", becomes a link to it.
  function reportSlug(name) { return name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, ""); }
  function reportKey(name) { return name.toLowerCase().replace(/[^a-z0-9]+/g, ""); }
  function linkReports() {
    var known = {};
    SITE.sections.forEach(function (s) { (s.reports || []).forEach(function (r) { known[reportKey(r)] = "report-" + reportSlug(r) + ".html"; }); });
    var here = location.pathname.split("/").pop();
    var els = document.querySelectorAll("main i, main em, footer i, aside i");
    for (var i = 0; i < els.length; i++) {
      var el = els[i], href = known[reportKey(el.textContent)];
      if (!href || href === here || el.closest("a")) continue;
      var a = document.createElement("a"); a.href = href; a.className = "report-link";
      el.parentNode.insertBefore(a, el); a.appendChild(el);
    }
  }

  // A row stays visible only if it passes both the active filter and the search.
  function applyHidden(r) { r.hidden = r.hasAttribute("data-out-filter") || r.hasAttribute("data-out-search"); }

  // Segmented filter: <div class="seg" data-filter-target="#list" data-attr="kind"> buttons with data-value
  function initSegs() {
    var segs = document.querySelectorAll(".seg[data-filter-target]");
    Array.prototype.forEach.call(segs, function (seg) {
      var target = document.querySelector(seg.getAttribute("data-filter-target"));
      var attr = seg.getAttribute("data-attr") || "kind";
      if (!target) return;
      seg.addEventListener("click", function (e) {
        var b = e.target.closest("button"); if (!b) return;
        Array.prototype.forEach.call(seg.querySelectorAll("button"), function (x) { x.setAttribute("aria-pressed", String(x === b)); });
        var v = b.getAttribute("data-value");
        Array.prototype.forEach.call(target.children, function (c) {
          if (c.tagName === "THEAD") return;
          var rows = c.tagName === "TBODY" ? c.children : [c];
          Array.prototype.forEach.call(rows, function (r) {
            var vals = (r.getAttribute("data-" + attr) || "").split(" ");
            r.toggleAttribute("data-out-filter", !(v === "all" || vals.indexOf(v) !== -1));
            applyHidden(r);
          });
        });
      });
    });
  }

  // Table search: <input class="search" data-search-target="#table-id">
  function initSearch() {
    var inputs = document.querySelectorAll("input[data-search-target]");
    Array.prototype.forEach.call(inputs, function (inp) {
      var t = document.querySelector(inp.getAttribute("data-search-target"));
      if (!t) return;
      inp.addEventListener("input", function () {
        var q = inp.value.trim().toLowerCase();
        Array.prototype.forEach.call(t.querySelectorAll("tbody tr"), function (r) {
          r.toggleAttribute("data-out-search", q ? r.textContent.toLowerCase().indexOf(q) === -1 : false);
          applyHidden(r);
        });
      });
    });
  }

  // A headline that is a long sentence is set smaller (site.css, h1[data-long]), never larger:
  // where the page's own size is already below the rule's, the headline is left as it is.
  function markLongHeadline() {
    var h1 = document.querySelector("h1"); if (!h1) return;
    var n = h1.textContent.replace(/\s+/g, " ").trim().length;
    if (n <= 70) return;
    var own = parseFloat(window.getComputedStyle(h1).fontSize);
    h1.setAttribute("data-long", n > 110 ? "2" : "1");
    if (parseFloat(window.getComputedStyle(h1).fontSize) >= own) h1.removeAttribute("data-long");
  }

  // Phones: the rows of filters above a chart (each a .flab label and its buttons) fold behind one
  // Filter button that names the filters in use. The rows only move; their buttons keep working.
  function foldFilters() {
    if (!window.matchMedia || !window.matchMedia("(max-width: 600px)").matches) return;
    var groups = [];
    Array.prototype.forEach.call(document.querySelectorAll(".flab"), function (lab) {
      if (lab.closest(".filter-fold")) return;
      var box = lab.parentElement, items;
      if (box.classList.contains("frow")) { items = [box]; box = box.parentElement; }
      else { items = [lab]; if (lab.nextElementSibling) items.push(lab.nextElementSibling); }
      var g = groups.filter(function (x) { return x.box === box; })[0];
      if (!g) { g = { box: box, items: [] }; groups.push(g); }
      items.forEach(function (it) { if (g.items.indexOf(it) === -1) g.items.push(it); });
    });
    groups.forEach(function (g) {
      var fold = document.createElement("details"), sum = document.createElement("summary");
      fold.className = "filter-fold";
      fold.appendChild(sum);
      g.box.insertBefore(fold, g.items[0]);
      g.items.forEach(function (it) { fold.appendChild(it); });
      function name() {
        var on = Array.prototype.filter.call(fold.querySelectorAll('button[aria-pressed="true"]'), function (b) {
          return ["all", "any", ""].indexOf((b.getAttribute("data-value") || "").toLowerCase()) === -1;
        });
        sum.textContent = on.length ? "Filter: " + on.map(function (b) { return b.textContent.trim(); }).join(", ") : "Filter";
      }
      fold.addEventListener("click", function () { setTimeout(name, 0); });
      name();
    });
  }

  function init() {
    var h = document.getElementById("site-header"); if (h) buildHeader(h);
    var f = document.getElementById("site-footer"); if (f) buildFooter(f);
    markLongHeadline();
    linkReports();
    initSegs(); initSearch();
    foldFilters();
    window.addEventListener("load", foldFilters);   // rows a page script adds after this one
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
})();
