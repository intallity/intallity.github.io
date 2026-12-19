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

  const EXTERNAL_ICON_SVG = `<svg class="ui-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17 17 7"/><path d="M7 7h10v10"/></svg>`;
  const COPY_ICON_SVG = `<svg class="ui-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>`;
  const CHECK_ICON_SVG = `<svg class="ui-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>`;

  const GROUP_TITLES = {
    contact: "Contact",
    platforms: "Profiles"
  };

  const DEFAULT_AVATAR_SVG = `data:image/svg+xml;utf8,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 96 96"><rect width="96" height="96" fill="#1b181a"/><circle cx="48" cy="36" r="14" fill="#887e7a"/><path d="M20 84c0-15 12.5-24 28-24s28 9 28 24" fill="#887e7a"/></svg>`
  )}`;

  const DEFAULT_STATUS_SVG = `data:image/svg+xml;utf8,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><circle cx="12" cy="12" r="5" fill="#c97d63"/></svg>`
  )}`;

  let toastTimer = null;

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
    }, 2400);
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
      // Ignore clipboard restrictions
    }
    textarea.remove();
  };

  const copyToClipboard = async (text) => {
    if (navigator.clipboard && window.isSecureContext) {
      try {
        await navigator.clipboard.writeText(text);
        return;
      } catch {
        // Fallback below
      }
    }
    fallbackCopy(text);
  };

  const createLinkElement = (link) => {
    let el;
    let badgeResetTimer = null;

    if (link.type === "copy") {
      const value = link.copyValue || cfg.nickname || "intally";
      el = document.createElement("button");
      el.type = "button";
      el.setAttribute("aria-label", `Copy ${link.name} handle: ${value}`);
      el.innerHTML = `
        <span class="link-btn-icon">${SVG_ICONS[link.id] ?? ""}</span>
        <span class="link-btn-label"></span>
        <span class="link-btn-action" aria-hidden="true">${COPY_ICON_SVG}</span>
      `;
      el.querySelector(".link-btn-label").textContent = link.name;

      el.addEventListener("click", async () => {
        const actionWrap = el.querySelector(".link-btn-action");
        el.classList.add("is-copied");
        if (actionWrap) actionWrap.innerHTML = CHECK_ICON_SVG;

        clearTimeout(badgeResetTimer);
        badgeResetTimer = setTimeout(() => {
          el.classList.remove("is-copied");
          if (actionWrap) actionWrap.innerHTML = COPY_ICON_SVG;
        }, 2000);

        await copyToClipboard(value);
        showToast(`Copied ${value}`);
      });
    } else {
      el = document.createElement("a");
      el.href = link.url;
      el.target = "_blank";
      el.rel = "noopener noreferrer";
      el.setAttribute("aria-label", `Open ${link.name} in a new tab`);
      el.innerHTML = `
        <span class="link-btn-icon">${SVG_ICONS[link.id] ?? ""}</span>
        <span class="link-btn-label"></span>
        <span class="link-btn-action" aria-hidden="true">${EXTERNAL_ICON_SVG}</span>
      `;
      el.querySelector(".link-btn-label").textContent = link.name;
    }

    el.className = "link-btn";
    el.dataset.platform = link.id;
    return el;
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
    if (nickEl) nickEl.textContent = finalNick;
    if (subEl) subEl.textContent = cfg.subtitle || "Ivan Dolinskiy";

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
    const container = document.getElementById("links-grid");
    if (!container) return;

    container.innerHTML = "";
    const links = cfg.links ?? [];
    const fragment = document.createDocumentFragment();

    const groups = [];
    const groupMap = new Map();

    links.forEach((link) => {
      const key = link.group || "default";
      if (!groupMap.has(key)) {
        const list = [];
        groupMap.set(key, list);
        groups.push({ key, list });
      }
      groupMap.get(key).push(link);
    });

    groups.forEach(({ key, list }) => {
      const section = document.createElement("div");
      section.className = "links-section";

      const title = GROUP_TITLES[key];
      if (title) {
        const heading = document.createElement("p");
        heading.className = "links-section-title";
        heading.textContent = title;
        section.appendChild(heading);
      }

      const grid = document.createElement("div");
      grid.className = "links-section-grid";
      list.forEach((link) => grid.appendChild(createLinkElement(link)));

      section.appendChild(grid);
      fragment.appendChild(section);
    });

    container.appendChild(fragment);
  };

  const initHud = () => {
    const shareBtn = document.getElementById("hud-share-btn");
    if (!shareBtn) return;

    shareBtn.addEventListener("click", async () => {
      const url = window.location.href;

      if (typeof navigator.share === "function") {
        try {
          await navigator.share({
            title: document.title,
            text: document.title,
            url
          });
          return;
        } catch (err) {
          if (err?.name === "AbortError") return;
        }
      }

      await copyToClipboard(url);
      showToast("Link copied");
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
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
