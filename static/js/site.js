(function () {
  // The page is static: past New Year's Eve, move the year on without a new build.
  var year = document.getElementById("year");
  var now = new Date().getFullYear();
  if (year && now > Number(year.textContent)) year.textContent = now;

  var button = document.getElementById("theme-toggle");
  if (!button) return;
  button.addEventListener("click", function () {
    var root = document.documentElement;
    var next = root.classList.contains("dark") ? "light" : "dark";
    root.classList.remove("light", "dark");
    root.classList.add(next);
    try { localStorage.setItem("theme", next); } catch (e) {}
  });
})();
