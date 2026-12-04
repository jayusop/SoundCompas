(function () {
  var cfg = window.SITE_CONFIG || {};
  var repo = cfg.repo || "jayusop/SoundCompas";
  var srcRepo = cfg.sourceRepo || "jayusop/SoundCompas-Dev";
  var srcBase = "https://github.com/" + srcRepo;
  var base = "https://github.com/" + repo;
  var branch = cfg.branch || "main";
  var links = {
    source:   srcBase,
    site:     base,
    releases: base + "/releases",
    download: base + "/releases/latest",
    "download-win": base + "/releases/latest",
    issues:   base + "/issues",
    license:  base + "/blob/" + branch + "/LICENSE",
    notices:  base + "/blob/" + branch + "/THIRD_PARTY_NOTICES.md"
  };
  var texts = { source: srcBase, clone: srcBase + ".git", "repo-name": srcRepo.split("/")[1] };

  document.querySelectorAll("[data-link]").forEach(function (a) {
    var href = links[a.getAttribute("data-link")];
    if (href) a.href = href;
  });
  document.querySelectorAll("[data-text]").forEach(function (el) {
    var t = texts[el.getAttribute("data-text")];
    if (t) el.textContent = t;
  });

  // ---- language toggle (remembers choice; defaults to browser language) ----
  var root = document.documentElement;
  var release = null;
  function showVersion() {
    var el = document.getElementById("ver");
    if (!el) return;
    var ko = root.getAttribute("data-lang") === "ko";
    if (release) {
      var d = new Date(release.published_at);
      var date = d.toLocaleDateString(ko ? "ko-KR" : "en-US", { year: "numeric", month: "short", day: "numeric" });
      el.textContent = (ko ? "최신 버전 " : "Latest ") + release.tag_name + " · " + date;
    } else {
      el.textContent = (ko ? "버전 " : "Version ") + (cfg.fallbackVersion || "");
    }
  }
  function setLang(l) {
    root.setAttribute("data-lang", l);
    root.setAttribute("lang", l);
    document.querySelectorAll("[data-set-lang]").forEach(function (b) {
      b.classList.toggle("on", b.getAttribute("data-set-lang") === l);
    });
    try { localStorage.setItem("soundcompas-lang", l); } catch (e) {}
    showVersion();
  }
  var saved = null;
  try { saved = localStorage.getItem("soundcompas-lang"); } catch (e) {}
  var nav = (navigator.language || "en").toLowerCase();
  document.querySelectorAll("[data-set-lang]").forEach(function (b) {
    b.addEventListener("click", function () { setLang(b.getAttribute("data-set-lang")); });
  });
  setLang(saved || (nav.indexOf("ko") === 0 ? "ko" : "en"));

  // ---- latest release from the GitHub API ----
  if (repo.indexOf("YOUR-ACCOUNT") !== 0 && window.fetch) {
    fetch("https://api.github.com/repos/" + repo + "/releases/latest")
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (j) {
        if (!j || !j.tag_name) return;
        release = j;
        showVersion();
        // Point the download buttons straight at the macOS (Universal) zip and the Windows x64 installer if attached.
        var assets = (j.assets || []).filter(function (a) { return !/source|src/i.test(a.name); });
        function pick(res) {
          for (var i = 0; i < res.length; i++) {
            var hit = assets.filter(function (a) { return res[i].test(a.name); })[0];
            if (hit) return hit;
          }
          return null;
        }
        var mac = pick([/mac.*universal.*\.(zip|dmg|pkg)$/i, /mac.*\.(zip|dmg|pkg)$/i]);
        var win = pick([/win.*x64.*\.exe$/i, /\.exe$/i, /win.*x64.*\.zip$/i]);
        if (mac) document.querySelectorAll('[data-link="download"]').forEach(function (a) { a.href = mac.browser_download_url; });
        document.querySelectorAll('[data-link="download-win"]').forEach(function (a) {
          if (win) { a.href = win.browser_download_url; a.hidden = false; } else { a.hidden = true; }
        });
      })
      .catch(function () {});
  }

  // ---- copy buttons on code blocks ----
  document.querySelectorAll("pre").forEach(function (pre) {
    var b = document.createElement("button");
    b.className = "copy"; b.type = "button"; b.textContent = "copy";
    b.addEventListener("click", function () {
      var txt = pre.querySelector("code").innerText.split("\n")
        .filter(function (l) { return !/^\s*#/.test(l); }).join("\n").trim();
      if (navigator.clipboard) navigator.clipboard.writeText(txt).then(function () {
        b.textContent = "copied"; setTimeout(function () { b.textContent = "copy"; }, 1400);
      }).catch(function () {});
    });
    pre.appendChild(b);
  });
})();
