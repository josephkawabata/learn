/* Renders the AI University catalog from data/courses.js. */
(function () {
  var catalog = window.AIU_CATALOG;
  if (!catalog) return;

  function esc(value) {
    return String(value).replace(/[&<>"']/g, function (ch) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch];
    });
  }

  function readProgress(item) {
    if (!item.progress) return null;
    var raw;
    try { raw = localStorage.getItem(item.progress.key); } catch (e) { return null; }
    if (!raw) return null;
    var data;
    try { data = JSON.parse(raw); } catch (e) { return null; }
    var total = item.progress.total;
    if (item.progress.kind === "stillmath") {
      var solved = 0;
      var touched = 0;
      var pattern = item.progress.match ? new RegExp(item.progress.match) : null;
      var seen = {};
      Object.keys(data || {}).forEach(function (id) {
        if (pattern && !pattern.test(id)) return;
        var status = data[id] && data[id].s;
        if (!status || status === "new") return;
        seen[id] = status;
        touched += 1;
        if (status === "solved") solved += 1;
      });
      if (item.id === "math-fundamentals") {
        var genRaw;
        try { genRaw = localStorage.getItem("stillmath.generator.v1"); } catch (e) { genRaw = null; }
        var gen = {};
        try { gen = genRaw ? JSON.parse(genRaw) : {}; } catch (e) { gen = {}; }
        ["basic-algebra", "complete-square", "quad-one-easy", "quad-one-medium", "quad-two", "deg-easy", "deg-medium", "deg-hard", "unit-circle", "double-easy", "double-medium", "count-principle", "count-perm", "count-comb", "count-perm-vs-comb", "count-restrict", "count-multistep"].forEach(function (id) {
          var row = gen[id];
          if (!row || !row.attempted) return;
          if (seen[id]) return;
          touched += 1;
          if (row.correct > 0) solved += 1;
        });
      }
      return { solved: solved, touched: touched, total: total, href: item.href };
    }
    if (item.progress.kind === "apcsp") {
      var tally = data && data.tally ? data.tally : {};
      var solvedSets = 0;
      var touchedSets = 0;
      Object.keys(tally).forEach(function (id) {
        var row = tally[id];
        if (!row || !row.attempted) return;
        touchedSets += 1;
        if (row.correct > 0) solvedSets += 1;
      });
      return { solved: solvedSets, touched: touchedSets, total: total, href: item.href };
    }
    if (item.progress.kind === "pyfinance") {
      var done = data && data.done ? data.done : {};
      var count = Object.keys(done).length;
      var href = item.href;
      if (count > 0 && data.resume && data.resume.lessonId) {
        href = item.href + "#" + data.resume.lessonId + "/" + (data.resume.exIdx || 0);
      }
      var drafts = data && data.st ? Object.keys(data.st).length : 0;
      return { solved: count, touched: count || drafts, total: total, href: href };
    }
    return null;
  }

  function card(item) {
    var progress = readProgress(item);
    var href = progress && progress.href ? progress.href : item.href;
    var cta = item.external ? "Open" : (progress && progress.touched ? "Continue" : "Start");
    var tags = item.tags.map(function (tag) { return "<li>" + esc(tag) + "</li>"; }).join("");
    var meter = "";
    if (progress && progress.touched && progress.total) {
      var pct = Math.max(0, Math.min(100, Math.round((100 * progress.solved) / progress.total)));
      meter =
        '<p class="progress-label">' + progress.solved + " of " + progress.total + " solved</p>" +
        '<div class="meter" role="progressbar" aria-valuemin="0" aria-valuemax="' + progress.total +
        '" aria-valuenow="' + progress.solved + '" aria-label="' + esc(item.title) + ' progress">' +
        '<span style="width:' + pct + '%"></span></div>';
    }
    var external = item.external ? '<span class="ext">External</span>' : "";
    return (
      '<a class="card-link" href="' + esc(href) + '">' +
        '<div class="card-top"><h3>' + esc(item.title) + "</h3>" + external + "</div>" +
        '<p class="size">' + esc(item.size) + "</p>" +
        '<p class="desc">' + esc(item.description) + "</p>" +
        "<ul class=\"tags\">" + tags + "</ul>" +
        meter +
        '<p class="card-foot"><span class="cta">' + cta + "</span></p>" +
      "</a>"
    );
  }

  var mission = document.getElementById("mission");
  if (mission && catalog.mission) mission.textContent = catalog.mission;
  document.getElementById("course-list").innerHTML = catalog.courses.map(card).join("");
  document.getElementById("practice-list").innerHTML = catalog.practice.map(card).join("");
})();
