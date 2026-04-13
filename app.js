(function () {
  "use strict";

  var PILL_KEY = "cursorstudy_pillChoice";

  function initPillScene() {
    var scene = document.getElementById("pill-scene");
    if (!scene) return;

    var red = document.getElementById("pill-red");
    var blue = document.getElementById("pill-blue");
    var skip = document.getElementById("pill-skip");

    function dismiss(choice) {
      if (scene.classList.contains("is-leaving")) return;
      scene.classList.add("is-leaving");
      try {
        if (choice) sessionStorage.setItem(PILL_KEY, choice);
        else sessionStorage.setItem(PILL_KEY, "skip");
      } catch (e) {
        /* ignore */
      }
      document.documentElement.classList.remove("pill-scene-open");
      document.documentElement.classList.remove("pill-choice-red", "pill-choice-blue");
      if (choice === "red") document.documentElement.classList.add("pill-choice-red");
      if (choice === "blue") document.documentElement.classList.add("pill-choice-blue");

      function finish() {
        scene.setAttribute("hidden", "");
        scene.setAttribute("aria-hidden", "true");
        scene.classList.remove("is-leaving");
        document.documentElement.classList.add("pill-already-chosen");
      }

      scene.addEventListener("transitionend", function onEnd(ev) {
        if (ev.target !== scene) return;
        scene.removeEventListener("transitionend", onEnd);
        finish();
      });

      window.setTimeout(function () {
        if (scene.hasAttribute("hidden")) return;
        finish();
      }, 700);
    }

    if (document.documentElement.classList.contains("pill-already-chosen")) return;

    scene.setAttribute("aria-hidden", "false");
    document.documentElement.classList.add("pill-scene-open");

    if (red) red.addEventListener("click", function () { dismiss("red"); });
    if (blue) blue.addEventListener("click", function () { dismiss("blue"); });
    if (skip) skip.addEventListener("click", function () { dismiss(null); });
  }

  function initNavScroll() {
    var links = document.querySelectorAll('.sidebar__nav a[href^="#"]');
    if (!links.length) return;

    var ids = [];
    for (var i = 0; i < links.length; i++) {
      var h = links[i].getAttribute("href");
      if (h && h.charAt(0) === "#") ids.push(h.slice(1));
    }

    var map = {};
    for (var j = 0; j < ids.length; j++) {
      var el = document.getElementById(ids[j]);
      if (el) map[ids[j]] = el;
    }

    function update() {
      var y = window.scrollY + 120;
      var active = ids[0];
      for (var k = 0; k < ids.length; k++) {
        var id = ids[k];
        var sec = map[id];
        if (sec && sec.offsetTop <= y) active = id;
      }
      for (var m = 0; m < links.length; m++) {
        var href = links[m].getAttribute("href");
        var hash = href ? href.slice(1) : "";
        links[m].classList.toggle("is-active", hash === active);
      }
    }

    window.addEventListener("scroll", update, { passive: true });
    update();
  }

  function hideBrokenProfile() {
    var img = document.querySelector(".sidebar__photo img");
    var wrap = document.querySelector(".sidebar__photo");
    if (!img || !wrap) return;
    img.addEventListener("error", function () {
      wrap.classList.add("is-hidden");
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    initPillScene();
    initNavScroll();
    hideBrokenProfile();
  });
})();
