(function () {
  "use strict";

  var cfg = window.CONFIG || {};

  var SVG_ICONS = {
    telegram:
      '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">' +
      '<path d="M19.2 4.4L2.9 10.7c-1.1.4-1.1 1.1-.2 1.4l4.1 1.3 1.6 5.1c.2.5.5.7.9.4l2.4-2.3 4.6 3.4c.8.5 1.4.2 1.7-.8l2.9-13.7c.3-1.2-.5-1.7-1.7-1.1zM8.3 12.9l8.5-5.3c.4-.2.8-.1.5.2l-7 6.3-.3 3.1-1.7-4.3z"/>' +
      "</svg>",

    youtube:
      '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">' +
      '<path d="M21.6 7.2a2.8 2.8 0 0 0-2-2C17.8 4.7 12 4.7 12 4.7s-5.8 0-7.6.5a2.8 2.8 0 0 0-2 2C1.9 9 1.9 12 1.9 12s0 3 .5 4.8a2.8 2.8 0 0 0 2 2c1.8.5 7.6.5 7.6.5s5.8 0 7.6-.5a2.8 2.8 0 0 0 2-2c.5-1.8.5-4.8.5-4.8s0-3-.5-4.8zM10 15.1V8.9l5.2 3.1-5.2 3.1z"/>' +
      "</svg>",

    discord:
      '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">' +
      '<path d="M19.5 6.1a15.2 15.2 0 0 0-3.8-1.2l-.2.4a13.7 13.7 0 0 0-7 0l-.2-.4a15.2 15.2 0 0 0-3.8 1.2C2.2 9.6 1.5 13 1.9 16.4a15.4 15.4 0 0 0 4.6 2.3l1-1.6a10 10 0 0 1-1.5-.7l.4-.3a11 11 0 0 0 11.2 0l.4.3c-.5.3-1 .5-1.5.7l1 1.6a15.4 15.4 0 0 0 4.6-2.3c.5-3.9-.8-7.3-2.6-10.3zM8.7 14.3c-.9 0-1.6-.8-1.6-1.8s.7-1.8 1.6-1.8 1.6.8 1.6 1.8-.7 1.8-1.6 1.8zm6.6 0c-.9 0-1.6-.8-1.6-1.8s.7-1.8 1.6-1.8 1.6.8 1.6 1.8-.7 1.8-1.6 1.8z"/>' +
      "</svg>",

    soundcloud:
      '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">' +
      '<path d="M13.3 7.5a5 5 0 0 1 4.8 3.9 3.3 3.3 0 0 1 .9 6.5h-6.6V7.6c.3-.1.6-.1.9-.1zM10.1 9.1h1.3v8.8h-1.3V9.1zm-2.5 1.4h1.3v7.4H7.6v-7.4zm-2.5 1.7h1.3v5.7H5.1v-5.7zm-2.5 1.5h1.3v4.2H2.6v-4.2z"/>' +
      "</svg>",

    steam:
      '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">' +
      '<path d="M12 2a10 10 0 0 0-9.9 8.6l5.3 2.2a2.9 2.9 0 0 1 1.6-.5l2.4-3.5a4 4 0 1 1 4 4h-.1l-3.4 2.5a2.9 2.9 0 0 1-5.7.9L2.5 14.6A10 10 0 1 0 12 2zm-3.2 14.2l-1.5-.6a2.1 2.1 0 1 0 3.9-1.5l-1.5-.6a1.4 1.4 0 0 1-.9 2.7zm6.6-5.2a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5zm0-1.1a1.4 1.4 0 1 1 0-2.8 1.4 1.4 0 0 1 0 2.8z"/>' +
      "</svg>",

    github:
      '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">' +
      '<path d="M12 2.2a9.8 9.8 0 0 0-3.1 19.1c.5.1.7-.2.7-.5v-1.7c-2.8.6-3.4-1.3-3.4-1.3-.5-1.1-1.1-1.4-1.1-1.4-.9-.6.1-.6.1-.6 1 .1 1.5 1 1.5 1 .9 1.5 2.3 1.1 2.9.8.1-.6.3-1.1.6-1.3-2.2-.3-4.6-1.1-4.6-4.9 0-1.1.4-2 1-2.7-.1-.2-.4-1.2.1-2.6 0 0 .8-.3 2.7 1a9.3 9.3 0 0 1 4.9 0c1.9-1.3 2.7-1 2.7-1 .5 1.4.2 2.4.1 2.6.6.7 1 1.6 1 2.7 0 3.8-2.4 4.6-4.6 4.9.4.3.7.9.7 1.8v2.7c0 .3.2.6.7.5A9.8 9.8 0 0 0 12 2.2z"/>' +
      "</svg>"
  };

  var DEFAULT_AVATAR_SVG =
    "data:image/svg+xml;utf8," +
    encodeURIComponent(
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 110 110">' +
        '<defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#1E293B"/><stop offset="100%" stop-color="#0F172A"/></linearGradient></defs>' +
        '<rect width="110" height="110" fill="url(#g)"/>' +
        '<circle cx="55" cy="42" r="18" fill="#8B5CF6" opacity="0.85"/>' +
        '<path d="M22 96c0-18 14.8-30 33-30s33 12 33 30" fill="#38BDF8" opacity="0.8"/>' +
        "</svg>"
    );

  var DEFAULT_STATUS_SVG =
    "data:image/svg+xml;utf8," +
    encodeURIComponent(
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 26 26">' +
        '<circle cx="13" cy="13" r="11" fill="#5865F2"/>' +
        '<circle cx="9.5" cy="11" r="1.5" fill="#FFF"/>' +
        '<circle cx="16.5" cy="11" r="1.5" fill="#FFF"/>' +
        '<path d="M8.5 15.5c1.3 1.8 2.8 2.5 4.5 2.5s3.2-.7 4.5-2.5" fill="none" stroke="#FFF" stroke-width="1.8" stroke-linecap="round"/>' +
        "</svg>"
    );

  var toastTimer = null;

  function showToast(text) {
    var toastEl = document.getElementById("toast");
    var toastTextEl = document.getElementById("toast-text");
    if (!toastEl || !toastTextEl) return;

    toastTextEl.textContent = text;
    toastEl.setAttribute("aria-hidden", "false");
    toastEl.classList.add("visible");

    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      toastEl.classList.remove("visible");
      toastEl.setAttribute("aria-hidden", "true");
    }, 2600);
  }

  function copyToClipboard(text) {
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text).catch(function () {
        fallbackCopy(text);
      });
    }
    fallbackCopy(text);
    return Promise.resolve();
  }

  function fallbackCopy(text) {
    var textarea = document.createElement("textarea");
    textarea.value = text;
    textarea.setAttribute("readonly", "");
    textarea.style.position = "fixed";
    textarea.style.left = "-9999px";
    document.body.appendChild(textarea);
    textarea.select();
    try {
      document.execCommand("copy");
    } catch (e) {
      // Игнорируем ограничения
    }
    document.body.removeChild(textarea);
  }

  function initProfile() {
    if (cfg.pageTitle) {
      document.title = cfg.pageTitle;
    }

    var nickEl = document.getElementById("profile-nickname");
    var subEl = document.getElementById("profile-subtitle");
    var avatarEl = document.getElementById("profile-avatar");
    var statusEl = document.getElementById("profile-status");

    if (nickEl) nickEl.textContent = cfg.nickname || "intally";
    if (subEl) subEl.textContent = cfg.subtitle || "Ivan Dolinskiy";

    if (avatarEl) {
      avatarEl.src = cfg.avatar || "./avatar.png";
      avatarEl.alt = cfg.nickname || "intally";
      avatarEl.addEventListener("error", function onAvatarErr() {
        avatarEl.removeEventListener("error", onAvatarErr);
        avatarEl.src = DEFAULT_AVATAR_SVG;
      });
    }

    if (statusEl) {
      var statusSrc = cfg.statusGif || "./status.gif";
      if (/\.webm(\?.*)?$/i.test(statusSrc)) {
        var vid = document.createElement("video");
        vid.id = "profile-status";
        vid.className = "status-gif";
        vid.src = statusSrc;
        vid.autoplay = true;
        vid.loop = true;
        vid.muted = true;
        vid.playsInline = true;
        statusEl.replaceWith(vid);
      } else {
        statusEl.src = statusSrc;
        statusEl.addEventListener("error", function onStatusErr() {
          statusEl.removeEventListener("error", onStatusErr);
          statusEl.src = DEFAULT_STATUS_SVG;
        });
      }
    }
  }

  var PLATFORM_COLORS = {
    telegram: "#2AABEE",
    youtube: "#FF0033",
    discord: "#5865F2",
    soundcloud: "#FF5500",
    steam: "#66C0F4",
    github: "#A371F7"
  };

  function spawnRipple(btn, clientX, clientY) {
    var rect = btn.getBoundingClientRect();
    var size = Math.max(rect.width, rect.height);
    var x = (clientX ? clientX - rect.left : rect.width / 2) - size / 2;
    var y = (clientY ? clientY - rect.top : rect.height / 2) - size / 2;

    var ripple = document.createElement("span");
    ripple.className = "btn-ripple";
    ripple.style.width = size + "px";
    ripple.style.height = size + "px";
    ripple.style.left = x + "px";
    ripple.style.top = y + "px";
    btn.appendChild(ripple);
    setTimeout(function () {
      ripple.remove();
    }, 600);
  }

  function spawnSparks(x, y, baseColor) {
    if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    var colors = [baseColor || "#5865F2", "#A78BFA", "#2AABEE", "#FFFFFF"];
    for (var i = 0; i < 14; i++) {
      (function (idx) {
        var dot = document.createElement("span");
        dot.className = "click-spark";
        var color = colors[idx % colors.length];
        dot.style.background = color;
        dot.style.boxShadow = "0 0 10px " + color;
        dot.style.left = x + "px";
        dot.style.top = y + "px";
        document.body.appendChild(dot);

        var angle = (Math.PI * 2 * idx) / 14 + (Math.random() - 0.5) * 0.35;
        var dist = 34 + Math.random() * 48;
        var dx = Math.cos(angle) * dist;
        var dy = Math.sin(angle) * dist;

        requestAnimationFrame(function () {
          dot.style.transition = "transform 0.6s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.6s ease";
          dot.style.transform = "translate(" + dx.toFixed(1) + "px, " + dy.toFixed(1) + "px) scale(0.15)";
          dot.style.opacity = "0";
        });
        setTimeout(function () {
          dot.remove();
        }, 620);
      })(i);
    }
  }

  function initLinks() {
    var grid = document.getElementById("links-grid");
    if (!grid) return;

    grid.innerHTML = "";
    (cfg.links || []).forEach(function (link) {
      var el;
      if (link.type === "copy") {
        el = document.createElement("button");
        el.type = "button";
        el.addEventListener("click", function (e) {
          spawnRipple(el, e.clientX, e.clientY);
          var rect = el.getBoundingClientRect();
          var sx = e.clientX || rect.left + rect.width / 2;
          var sy = e.clientY || rect.top + rect.height / 2;
          spawnSparks(sx, sy, PLATFORM_COLORS[link.id]);

          var value = link.copyValue || cfg.nickname || "intally";
          copyToClipboard(value).then(function () {
            showToast("Ник " + value + " скопирован");
          });
        });
      } else {
        el = document.createElement("a");
        el.href = link.url;
        el.target = "_blank";
        el.rel = "noopener noreferrer";
        el.addEventListener("click", function (e) {
          spawnRipple(el, e.clientX, e.clientY);
        });
      }

      el.className = "neon-btn";
      el.dataset.platform = link.id;
      el.innerHTML =
        '<span class="neon-btn-icon">' + (SVG_ICONS[link.id] || "") + "</span>" +
        '<span class="neon-btn-label"></span>';
      el.querySelector(".neon-btn-label").textContent = link.name;

      grid.appendChild(el);
    });
  }

  function initParticles() {
    var canvas = document.getElementById("bg-particles");
    if (!canvas) return;
    if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    var ctx = canvas.getContext("2d");
    var w = 0;
    var h = 0;
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    var mouse = { x: -9999, y: -9999 };
    var COLORS = ["rgba(42,171,238,", "rgba(124,58,237,", "rgba(6,182,212,", "rgba(255,255,255,"];

    function resize() {
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    resize();
    window.addEventListener("resize", resize);

    window.addEventListener("pointermove", function (e) {
      if (e.pointerType && e.pointerType !== "mouse") return;
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    });

    var count = w < 600 ? 22 : 42;
    var particles = [];
    for (var i = 0; i < count; i++) {
      particles.push({
        x: Math.random() * w,
        y: Math.random() * h,
        r: 1 + Math.random() * 2,
        vx: (Math.random() - 0.5) * 0.28,
        vy: -0.18 - Math.random() * 0.35,
        alpha: 0.2 + Math.random() * 0.45,
        color: COLORS[i % COLORS.length]
      });
    }

    function step() {
      ctx.clearRect(0, 0, w, h);
      for (var i = 0; i < particles.length; i++) {
        var p = particles[i];
        var dx = p.x - mouse.x;
        var dy = p.y - mouse.y;
        var dist = Math.hypot(dx, dy);
        if (dist > 0 && dist < 110) {
          var force = (110 - dist) / 110;
          p.x += (dx / dist) * force * 1.4;
          p.y += (dy / dist) * force * 1.4;
        }

        p.x += p.vx;
        p.y += p.vy;

        if (p.y < -10) {
          p.y = h + 10;
          p.x = Math.random() * w;
        }
        if (p.x < -10) p.x = w + 10;
        if (p.x > w + 10) p.x = -10;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = p.color + p.alpha + ")";
        ctx.fill();
      }
      requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  function initInteractiveEffects() {
    var isFinePointer =
      window.matchMedia &&
      window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    var prefersReduced =
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (!isFinePointer || prefersReduced) return;

    var glowEl = document.getElementById("cursor-glow");
    var cardEl = document.getElementById("profile-card");
    var rootStyle = document.documentElement.style;

    var targetRx = 0;
    var targetRy = 0;
    var curRx = 0;
    var curRy = 0;
    var isPointerInside = false;
    var t0 = performance.now();

    window.addEventListener("pointermove", function (e) {
      if (e.pointerType && e.pointerType !== "mouse") return;
      isPointerInside = true;
      rootStyle.setProperty("--mx", e.clientX + "px");
      rootStyle.setProperty("--my", e.clientY + "px");
      if (glowEl) glowEl.classList.add("active");

      if (cardEl) {
        var rect = cardEl.getBoundingClientRect();
        var centerX = rect.left + rect.width / 2;
        var centerY = rect.top + rect.height / 2;
        var normX = Math.max(-1, Math.min(1, (e.clientX - centerX) / (window.innerWidth * 0.42)));
        var normY = Math.max(-1, Math.min(1, (e.clientY - centerY) / (window.innerHeight * 0.42)));
        var maxDeg = 10;
        targetRy = normX * maxDeg;
        targetRx = -normY * maxDeg;

        cardEl.style.setProperty("--gx", (e.clientX - rect.left) + "px");
        cardEl.style.setProperty("--gy", (e.clientY - rect.top) + "px");
      }
    });

    document.addEventListener("mouseleave", function () {
      isPointerInside = false;
      if (glowEl) glowEl.classList.remove("active");
      targetRx = 0;
      targetRy = 0;
    });

    function animateCard(now) {
      var elapsed = (now - t0) / 1000;
      var idleRx = Math.sin(elapsed * 1.15) * 2.2;
      var idleRy = Math.cos(elapsed * 0.9) * 2.8;
      var floatY = Math.sin(elapsed * 1.4) * 5;

      curRx += (targetRx + idleRx - curRx) * 0.1;
      curRy += (targetRy + idleRy - curRy) * 0.1;

      if (cardEl) {
        var scale = isPointerInside ? 1.015 : 1;
        cardEl.style.setProperty("--border-angle", ((elapsed * 32) % 360).toFixed(1) + "deg");
        cardEl.style.transform =
          "perspective(900px) translate3d(0, " +
          floatY.toFixed(2) +
          "px, 0) rotateX(" +
          curRx.toFixed(2) +
          "deg) rotateY(" +
          curRy.toFixed(2) +
          "deg) scale3d(" +
          scale +
          ", " +
          scale +
          ", 1)";
      }

      requestAnimationFrame(animateCard);
    }

    requestAnimationFrame(animateCard);
  }

  function boot() {
    initProfile();
    initLinks();
    initParticles();
    initInteractiveEffects();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
