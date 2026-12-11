/*
 * Runs before first paint (loaded as a classic, blocking script in <head>).
 * Dark is the default; only an explicit saved "light" overrides it.
 * Keep STORAGE_KEY in sync with js/theme.js.
 */
(function () {
  var STORAGE_KEY = "theme";
  var saved = null;
  try { saved = localStorage.getItem(STORAGE_KEY); } catch (e) { /* storage blocked */ }
  document.documentElement.dataset.theme = saved === "light" ? "light" : "dark";
})();
