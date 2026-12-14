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
    v1:     { url: "https://bravopotatojr-star.github.io/ashen-savior/game_v1/", ko: "재의 구원자 V1 · 프로토타입", en: "Ashen Savior V1 · Prototype", desktopOnly: true },
    v2:     { url: "https://bravopotatojr-star.github.io/ashen-savior/game_v2/", ko: "재의 구원자 V2 · 프로토타입", en: "Ashen Savior V2 · Prototype", desktopOnly: true }
  };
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
    if (jingle) jingle.pause(); // the sound logo never plays over a game
    document.getElementById("playerTitle").textContent = g[lang()];
    newTab.href = g.url;
    loading.hidden = false;
    frame = document.createElement("iframe");
    frame.src = g.url;
    frame.title = g[lang()];
    frame.setAttribute("allow", "autoplay; fullscreen; gamepad");
    frame.addEventListener("load", function () {
      loading.hidden = true;
      focusGame();
    });
    stage.appendChild(frame);
    player.hidden = false;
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
  // clicking the black stage area (around the iframe while it loads) returns focus to the game
  stage.addEventListener("mousedown", focusGame);

  /* ---------- studio intro + sound logo (D-227, D-228) ----------
     Browsers block autoplay, so the intro runs on the first click/tap/Enter on the hero
     (not on its links). First visit: a quick flip-book of both games collapses into the
     Gamjas logo, then the sound logo. Later visits and reduced motion: logo flourish only.
     Click again to skip. Never while a game is open. A header toggle mutes it (remembered).
     Photosafety: cross-fades inside a framed panel, at most 5 cuts a second, no white flashes. */
  var sndBtn = document.getElementById("soundBtn");
  var hero = document.getElementById("hero");
  var mark = document.getElementById("heroTitle");
  var intro = document.getElementById("intro");
  var hint = document.getElementById("introHint");
  var soundOn = true, played = false, seen = false, jingle = null, running = null;
  try {
    soundOn = localStorage.getItem("gamjas-sound") !== "off";
    seen = localStorage.getItem("gamjas-intro-seen") === "1";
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
    if (!soundOn && jingle) jingle.pause();
    paintSnd();
  });
  function sound(src) {
    if (!soundOn || current) return null;
    var a = new Audio(src); a.volume = 0.8;
    var p = a.play(); if (p && p.catch) p.catch(function () {});
    return a;
  }
  function flourish() {
    if (reduce.matches) return;
    var r = mark.getBoundingClientRect();
    mark.classList.remove("flourish"); void mark.offsetWidth; mark.classList.add("flourish");
    document.dispatchEvent(new CustomEvent("gamjas:burst", { detail: { x: r.left + r.width / 2, y: r.top + r.height / 2 } }));
  }
  function land() { // logo arrives: flourish + sound logo
    running = null;
    hero.classList.remove("intro-on");
    intro.hidden = true;
    flourish();
    if (!jingle) jingle = sound("sounds/logo_gamjas.mp3");
    try { localStorage.setItem("gamjas-intro-seen", "1"); } catch (e) {}
  }
  function playIntro() {
    var shots = intro.querySelectorAll("img");
    hero.classList.add("intro-on");
    intro.hidden = false;
    // cut lengths shrink as it speeds up (never under 200 ms = 5 cuts a second)
    var cuts = [420, 360, 320, 280, 250, 230, 210, 200, 200];
    var i = 0, timers = [];
    function show(k) {
      shots.forEach(function (im, j) { im.classList.toggle("on", j === k % shots.length); });
    }
    var t = 0;
    cuts.forEach(function (d, k) { timers.push(setTimeout(function () { show(k); }, t)); t += d; });
    timers.push(setTimeout(function () { intro.classList.add("gather"); }, t));
    timers.push(setTimeout(land, t + 380));
    running = { stop: function () { timers.forEach(clearTimeout); intro.classList.remove("gather"); land(); } };
  }
  function heroFirstTouch(e) {
    if (current) return;
    if (running) { running.stop(); return; }                   // second press skips
    if (played) return;
    if (e.target.closest && e.target.closest("a, button:not(.wm-btn)")) return; // links keep their own job
    played = true;
    try { sessionStorage.setItem("gamjas-jingle", "1"); } catch (er) {}
    hero.classList.remove("ready");
    if (hint) hint.hidden = true;
    if (seen || reduce.matches) { land(); return; }
    playIntro();
  }
  if (!played) {
    hero.classList.add("ready");
    if (hint) hint.hidden = false;
    // warm the flip-book images so the first cuts are not blank
    intro.querySelectorAll("img").forEach(function (im) { im.loading = "eager"; });
  }
  hero.addEventListener("pointerdown", heroFirstTouch);
  hero.addEventListener("keydown", function (e) { if ((e.key === "Enter" || e.key === " ") && e.target.closest(".wm-btn")) { e.preventDefault(); heroFirstTouch(e); } });

  // deep link: #play-ashen opens the player straight away (needs a click for sound in most browsers)
  var m = /^#play-(\w+)$/.exec(location.hash);
  if (m && GAMES[m[1]]) openGame(m[1], null);
})();
