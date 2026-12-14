/* Gamjas studio site — language, motion, galleries and the in-page game player. */
(function () {
  "use strict";
  var root = document.documentElement;
  root.classList.add("js");
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)");

  /* ---------- games ---------- */
  var GAMES = {
    ashen:  { url: "https://bravopotatojr-star.github.io/ashen-savior/game_v3/", ko: "재의 구원자 · ASHEN SAVIOR", en: "ASHEN SAVIOR · 재의 구원자" },
    amigos: { url: "https://bravopotatojr-star.github.io/amigos-paraiso/", ko: "AMIGOS PARAÍSO", en: "AMIGOS PARAÍSO" },
    v1:     { url: "https://bravopotatojr-star.github.io/ashen-savior/game_v1/", ko: "재의 구원자 V1 · 프로토타입", en: "Ashen Savior V1 · Prototype" },
    v2:     { url: "https://bravopotatojr-star.github.io/ashen-savior/game_v2/", ko: "재의 구원자 V2 · 프로토타입", en: "Ashen Savior V2 · Prototype" }
  };
  // On GitHub Pages the games share this origin, so load them by path (same origin).
  // Elsewhere use the live Pages URL. Dev: ?local=1 on a local publish-root server loads local copies.
  var PAGES = "https://bravopotatojr-star.github.io";
  var SAME = location.origin === PAGES || (/^(localhost|127\.0\.0\.1)$/.test(location.hostname) && /[?&]local=1/.test(location.search));
  function gameUrl(u) { return SAME ? u.replace(PAGES, "") : u; }
  function lang() { return root.getAttribute("data-lang") === "en" ? "en" : "ko"; }

  /* ---------- language toggle ---------- */
  var langBtn = document.getElementById("langBtn");
  function setLang(l) {
    root.setAttribute("data-lang", l);
    root.lang = l;
    try { localStorage.setItem("gamjas-lang", l); } catch (e) {}
    langBtn.setAttribute("aria-label", l === "ko" ? "Switch to English" : "한국어로 보기");
    if (current) document.getElementById("playerTitle").textContent = GAMES[current][l];
  }
  langBtn.addEventListener("click", function () { setLang(lang() === "ko" ? "en" : "ko"); });

  /* ---------- header ---------- */
  var top = document.getElementById("top");
  function onScroll() { top.classList.toggle("solid", window.scrollY > 40); }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---------- reveal on scroll ---------- */
  var reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && !reduce.matches) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add("in"); });
  }

  /* ---------- galleries ---------- */
  document.querySelectorAll("[data-gallery]").forEach(function (g) {
    var main = g.querySelector(".gal-main img");
    var btns = g.querySelectorAll(".gal-thumbs button");
    btns.forEach(function (b) {
      b.addEventListener("click", function () {
        btns.forEach(function (o) { o.setAttribute("aria-pressed", o === b ? "true" : "false"); });
        main.src = b.getAttribute("data-src");
        main.alt = b.getAttribute("data-alt");
      });
    });
  });

  /* ---------- ember sparks in the hero (skipped for reduced motion) ---------- */
  (function sparks() {
    var cv = document.getElementById("sparks");
    if (!cv || !cv.getContext) return;
    var ctx = cv.getContext("2d"), parts = [], w = 0, h = 0, dpr = 1, raf = 0, visible = true;
    function size() {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = cv.clientWidth; h = cv.clientHeight;
      cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    function spawn(initial) {
      return {
        x: Math.random() * w,
        y: initial ? Math.random() * h : h + 10,
        r: 0.6 + Math.random() * 1.8,
        vy: 12 + Math.random() * 30,
        sway: Math.random() * Math.PI * 2,
        life: 0, max: 5 + Math.random() * 7
      };
    }
    function frame(t0) {
      var last = t0;
      function step(t) {
        var dt = Math.min(0.05, (t - last) / 1000); last = t;
        ctx.clearRect(0, 0, w, h);
        for (var i = 0; i < parts.length; i++) {
          var p = parts[i];
          p.life += dt; p.y -= p.vy * dt; p.sway += dt * 1.3;
          if (p.vx) { p.x += p.vx * dt; p.vx *= 0.96; p.vy *= 0.985; }
          var x = p.x + Math.sin(p.sway) * 14;
          var a = Math.sin(Math.min(1, p.life / p.max) * Math.PI);
          if (p.life > p.max || p.y < -10) { if (p.tmp) { parts.splice(i, 1); i--; } else parts[i] = spawn(false); continue; }
          ctx.beginPath();
          ctx.fillStyle = "rgba(255," + (120 + (p.r * 30) | 0) + ",42," + (a * 0.85).toFixed(3) + ")";
          ctx.shadowColor = "rgba(255,138,42,.9)"; ctx.shadowBlur = 8;
          ctx.arc(x, p.y, p.r, 0, Math.PI * 2); ctx.fill();
        }
        if (visible) raf = requestAnimationFrame(step); else raf = 0;
      }
      raf = requestAnimationFrame(step);
    }
    function start() {
      if (reduce.matches || raf) return;
      size();
      var n = Math.round(Math.min(70, Math.max(24, w / 22)));
      parts = []; for (var i = 0; i < n; i++) parts.push(spawn(true));
      frame(performance.now());
    }
    window.addEventListener("resize", function () { if (raf) size(); });
    // sound-logo flourish: a puff of embers from the wordmark
    document.addEventListener("gamjas:burst", function (e) {
      if (reduce.matches || !raf) return;
      var r = cv.getBoundingClientRect(), cx = e.detail.x - r.left, cy = e.detail.y - r.top;
      for (var i = 0; i < 46; i++) {
        var a = Math.random() * Math.PI * 2, sp = 60 + Math.random() * 220;
        parts.push({ x: cx, y: cy, r: 0.8 + Math.random() * 2.2, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp * 0.7 + 30, sway: 0, life: 0, max: 1.2 + Math.random() * 1.4, tmp: true });
      }
    });
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(function (es) {
        visible = es[0].isIntersecting;
        if (visible) start();
      }).observe(cv);
    } else start();
    reduce.addEventListener && reduce.addEventListener("change", function () { if (reduce.matches) { cancelAnimationFrame(raf); raf = 0; ctx.clearRect(0, 0, w, h); } else start(); });
  })();

  /* ---------- in-page player ----------
     Council decision: games own Esc and Tab, and a cross-origin iframe swallows key
     presses anyway, so closing is a visible ✕ button that is always on screen.
     Esc closes only while focus is on the site's own bar (not inside the game). */
  var player = document.getElementById("player");
  var stage = document.getElementById("playerStage");
  var loading = document.getElementById("playerLoading");
  var closeBtn = document.getElementById("playerClose");
  var newTab = document.getElementById("playerNew");
  var fsBtn = document.getElementById("playerFs");
  var current = null, opener = null, frame = null;
  var touchOnly = window.matchMedia("(hover: none) and (pointer: coarse)");

  function openGame(id, from) {
    var g = GAMES[id];
    if (!g) return;
    if (g.desktopOnly && touchOnly.matches) return;
    current = id; opener = from || document.activeElement;
    document.getElementById("playerTitle").textContent = g[lang()];
    newTab.href = gameUrl(g.url);
    loading.hidden = false;
    frame = document.createElement("iframe");
    frame.src = gameUrl(g.url);
    frame.title = g[lang()];
    frame.setAttribute("allow", "autoplay; fullscreen; gamepad");
    frame.addEventListener("load", function () {
      loading.hidden = true;
      focusGame();
    });
    stage.appendChild(frame);
    player.hidden = false;
    barStart();
    document.body.classList.add("playing");
    if (history.replaceState) history.replaceState(null, "", "#play-" + id);
    focusGame();
  }
  function focusGame() {
    if (!frame) return;
    try { frame.focus(); } catch (e) {}
    try { frame.contentWindow && frame.contentWindow.focus(); } catch (e) {}
  }
  function closeGame() {
    if (!current) return;
    if (document.fullscreenElement && document.exitFullscreen) document.exitFullscreen().catch(function () {});
    if (frame) { frame.src = "about:blank"; frame.remove(); frame = null; } // removing the frame stops its audio
    barStop();
    player.hidden = true;
    document.body.classList.remove("playing");
    current = null;
    if (history.replaceState) history.replaceState(null, "", location.pathname + location.search);
    if (opener && opener.focus) opener.focus();
  }

  document.addEventListener("click", function (e) {
    var b = e.target.closest && e.target.closest("[data-play]");
    if (b) { e.preventDefault(); openGame(b.getAttribute("data-play"), b); }
  });
  closeBtn.addEventListener("click", closeGame);
  fsBtn.addEventListener("click", function () {
    if (document.fullscreenElement) { document.exitFullscreen(); return; }
    if (player.requestFullscreen) player.requestFullscreen().then(focusGame).catch(function () {});
  });
  // Esc reaches the site only when focus is on the site (the game keeps its own Esc)
  document.addEventListener("keydown", function (e) {
    if (!current) return;
    if (e.key === "Escape") { e.preventDefault(); closeGame(); }
    if (e.key === "Tab") { // keep focus inside the dialog: bar buttons, then back into the game
      var f = [newTab, fsBtn, closeBtn].filter(function (el) { return el.offsetParent !== null; });
      var i = f.indexOf(document.activeElement);
      if (e.shiftKey ? i <= 0 : i === f.length - 1) { e.preventDefault(); focusGame(); }
    }
  });
  /* ---------- mobile: the top bar gets out of the way (D-233 ④) ----------
     Touch or narrow screens: the bar shows for 2 s after a game opens, then slides up so the
     game fills the screen. It returns when the game posts {gamjas:'pause'} and leaves again on
     {gamjas:'resume'}. A swipe down from the top edge or a tap on the grab handle shows it for
     4 s (works for games that send nothing, e.g. V1/V2). PC: the bar always stays. */
  var bar = player.querySelector(".player-bar");
  var grab = document.getElementById("playerGrab");
  var narrow = window.matchMedia("(max-width: 760px)");
  var barTimer = 0, gamePaused = false, auto = false;
  function wantsAuto() { return touchOnly.matches || narrow.matches; }
  function barShow(ms) {
    clearTimeout(barTimer);
    player.classList.remove("bar-off");
    if (auto && ms && !gamePaused) barTimer = setTimeout(barHide, ms);
  }
  function barHide() {
    clearTimeout(barTimer);
    if (!auto || gamePaused || bar.contains(document.activeElement)) return;
    player.classList.add("bar-off");
  }
  function barStart() {
    auto = wantsAuto(); gamePaused = false;
    player.classList.toggle("auto", auto);
    barShow(2000);
  }
  function barStop() { clearTimeout(barTimer); auto = false; gamePaused = false; player.classList.remove("auto", "bar-off"); }
  window.addEventListener("message", function (e) {
    if (!frame || e.source !== frame.contentWindow) return;           // only our game frame
    if (e.origin !== location.origin && e.origin !== PAGES) return;
    var m = e.data && e.data.gamjas;
    if (m === "pause") { gamePaused = true; barShow(0); }
    else if (m === "resume") { gamePaused = false; if (auto) barTimer = setTimeout(barHide, 600); }
  });
  grab.addEventListener("click", function () { barShow(4000); });
  // swipe down from the very top edge (the strip sits above the game's top 18 px)
  var sy = null;
  grab.parentNode.addEventListener("touchstart", function (e) { sy = e.touches[0].clientY; }, { passive: true });
  grab.parentNode.addEventListener("touchmove", function (e) { if (sy != null && e.touches[0].clientY - sy > 24) { sy = null; barShow(4000); } }, { passive: true });
  grab.parentNode.addEventListener("touchend", function () { sy = null; }, { passive: true });
  bar.addEventListener("focusin", function () { barShow(0); });
  bar.addEventListener("focusout", function () { if (auto && !gamePaused) barTimer = setTimeout(barHide, 4000); });
  bar.addEventListener("pointerdown", function () { if (auto && !gamePaused) barShow(4000); });

  // install links: on Pages open the game by same-origin path (its own app scope), keep ?install=1
  document.querySelectorAll("[data-install]").forEach(function (a) { a.href = gameUrl(a.href); });
  // installed already (opened as an app)? no install buttons then
  try { if (matchMedia("(display-mode: standalone)").matches || navigator.standalone) document.querySelectorAll("[data-install]").forEach(function (a) { a.hidden = true; }); } catch (e) {}

  // clicking the black stage area (around the iframe while it loads) returns focus to the game
  stage.addEventListener("mousedown", focusGame);

  /* ---------- studio intro + sound logo (D-227, D-228, D-232) ----------
     The intro is the shared module intro/gamjas-intro.js (same picture and sound as the
     games). Browsers block autoplay, so it starts on the first click/tap/Enter on the hero
     (not on its links), once per session, never while a game is open. The module picks
     full / short (revisit within 7 days) / reduced (prefers-reduced-motion), skips on any
     input after 250 ms and blocks page input while it runs. The header toggle mutes it. */
  var sndBtn = document.getElementById("soundBtn");
  var hero = document.getElementById("hero");
  var mark = document.getElementById("heroTitle");
  var hint = document.getElementById("introHint");
  var Intro = window.GamjasIntro || null;
  var soundOn = true, played = false;
  try {
    soundOn = localStorage.getItem("gamjas-sound") !== "off";
    played = sessionStorage.getItem("gamjas-jingle") === "1";
  } catch (e) {}
  function paintSnd() {
    sndBtn.setAttribute("aria-pressed", soundOn ? "true" : "false");
    sndBtn.setAttribute("aria-label", soundOn ? "사운드 로고 소리 끄기 / Mute sound logo" : "사운드 로고 소리 켜기 / Unmute sound logo");
  }
  paintSnd();
  sndBtn.addEventListener("click", function () {
    soundOn = !soundOn;
    try { localStorage.setItem("gamjas-sound", soundOn ? "on" : "off"); } catch (e) {}
    paintSnd();
  });
  function flourish() { // after the intro: the hero logo answers with a small pop and a puff of embers
    if (reduce.matches) return;
    var r = mark.getBoundingClientRect();
    mark.classList.remove("flourish"); void mark.offsetWidth; mark.classList.add("flourish");
    document.dispatchEvent(new CustomEvent("gamjas:burst", { detail: { x: r.left + r.width / 2, y: r.top + r.height / 2 } }));
  }
  function heroFirstTouch(e) {
    if (played || current || !Intro || Intro.active) return;
    if (e.target.closest && e.target.closest("a, button:not(.wm-btn)")) return; // links keep their own job
    played = true;
    try { sessionStorage.setItem("gamjas-jingle", "1"); } catch (er) {}
    hero.classList.remove("ready");
    if (hint) hint.hidden = true;
    Intro.play({ base: "intro/", muted: !soundOn }).then(flourish, flourish);
  }
  if (Intro) {
    try { Intro.preload({ base: "intro/" }); } catch (e) {}
    if (!played) { hero.classList.add("ready"); if (hint) hint.hidden = false; }
    // D-239: "click" is a real user activation for touch too (pointerdown/touchstart are not on Android),
    // so the intro sound is allowed to start
    hero.addEventListener("click", heroFirstTouch);
    hero.addEventListener("keydown", function (e) { if ((e.key === "Enter" || e.key === " ") && e.target.closest(".wm-btn")) { e.preventDefault(); heroFirstTouch(e); } });
  }

  // ---- share (D-242): phone → native share sheet; PC / unsupported → copy the link + toast ----
  var SITE = "https://bravopotatojr-star.github.io/gamjas/";
  var SHARE = {
    site:   { url: SITE, title: "Gamjas",
              ko: "Gamjas — 작은 감자밭에서 만든 게임들", en: "Gamjas — games grown in a small potato patch" },
    ashen:  { url: GAMES.ashen.url, title: "재의 구원자 · Ashen Savior",
              ko: "기억을 잃고 재의 제단에서 깨어난 「나」. 픽셀 액션 RPG — 브라우저에서 바로 플레이", en: "Wake on an altar of ash with no memory. A pixel action RPG — play in your browser" },
    amigos: { url: GAMES.amigos.url, title: "Amigos Paraíso",
              ko: "1940년대 남미 항구 도시를 둘이서 누비는 탑다운 액션 — 브라우저에서 바로 플레이", en: "Roam a 1940s South American port city, solo or with a friend — play in your browser" },
    // prototypes have no preview card of their own, so share them through the site (Gamjas card + opens the player)
    v1:     { url: SITE + "#play-v1", title: "재의 구원자 V1 · Prototype",
              ko: "재의 구원자 첫 2D 프로토타입 — Gamjas에서 바로 플레이", en: "The first 2D prototype of Ashen Savior — play it on Gamjas" },
    v2:     { url: SITE + "#play-v2", title: "재의 구원자 V2 · Prototype",
              ko: "재의 구원자 3D 프로토타입 — Gamjas에서 바로 플레이", en: "The 3D prototype of Ashen Savior — play it on Gamjas" }
  };
  var toastEl = document.getElementById("toast"), toastT = 0;
  function toast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg; toastEl.classList.add("on");
    clearTimeout(toastT); toastT = setTimeout(function () { toastEl.classList.remove("on"); }, 2200);
  }
  function copyText(t) {
    if (navigator.clipboard && window.isSecureContext) return navigator.clipboard.writeText(t);
    return new Promise(function (ok, no) {
      try {
        var ta = document.createElement("textarea"); ta.value = t; ta.setAttribute("readonly", "");
        ta.style.cssText = "position:fixed;left:-9999px;top:0;opacity:0";
        document.body.appendChild(ta); ta.select(); var r = document.execCommand("copy"); ta.remove();
        if (r) ok(); else no(new Error("copy"));
      } catch (e) { no(e); }
    });
  }
  function copyLink(url) {
    copyText(url).then(function () { toast(lang() === "ko" ? "🔗 링크 복사됨" : "🔗 Link copied"); },
      function () { toast((lang() === "ko" ? "🔗 이 주소를 복사하세요: " : "🔗 Copy this link: ") + url); });
  }
  function share(id) {
    var s = SHARE[id]; if (!s) return;
    var data = { title: s.title, text: s[lang()], url: s.url };
    if (navigator.share && (!navigator.canShare || navigator.canShare(data))) {
      navigator.share(data).catch(function (e) { if (!e || e.name !== "AbortError") copyLink(s.url); });
    } else copyLink(s.url);
  }
  document.addEventListener("click", function (e) {
    var b = e.target.closest && e.target.closest("[data-share]");
    if (b) { e.preventDefault(); share(b.getAttribute("data-share")); }
  });

  // deep link: #play-ashen opens the player straight away (needs a click for sound in most browsers)
  var m = /^#play-(\w+)$/.exec(location.hash);
  if (m && GAMES[m[1]]) openGame(m[1], null);
})();
