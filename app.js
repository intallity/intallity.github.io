(() => {
  "use strict";

  const cfg = window.CONFIG ?? {};

  const SVG_ICONS = {
    telegram: `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M19.2 4.4L2.9 10.7c-1.1.4-1.1 1.1-.2 1.4l4.1 1.3 1.6 5.1c.2.5.5.7.9.4l2.4-2.3 4.6 3.4c.8.5 1.4.2 1.7-.8l2.9-13.7c.3-1.2-.5-1.7-1.7-1.1zM8.3 12.9l8.5-5.3c.4-.2.8-.1.5.2l-7 6.3-.3 3.1-1.7-4.3z"/></svg>`,
    youtube: `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M21.6 7.2a2.8 2.8 0 0 0-2-2C17.8 4.7 12 4.7 12 4.7s-5.8 0-7.6.5a2.8 2.8 0 0 0-2 2C1.9 9 1.9 12 1.9 12s0 3 .5 4.8a2.8 2.8 0 0 0 2 2c1.8.5 7.6.5 7.6.5s5.8 0 7.6-.5a2.8 2.8 0 0 0 2-2c.5-1.8.5-4.8.5-4.8s0-3-.5-4.8zM10 15.1V8.9l5.2 3.1-5.2 3.1z"/></svg>`,
    discord: `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M19.5 6.1a15.2 15.2 0 0 0-3.8-1.2l-.2.4a13.7 13.7 0 0 0-7 0l-.2-.4a15.2 15.2 0 0 0-3.8 1.2C2.2 9.6 1.5 13 1.9 16.4a15.4 15.4 0 0 0 4.6 2.3l1-1.6a10 10 0 0 1-1.5-.7l.4-.3a11 11 0 0 0 11.2 0l.4.3c-.5.3-1 .5-1.5.7l1 1.6a15.4 15.4 0 0 0 4.6-2.3c.5-3.9-.8-7.3-2.6-10.3zM8.7 14.3c-.9 0-1.6-.8-1.6-1.8s.7-1.8 1.6-1.8 1.6.8 1.6 1.8-.7 1.8-1.6 1.8zm6.6 0c-.9 0-1.6-.8-1.6-1.8s.7-1.8 1.6-1.8 1.6.8 1.6 1.8-.7 1.8-1.6 1.8z"/></svg>`,
    soundcloud: `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M13.3 7.5a5 5 0 0 1 4.8 3.9 3.3 3.3 0 0 1 .9 6.5h-6.6V7.6c.3-.1.6-.1.9-.1zM10.1 9.1h1.3v8.8h-1.3V9.1zm-2.5 1.4h1.3v7.4H7.6v-7.4zm-2.5 1.7h1.3v5.7H5.1v-5.7zm-2.5 1.5h1.3v4.2H2.6v-4.2z"/></svg>`,
    steam: `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-9.9 8.6l5.3 2.2a2.9 2.9 0 0 1 1.6-.5l2.4-3.5a4 4 0 1 1 4 4h-.1l-3.4 2.5a2.9 2.9 0 0 1-5.7.9L2.5 14.6A10 10 0 1 0 12 2zm-3.2 14.2l-1.5-.6a2.1 2.1 0 1 0 3.9-1.5l-1.5-.6a1.4 1.4 0 0 1-.9 2.7zm6.6-5.2a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5zm0-1.1a1.4 1.4 0 1 1 0-2.8 1.4 1.4 0 0 1 0 2.8z"/></svg>`,
    github: `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2.2a9.8 9.8 0 0 0-3.1 19.1c.5.1.7-.2.7-.5v-1.7c-2.8.6-3.4-1.3-3.4-1.3-.5-1.1-1.1-1.4-1.1-1.4-.9-.6.1-.6.1-.6 1 .1 1.5 1 1.5 1 .9 1.5 2.3 1.1 2.9.8.1-.6.3-1.1.6-1.3-2.2-.3-4.6-1.1-4.6-4.9 0-1.1.4-2 1-2.7-.1-.2-.4-1.2.1-2.6 0 0 .8-.3 2.7 1a9.3 9.3 0 0 1 4.9 0c1.9-1.3 2.7-1 2.7-1 .5 1.4.2 2.4.1 2.6.6.7 1 1.6 1 2.7 0 3.8-2.4 4.6-4.6 4.9.4.3.7.9.7 1.8v2.7c0 .3.2.6.7.5A9.8 9.8 0 0 0 12 2.2z"/></svg>`
  };

  const COPY_BADGE_SVG = `<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="5.5" y="5.5" width="8" height="8" rx="1.5"/><path d="M10.5 5.5V3.8A1.3 1.3 0 0 0 9.2 2.5H3.8A1.3 1.3 0 0 0 2.5 3.8v5.4a1.3 1.3 0 0 0 1.3 1.3h1.7"/></svg>`;

  const PLATFORM_COLORS = {
    telegram: "#2AABEE",
    youtube: "#FF0033",
    discord: "#5865F2",
    soundcloud: "#FF5500",
    steam: "#66C0F4",
    github: "#A371F7"
  };

  const DEFAULT_AVATAR_SVG = `data:image/svg+xml;utf8,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 110 110"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#1E293B"/><stop offset="100%" stop-color="#0F172A"/></linearGradient></defs><rect width="110" height="110" fill="url(#g)"/><circle cx="55" cy="42" r="18" fill="#EF4444" opacity="0.85"/><path d="M22 96c0-18 14.8-30 33-30s33 12 33 30" fill="#F59E0B" opacity="0.8"/></svg>`
  )}`;

  const DEFAULT_STATUS_SVG = `data:image/svg+xml;utf8,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 26 26"><circle cx="13" cy="13" r="11" fill="#5865F2"/><circle cx="9.5" cy="11" r="1.5" fill="#FFF"/><circle cx="16.5" cy="11" r="1.5" fill="#FFF"/><path d="M8.5 15.5c1.3 1.8 2.8 2.5 4.5 2.5s3.2-.7 4.5-2.5" fill="none" stroke="#FFF" stroke-width="1.8" stroke-linecap="round"/></svg>`
  )}`;

  let toastTimer = null;
  let particlePalette = ["139, 92, 246", "168, 85, 247", "255, 255, 255"];

  const prefersReducedMotion = () =>
    window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;

  const refreshParticlePalette = () => {
    const styles = getComputedStyle(document.documentElement);
    const a = styles.getPropertyValue("--ambilight-a-rgb").trim() || "139, 92, 246";
    const b = styles.getPropertyValue("--ambilight-b-rgb").trim() || "168, 85, 247";
    particlePalette = [a, b, "255, 255, 255"];
  };

  const playNicknameTyping = (el, finalNick) => {
    if (!el) return;
    const finalTitle = cfg.pageTitle || finalNick;

    if (prefersReducedMotion()) {
      el.textContent = finalNick;
      document.title = finalTitle;
      return;
    }

    const glyphs = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789@#$%&*+?!~";
    const length = finalNick.length;
    const stepMs = 190;
    const startDelay = 240;
    const scrambleInterval = 38;

    el.classList.add("is-typing");
    let lastScramble = 0;
    let current = Array.from({ length }, () => glyphs[Math.floor(Math.random() * glyphs.length)]);

    const tick = (now) => {
      if (!tick.startTime) tick.startTime = now;
      const elapsed = now - tick.startTime;

      if (elapsed < startDelay) {
        if (now - lastScramble >= scrambleInterval) {
          lastScramble = now;
          for (let i = 0; i < length; i += 1) {
            current[i] = glyphs[Math.floor(Math.random() * glyphs.length)];
          }
          const text = current.join("");
          el.textContent = text;
          document.title = `${text}▌`;
        }
        requestAnimationFrame(tick);
        return;
      }

      const activeElapsed = elapsed - startDelay;
      const lockedCount = Math.min(length, Math.floor(activeElapsed / stepMs));

      if (lockedCount >= length) {
        el.textContent = finalNick;
        document.title = finalTitle;
        setTimeout(() => el.classList.remove("is-typing"), 700);
        return;
      }

      if (now - lastScramble >= scrambleInterval) {
        lastScramble = now;
        for (let i = 0; i < length; i += 1) {
          current[i] =
            i < lockedCount
              ? finalNick[i]
              : glyphs[Math.floor(Math.random() * glyphs.length)];
        }
        const text = current.join("");
        el.textContent = text;
        document.title = `${text}▌`;
      }

      requestAnimationFrame(tick);
    };

    requestAnimationFrame(tick);
  };

  const showToast = (text) => {
    const toastEl = document.getElementById("toast");
    const toastTextEl = document.getElementById("toast-text");
    if (!toastEl || !toastTextEl) return;

    toastTextEl.textContent = text;
    toastEl.setAttribute("aria-hidden", "false");
    toastEl.classList.add("visible");

    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.classList.remove("visible");
      toastEl.setAttribute("aria-hidden", "true");
    }, 2600);
  };

  const fallbackCopy = (text) => {
    const textarea = document.createElement("textarea");
    textarea.value = text;
    textarea.setAttribute("readonly", "");
    textarea.style.position = "fixed";
    textarea.style.left = "-9999px";
    document.body.appendChild(textarea);
    textarea.select();
    try {
      document.execCommand("copy");
    } catch {
      // Игнорируем ограничения
    }
    textarea.remove();
  };

  const copyToClipboard = async (text) => {
    if (navigator.clipboard && window.isSecureContext) {
      try {
        await navigator.clipboard.writeText(text);
        return;
      } catch {
        // Фоллбэк ниже
      }
    }
    fallbackCopy(text);
  };

  const spawnRipple = (btn, clientX, clientY) => {
    if (prefersReducedMotion()) return;
    const rect = btn.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const x = (clientX ? clientX - rect.left : rect.width / 2) - size / 2;
    const y = (clientY ? clientY - rect.top : rect.height / 2) - size / 2;

    const ripple = document.createElement("span");
    ripple.className = "btn-ripple";
    ripple.style.width = `${size}px`;
    ripple.style.height = `${size}px`;
    ripple.style.left = `${x}px`;
    ripple.style.top = `${y}px`;
    btn.appendChild(ripple);
    setTimeout(() => ripple.remove(), 600);
  };

  const spawnSparks = (x, y, baseColor) => {
    if (prefersReducedMotion()) return;
    const colors = [baseColor || "#5865F2", "#A78BFA", "#2AABEE", "#FFFFFF"];

    for (let i = 0; i < 14; i += 1) {
      const dot = document.createElement("span");
      dot.className = "click-spark";
      const color = colors[i % colors.length];
      dot.style.background = color;
      dot.style.boxShadow = `0 0 10px ${color}`;
      dot.style.left = `${x}px`;
      dot.style.top = `${y}px`;
      document.body.appendChild(dot);

      const angle = (Math.PI * 2 * i) / 14 + (Math.random() - 0.5) * 0.35;
      const dist = 34 + Math.random() * 48;
      const dx = Math.cos(angle) * dist;
      const dy = Math.sin(angle) * dist;

      requestAnimationFrame(() => {
        dot.style.transition = "transform 0.6s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.6s ease";
        dot.style.transform = `translate(${dx.toFixed(1)}px, ${dy.toFixed(1)}px) scale(0.15)`;
        dot.style.opacity = "0";
      });
      setTimeout(() => dot.remove(), 620);
    }
  };

  const initProfile = () => {
    if (cfg.pageTitle) {
      document.title = cfg.pageTitle;
    }

    const nickEl = document.getElementById("profile-nickname");
    const subEl = document.getElementById("profile-subtitle");
    const avatarEl = document.getElementById("profile-avatar");
    const statusEl = document.getElementById("profile-status");

    const finalNick = cfg.nickname || "intally";
    if (nickEl) playNicknameTyping(nickEl, finalNick);
    if (subEl) subEl.textContent = cfg.subtitle || "Ivan Dolinskiy";

    refreshParticlePalette();

    if (avatarEl) {
      avatarEl.src = cfg.avatar || "./avatar.png";
      avatarEl.alt = finalNick;
      avatarEl.addEventListener(
        "error",
        () => {
          avatarEl.src = DEFAULT_AVATAR_SVG;
        },
        { once: true }
      );
    }

    if (statusEl) {
      const statusSrc = cfg.statusGif || "./status.gif";
      if (/\.webm(\?.*)?$/i.test(statusSrc)) {
        const vid = document.createElement("video");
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
        statusEl.addEventListener(
          "error",
          () => {
            statusEl.src = DEFAULT_STATUS_SVG;
          },
          { once: true }
        );
      }
    }
  };

  const initLinks = () => {
    const grid = document.getElementById("links-grid");
    if (!grid) return;

    grid.innerHTML = "";
    const fragment = document.createDocumentFragment();

    const isFinePointer =
      window.matchMedia?.("(hover: hover) and (pointer: fine)").matches ?? false;
    const enableMagnet = isFinePointer && !prefersReducedMotion();

    (cfg.links ?? []).forEach((link, idx) => {
      let el;
      let badgeResetTimer = null;

      if (link.type === "copy") {
        const value = link.copyValue || cfg.nickname || "intally";
        el = document.createElement("button");
        el.type = "button";
        el.setAttribute("aria-label", `Скопировать ник ${link.name}: ${value}`);
        el.innerHTML = `
          <span class="neon-btn-icon">${SVG_ICONS[link.id] ?? ""}</span>
          <span class="neon-btn-label"></span>
          <span class="neon-btn-copy-badge" aria-hidden="true">${COPY_BADGE_SVG}</span>
        `;
        el.querySelector(".neon-btn-label").textContent = link.name;

        el.addEventListener("click", async (e) => {
          spawnRipple(el, e.clientX, e.clientY);
          const rect = el.getBoundingClientRect();
          spawnSparks(
            e.clientX || rect.left + rect.width / 2,
            e.clientY || rect.top + rect.height / 2,
            PLATFORM_COLORS[link.id]
          );

          const badge = el.querySelector(".neon-btn-copy-badge");
          if (badge) {
            badge.textContent = "✓";
            badge.style.color = "#A78BFA";
            clearTimeout(badgeResetTimer);
            badgeResetTimer = setTimeout(() => {
              badge.innerHTML = COPY_BADGE_SVG;
              badge.style.color = "";
            }, 2000);
          }

          await copyToClipboard(value);
          showToast(`Ник ${value} скопирован`);
        });
      } else {
        el = document.createElement("a");
        el.href = link.url;
        el.target = "_blank";
        el.rel = "noopener noreferrer";
        el.setAttribute("aria-label", `${link.name} — открыть в новой вкладке`);
        el.innerHTML = `
          <span class="neon-btn-icon">${SVG_ICONS[link.id] ?? ""}</span>
          <span class="neon-btn-label"></span>
        `;
        el.querySelector(".neon-btn-label").textContent = link.name;

        el.addEventListener("click", (e) => {
          spawnRipple(el, e.clientX, e.clientY);
        });
      }

      el.className = "neon-btn";
      el.dataset.platform = link.id;
      el.style.setProperty("--stagger", String(idx));

      if (enableMagnet) {
        el.addEventListener("pointermove", (e) => {
          if (e.pointerType && e.pointerType !== "mouse") return;
          const rect = el.getBoundingClientRect();
          const normX = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
          const normY = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
          el.style.setProperty("--mag-x", `${(normX * 4).toFixed(2)}px`);
          el.style.setProperty("--mag-y", `${(normY * 3).toFixed(2)}px`);
        });
        el.addEventListener("pointerleave", () => {
          el.style.setProperty("--mag-x", "0px");
          el.style.setProperty("--mag-y", "0px");
        });
      }

      fragment.appendChild(el);
    });

    grid.appendChild(fragment);
  };

  const initHud = () => {
    const shareBtn = document.getElementById("hud-share-btn");
    if (!shareBtn) return;

    shareBtn.addEventListener("click", async (e) => {
      const url = window.location.href;

      if (typeof navigator.share === "function") {
        try {
          await navigator.share({
            title: document.title,
            text: cfg.tagline ? `${cfg.nickname || "intally"} — ${cfg.tagline}` : document.title,
            url
          });
          return;
        } catch (err) {
          if (err?.name === "AbortError") return;
        }
      }

      await copyToClipboard(url);
      const rect = shareBtn.getBoundingClientRect();
      spawnSparks(
        e.clientX || rect.left + rect.width / 2,
        e.clientY || rect.top + rect.height / 2,
        "#8B5CF6"
      );
      showToast("Ссылка на визитку скопирована");
    });
  };

  const initParticles = () => {
    const canvas = document.getElementById("bg-particles");
    if (!canvas || prefersReducedMotion()) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let w = 0;
    let h = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const mouse = { x: -9999, y: -9999 };
    refreshParticlePalette();

    const resize = () => {
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener("resize", resize);

    window.addEventListener("pointermove", (e) => {
      if (e.pointerType && e.pointerType !== "mouse") return;
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    });

    document.addEventListener("mouseleave", () => {
      mouse.x = -9999;
      mouse.y = -9999;
    });

    const count = w < 600 ? 24 : 46;
    const particles = Array.from({ length: count }, (_, i) => ({
      x: Math.random() * w,
      y: Math.random() * h,
      r: 1 + Math.random() * 2,
      vx: (Math.random() - 0.5) * 0.28,
      vy: -0.18 - Math.random() * 0.35,
      alpha: 0.22 + Math.random() * 0.45,
      paletteIdx: i % 3
    }));

    let rafId = null;

    const step = () => {
      if (document.hidden) {
        rafId = null;
        return;
      }

      ctx.clearRect(0, 0, w, h);
      const linkDist = 125;
      const mouseLinkDist = 155;

      for (let i = 0; i < particles.length; i += 1) {
        const p = particles[i];
        const dx = p.x - mouse.x;
        const dy = p.y - mouse.y;
        const dist = Math.hypot(dx, dy);
        if (dist > 0 && dist < 110) {
          const force = (110 - dist) / 110;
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

        const rgb = particlePalette[p.paletteIdx % particlePalette.length];

        for (let j = i + 1; j < particles.length; j += 1) {
          const q = particles[j];
          const lx = p.x - q.x;
          const ly = p.y - q.y;
          const d = Math.hypot(lx, ly);
          if (d < linkDist) {
            const lineAlpha = (1 - d / linkDist) * 0.16;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.strokeStyle = `rgba(${rgb}, ${lineAlpha.toFixed(3)})`;
            ctx.lineWidth = 0.7;
            ctx.stroke();
          }
        }

        if (mouse.x > -1000 && dist < mouseLinkDist) {
          const mAlpha = (1 - dist / mouseLinkDist) * 0.25;
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(mouse.x, mouse.y);
          ctx.strokeStyle = `rgba(${particlePalette[0]}, ${mAlpha.toFixed(3)})`;
          ctx.lineWidth = 0.8;
          ctx.stroke();
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${rgb}, ${p.alpha})`;
        ctx.fill();
      }

      rafId = requestAnimationFrame(step);
    };

    const startParticles = () => {
      if (!document.hidden && rafId === null) {
        rafId = requestAnimationFrame(step);
      }
    };

    const stopParticles = () => {
      if (rafId !== null) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
    };

    document.addEventListener("visibilitychange", () => {
      if (document.hidden) {
        stopParticles();
      } else {
        startParticles();
      }
    });

    startParticles();
  };

  const initInteractiveEffects = () => {
    const isFinePointer =
      window.matchMedia?.("(hover: hover) and (pointer: fine)").matches ?? false;
    if (!isFinePointer || prefersReducedMotion()) return;

    const glowEl = document.getElementById("cursor-glow");
    const cardEl = document.getElementById("profile-card");
    const rootStyle = document.documentElement.style;

    let targetRx = 0;
    let targetRy = 0;
    let targetScale = 1;
    let curRx = 0;
    let curRy = 0;
    let curScale = 1;
    let rafId = null;

    const applyCardTransform = () => {
      if (!cardEl) return;
      cardEl.style.transform = `perspective(900px) rotateX(${curRx.toFixed(2)}deg) rotateY(${curRy.toFixed(2)}deg) scale3d(${curScale.toFixed(4)}, ${curScale.toFixed(4)}, 1)`;
    };

    const stopTilt = () => {
      if (rafId !== null) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
    };

    const tickTilt = () => {
      if (document.hidden) {
        rafId = null;
        return;
      }

      curRx += (targetRx - curRx) * 0.12;
      curRy += (targetRy - curRy) * 0.12;
      curScale += (targetScale - curScale) * 0.12;

      const settled =
        Math.abs(targetRx - curRx) < 0.01 &&
        Math.abs(targetRy - curRy) < 0.01 &&
        Math.abs(targetScale - curScale) < 0.0005;

      if (settled) {
        curRx = targetRx;
        curRy = targetRy;
        curScale = targetScale;
        applyCardTransform();
        rafId = null;
        return;
      }

      applyCardTransform();
      rafId = requestAnimationFrame(tickTilt);
    };

    const scheduleTilt = () => {
      if (!document.hidden && rafId === null) {
        rafId = requestAnimationFrame(tickTilt);
      }
    };

    window.addEventListener("pointermove", (e) => {
      if (e.pointerType && e.pointerType !== "mouse") return;
      rootStyle.setProperty("--mx", `${e.clientX}px`);
      rootStyle.setProperty("--my", `${e.clientY}px`);
      glowEl?.classList.add("active");

      if (cardEl) {
        const rect = cardEl.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        const normX = Math.max(-1, Math.min(1, (e.clientX - centerX) / (window.innerWidth * 0.42)));
        const normY = Math.max(-1, Math.min(1, (e.clientY - centerY) / (window.innerHeight * 0.42)));
        const maxDeg = 9;

        targetRy = normX * maxDeg;
        targetRx = -normY * maxDeg;
        targetScale = 1.015;

        cardEl.style.setProperty("--gx", `${e.clientX - rect.left}px`);
        cardEl.style.setProperty("--gy", `${e.clientY - rect.top}px`);
        scheduleTilt();
      }
    });

    document.addEventListener("mouseleave", () => {
      glowEl?.classList.remove("active");
      targetRx = 0;
      targetRy = 0;
      targetScale = 1;
      scheduleTilt();
    });

    document.addEventListener("visibilitychange", () => {
      if (document.hidden) {
        stopTilt();
        glowEl?.classList.remove("active");
        targetRx = 0;
        targetRy = 0;
        targetScale = 1;
      } else if (curRx !== 0 || curRy !== 0 || curScale !== 1) {
        scheduleTilt();
      }
    });
  };

  const handleMobileRedirect = () => {
    const target = typeof cfg.mobileRedirectUrl === "string" ? cfg.mobileRedirectUrl.trim() : "";
    if (!target) return false;
    const isMobileUA = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(
      navigator.userAgent ?? ""
    );
    if (isMobileUA || window.innerWidth < 768) {
      window.location.replace(target);
      return true;
    }
    return false;
  };

  const boot = () => {
    if (handleMobileRedirect()) return;
    initProfile();
    initLinks();
    initHud();
    initParticles();
    initInteractiveEffects();
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
