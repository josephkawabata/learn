/* Shared light/dark theme. The choice is stored in localStorage under aiu.theme. */
(function () {
  var KEY = "aiu.theme";

  function preferred() {
    try {
      return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
    } catch (e) {
      return "light";
    }
  }

  function shown() {
    return document.documentElement.getAttribute("data-theme") || preferred();
  }

  function paint(theme) {
    if (theme === "light" || theme === "dark") document.documentElement.setAttribute("data-theme", theme);
    else document.documentElement.removeAttribute("data-theme");
    var button = document.querySelector("[data-theme-toggle]");
    if (!button) return;
    var mode = shown();
    button.textContent = mode === "dark" ? "Light" : "Dark";
    button.setAttribute("aria-pressed", mode === "dark" ? "true" : "false");
    button.setAttribute("aria-label", mode === "dark" ? "Switch to light theme" : "Switch to dark theme");
  }

  var saved = null;
  try { saved = localStorage.getItem(KEY); } catch (e) { saved = null; }
  paint(saved === "light" || saved === "dark" ? saved : null);

  document.addEventListener("click", function (event) {
    var button = event.target && event.target.closest && event.target.closest("[data-theme-toggle]");
    if (!button) return;
    var next = shown() === "dark" ? "light" : "dark";
    paint(next);
    try { localStorage.setItem(KEY, next); } catch (e) { /* private mode */ }
  });

  document.addEventListener("DOMContentLoaded", function () {
    paint(document.documentElement.getAttribute("data-theme"));
  });
})();
