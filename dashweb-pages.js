(function () {
  "use strict";
  var T = window.DW_T || { fr: {}, en: {} };
  var root = document.documentElement;
  var lang = "fr";
  try {
    var sv = localStorage.getItem("snx-lang");
    if (sv === "en" || sv === "fr") lang = sv;
  } catch (e) {}

  function syncThemeBtn() {
    var b = document.getElementById("theme-toggle");
    if (!b) return;
    var t = T[lang] || {};
    var light = root.getAttribute("data-theme") === "light";
    b.textContent = light ? "🌙" : "☀️";
    var label = light ? (t.themeToDark || "Thème sombre") : (t.themeToLight || "Thème clair");
    b.setAttribute("aria-label", label);
    b.title = label;
  }

  function applyLang() {
    var t = T[lang] || {};
    root.lang = lang;
    document.querySelectorAll("[data-t]").forEach(function (el) {
      var k = el.getAttribute("data-t");
      if (Object.prototype.hasOwnProperty.call(t, k)) el.textContent = t[k];
    });
    document.querySelectorAll("[data-t-aria]").forEach(function (el) {
      var k = el.getAttribute("data-t-aria");
      if (Object.prototype.hasOwnProperty.call(t, k)) el.setAttribute("aria-label", t[k]);
    });
    if (t.pageTitle) document.title = t.pageTitle;
    var md = document.querySelector('meta[name="description"]');
    if (md && t.metaDesc) md.setAttribute("content", t.metaDesc);
    document.querySelectorAll(".lang button").forEach(function (b) {
      b.setAttribute("aria-pressed", b.dataset.l === lang ? "true" : "false");
    });
    syncThemeBtn();
  }

  try {
    var savedTheme = localStorage.getItem("dashweb-pages-theme");
    if (savedTheme === "light" || savedTheme === "dark") root.setAttribute("data-theme", savedTheme);
  } catch (e) {}

  var themeBtn = document.getElementById("theme-toggle");
  if (themeBtn) {
    themeBtn.addEventListener("click", function () {
      var light = root.getAttribute("data-theme") === "light";
      var next = light ? "dark" : "light";
      root.setAttribute("data-theme", next);
      try { localStorage.setItem("dashweb-pages-theme", next); } catch (e) {}
      syncThemeBtn();
    });
  }

  document.querySelectorAll(".lang button").forEach(function (b) {
    b.addEventListener("click", function () {
      var next = b.dataset.l;
      if (next !== "fr" && next !== "en") return;
      lang = next;
      try { localStorage.setItem("snx-lang", lang); } catch (e) {}
      applyLang();
    });
  });

  applyLang();
})();
