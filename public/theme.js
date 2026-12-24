// Runs before the page paints so the saved theme never flashes.
(function () {
  var saved = null;
  try {
    saved = localStorage.getItem("importhub-theme");
  } catch {
    // Storage can be blocked; fall back to the system setting.
  }
  var dark =
    saved === "dark" ||
    (saved !== "light" && matchMedia("(prefers-color-scheme: dark)").matches);
  document.documentElement.dataset.theme = dark ? "dark" : "light";
})();
