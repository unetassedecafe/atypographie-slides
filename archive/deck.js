/* Atypographie : moteur du deck : clavier, souris, vue d'ensemble, notes, scale du stage. */
(function () {
  "use strict";

  var stage = document.getElementById("stage");
  var slides = Array.prototype.slice.call(document.querySelectorAll(".slide"));
  var counter = document.getElementById("counter");
  var progressBar = document.getElementById("progress-bar");
  var notesPanel = document.getElementById("notes-panel");
  var notesText = document.getElementById("notes-text");
  var overview = document.getElementById("overview");
  var current = 0;
  var notesOpen = false;

  /* ---- scale du stage 1920x1080 dans la fenêtre ---- */
  function fit() {
    var s = Math.min(window.innerWidth / 1920, window.innerHeight / 1080);
    stage.style.transform = "scale(" + s + ")";
    stage.style.transformOrigin = "center center";
  }
  window.addEventListener("resize", function () { fit(); if (overview.classList.contains("open")) buildOverview(); });
  fit();

  /* ---- navigation ---- */
  function go(n, pushHash) {
    n = Math.max(0, Math.min(slides.length - 1, n));
    slides[current].classList.remove("active");
    current = n;
    slides[current].classList.add("active");
    // pause les vidéos des autres slides
    document.querySelectorAll("video.vid").forEach(function (v) {
      if (!slides[current].contains(v)) v.pause();
    });
    counter.textContent = String(current + 1).padStart(2, "0") + " / " + String(slides.length).padStart(2, "0");
    progressBar.style.width = ((current + 1) / slides.length * 100) + "%";
    notesText.textContent = (slides[current].querySelector(".notes") || {}).textContent || "";
    if (pushHash !== false) {
      try { history.replaceState(null, "", "#/" + (current + 1)); } catch (e) {}
    }
    document.title = "Atypographie : " + slides[current].getAttribute("data-title") + " (" + (current + 1) + "/" + slides.length + ")";
  }

  function next() { go(current + 1); }
  function prev() { go(current - 1); }

  document.addEventListener("keydown", function (e) {
    if (e.key === "ArrowRight" || e.key === " " || e.key === "PageDown") { e.preventDefault(); overview.classList.contains("open") ? closeOverview() : next(); }
    else if (e.key === "ArrowLeft" || e.key === "PageUp") { e.preventDefault(); overview.classList.contains("open") ? closeOverview() : prev(); }
    else if (e.key === "Home") { go(0); }
    else if (e.key === "End") { go(slides.length - 1); }
    else if (e.key === "o" || e.key === "O" || e.key === "Escape") {
      overview.classList.contains("open") ? closeOverview() : openOverview();
    }
    else if (e.key === "n" || e.key === "N") {
      notesOpen = !notesOpen;
      notesPanel.classList.toggle("hidden", !notesOpen);
    }
    else if (e.key === "f" || e.key === "F") {
      if (document.fullscreenElement) { document.exitFullscreen(); } else { document.documentElement.requestFullscreen(); }
    }
    else if (/^[0-9]$/.test(e.key)) {
      var n = parseInt(e.key, 10);
      if (n >= 1 && n <= slides.length) go(n - 1);
    }
  });

  document.getElementById("click-right").addEventListener("click", function (e) { if (!overview.classList.contains("open")) next(); });
  document.getElementById("click-left").addEventListener("click", function (e) { if (!overview.classList.contains("open")) prev(); });

  /* swipe tactile */
  var touchX = null;
  document.addEventListener("touchstart", function (e) { touchX = e.changedTouches[0].clientX; }, { passive: true });
  document.addEventListener("touchend", function (e) {
    if (touchX === null) return;
    var dx = e.changedTouches[0].clientX - touchX;
    if (Math.abs(dx) > 60) { dx < 0 ? next() : prev(); }
    touchX = null;
  }, { passive: true });

  /* ---- vue d'ensemble ---- */
  function buildOverview() {
    overview.innerHTML = "";
    var grid = document.createElement("div");
    grid.className = "ov-grid";
    slides.forEach(function (s, i) {
      var thumb = document.createElement("div");
      thumb.className = "thumb";
      var num = document.createElement("div");
      num.className = "num-ov";
      num.textContent = String(i + 1).padStart(2, "0");
      var clone = s.cloneNode(true);
      clone.classList.remove("active");
      clone.style.opacity = "1";
      thumb.appendChild(num);
      thumb.appendChild(clone);
      thumb.addEventListener("click", function () { closeOverview(); go(i); });
      grid.appendChild(thumb);
    });
    overview.appendChild(grid);
    /* scale chaque vignette */
    Array.prototype.forEach.call(overview.querySelectorAll(".thumb"), function (t) {
      var inner = t.querySelector(".slide");
      inner.style.transform = "scale(" + (t.clientWidth / 1920) + ")";
    });
  }
  function openOverview() { overview.classList.add("open"); buildOverview(); }
  function closeOverview() { overview.classList.remove("open"); }
  overview.addEventListener("click", function (e) { if (e.target === overview) closeOverview(); });

  /* ---- split du titre en lettres (slide 1) ---- */
  document.querySelectorAll(".split").forEach(function (el) {
    var nodes = Array.prototype.slice.call(el.childNodes);
    el.textContent = "";
    var i = 0;
    nodes.forEach(function (node) {
      if (node.nodeType === 3) {
        node.textContent.split("").forEach(function (ch) {
          if (!ch.trim()) { el.appendChild(document.createTextNode(ch)); return; }
          var s = document.createElement("span");
          s.className = "ch";
          s.style.setProperty("--i", i++);
          s.textContent = ch;
          el.appendChild(s);
        });
      } else if (node.nodeType === 1 && node.tagName === "BR") {
        el.appendChild(document.createElement("br"));
      } else if (node.nodeType === 1) {
        node.textContent.split("").forEach(function (ch) {
          var s = document.createElement("span");
          s.className = "ch" + (node.classList.contains("mag") ? " mag" : "");
          s.style.setProperty("--i", i++);
          s.textContent = ch;
          el.appendChild(s);
        });
      }
    });
  });

  /* ---- vidéos : clic = play/pause (délégation, marche aussi pour les vidéos ajoutées après coup) ---- */
  document.addEventListener("click", function (e) {
    var v = e.target && e.target.closest ? e.target.closest("video.vid") : null;
    if (v) { if (v.paused) { v.play(); } else { v.pause(); } }
  });
  ["play", "pause"].forEach(function (evt) {
    document.addEventListener(evt, function (e) {
      var v = e.target;
      if (v && v.tagName === "VIDEO") {
        var wrap = v.closest(".vid-wrap");
        if (wrap) wrap.classList.toggle("is-playing", evt === "play");
      }
    }, true);
  });

  /* ---- démarrage : hash ou slide 1 ---- */
  var start = 0;
  var m = (location.hash || "").match(/#\/(\d+)/);
  if (m) start = Math.max(0, Math.min(slides.length - 1, parseInt(m[1], 10) - 1));
  go(start, false);
})();
