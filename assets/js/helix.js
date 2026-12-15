/* =====================================================================
   ETC Lab — "Helix" trial layer, home page only (body.helix)
   1. stats row with counters, numbers taken from the site data
   2. fade-up + stagger on scroll
   Remove this file, helix.css and class="helix" to return to the old home page.
   ===================================================================== */
(function () {
  var E = window.ETC || {}, $$ = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };
  var still = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  function T3(en, id, ja) { return '<span data-l="en">' + en + '</span><span data-l="id">' + id + '</span><span data-l="ja">' + ja + "</span>"; }

  /* ---------- 1. stats: only real numbers from data-lab.js / data-records.js ---------- */
  var box = document.getElementById("hx-stats");
  if (box) {
    var alumni = {}, countries = {};
    function slug(s) { return s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, ""); }
    (E.alumni || []).forEach(function (a) { if (a && a.name) alumni[slug(a.name)] = 1; });
    var now = E.alumniNow || {};
    Object.keys(now).forEach(function (k) { if (now[k] && now[k].country) countries[now[k].country] = 1; });
    var S = [
      [(E.members || []).length, T3("Current researchers", "Peneliti aktif", "在籍メンバー"), "people.html"],
      [Object.keys(alumni).length, T3("Alumni", "Alumni", "修了生"), "alumni.html"],
      [(E.projects || []).length, T3("Research projects", "Proyek riset", "研究課題"), "projects.html"],
      [Object.keys(countries).length, T3("Countries our alumni work in", "Negara tempat alumni berkarya", "修了生の活躍国"), "alumni.html#map"]
    ].filter(function (s) { return s[0] > 0; });
    box.innerHTML = '<div class="hx-grid">' + S.map(function (s, i) {
      return '<a class="hx-stat hx-fade" style="--d:' + (i * 0.1) + 's" href="' + s[2] + '"><b data-count="' + s[0] + '">' + (still ? s[0] : 0) + "</b><span>" + s[1] + "</span></a>";
    }).join("") + "</div>";
  }
  function count(el) {
    var n = +el.getAttribute("data-count"), t0 = null;
    function step(t) { if (!t0) t0 = t; var p = Math.min(1, (t - t0) / 1500); el.textContent = Math.round(n * (1 - Math.pow(1 - p, 3))); if (p < 1) requestAnimationFrame(step); }
    requestAnimationFrame(step);
  }

  /* ---------- 2. fade-up with stagger ---------- */
  ["#main > section:not(.hero):not(.hx-stats) .sec-head", "#main .split > *", ".sectors > div", "[data-render=areas] > *", ".pipeline > li", "[data-render=news] > *", ".band", "#main .embed"].forEach(function (sel) {
    $$(sel).forEach(function (el, i) { el.classList.add("hx-fade"); el.style.setProperty("--d", (i % 6) * 0.1 + "s"); });
  });
  var items = $$(".hx-fade");
  if (still || !("IntersectionObserver" in window)) {
    items.forEach(function (el) { el.classList.add("hx-in"); });
    return;
  }
  var io = new IntersectionObserver(function (en) {
    en.forEach(function (x) {
      if (!x.isIntersecting) return;
      x.target.classList.add("hx-in"); io.unobserve(x.target);
      $$("[data-count]", x.target).concat(x.target.hasAttribute("data-count") ? [x.target] : []).forEach(count);
    });
  }, { rootMargin: "0px 0px -50px 0px", threshold: 0.05 });
  items.forEach(function (el) { io.observe(el); });

  /* header: add a shadow once the page scrolls */
  var head = document.querySelector(".site-head");
  if (head) window.addEventListener("scroll", function () { head.classList.toggle("hx-scrolled", window.scrollY > 8); }, { passive: true });
})();
