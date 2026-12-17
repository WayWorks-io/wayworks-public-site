// The light and dark switch. Loaded in the head so a saved choice applies before the first paint.
// With no saved choice, or with scripts off, the pages follow the system setting.
(function () {
  "use strict";
  var KEY = "wayworks-theme";
  var GROUND = { light: "#ffffff", dark: "#161616" };
  var root = document.documentElement;
  var system = window.matchMedia("(prefers-color-scheme: dark)");

  function systemTheme() { return system.matches ? "dark" : "light"; }
  function current() { return root.getAttribute("data-theme") || systemTheme(); }

  function read() {
    try {
      var saved = localStorage.getItem(KEY);
      return saved === "light" || saved === "dark" ? saved : null;
    } catch (e) { return null; }
  }

  // Choosing what the system already shows clears the saved choice, so the page follows the system again.
  function choose(theme) {
    var override = theme === systemTheme() ? null : theme;
    if (override) root.setAttribute("data-theme", override);
    else root.removeAttribute("data-theme");
    try {
      if (override) localStorage.setItem(KEY, override);
      else localStorage.removeItem(KEY);
    } catch (e) { /* storage unavailable: the choice lasts for this page */ }
    show();
  }

  function show() {
    var theme = current();
    document.querySelectorAll('meta[name="theme-color"]').forEach(function (meta) {
      meta.content = GROUND[theme];
    });
    var button = document.querySelector(".theme-toggle");
    if (button) button.setAttribute("aria-label", theme === "dark" ? "Switch to light theme" : "Switch to dark theme");
  }

  root.classList.add("js");
  var saved = read();
  if (saved) root.setAttribute("data-theme", saved);

  document.addEventListener("DOMContentLoaded", function () {
    show();
    document.querySelector(".theme-toggle").addEventListener("click", function () {
      choose(current() === "dark" ? "light" : "dark");
    });
    system.addEventListener("change", show);
  });
})();
