/* =========================================================================
   EftuScript App Engine — Cinematic Hero Canvas, 7 Languages, Light/Dark
   ========================================================================= */
(function () {
  const LANGS = [
    { code: "en", label: "English" },
    { code: "tr", label: "Türkçe" },
    { code: "de", label: "Deutsch" },
    { code: "fr", label: "Français" },
    { code: "es", label: "Español" },
    { code: "ru", label: "Русский" },
    { code: "pt", label: "Português" }
  ];

  function getLang() { return localStorage.getItem("eftu_lang") || "en"; }
  function t(key) {
    const d = (window.EFTU_I18N && window.EFTU_I18N[getLang()]) || {};
    const f = (window.EFTU_I18N && window.EFTU_I18N.en) || {};
    return d[key] !== undefined ? d[key] : (f[key] !== undefined ? f[key] : key);
  }
  window.eftuT = t;

  let toastEl, toastTimer;
  function showToast(msg) {
    if (!toastEl) {
      toastEl = document.createElement("div");
      toastEl.className = "toast";
      document.body.appendChild(toastEl);
    }
    toastEl.innerHTML = `${eftuIcon("checkCircle", 17)}<span>${msg}</span>`;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("show"), 2400);
  }
  window.showToast = showToast;

  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("eftu_theme", theme);
    const frame = document.getElementById("ideShot");
    if (frame && !frame.dataset.manual) {
      frame.classList.toggle("is-dark", theme === "dark");
      document.querySelectorAll("[data-ide-shot]").forEach(b => {
        b.classList.toggle("active", b.dataset.ideShot === theme);
      });
    }
  }

  function applyLang(code) {
    if (!window.EFTU_I18N || !window.EFTU_I18N[code]) code = "en";
    localStorage.setItem("eftu_lang", code);
    document.documentElement.lang = code;
    document.querySelectorAll("[data-i18n]").forEach(el => {
      const v = t(el.getAttribute("data-i18n"));
      if (v) el.textContent = v;
    });
    document.querySelectorAll("[data-i18n-html]").forEach(el => {
      const v = t(el.getAttribute("data-i18n-html"));
      if (v) el.innerHTML = v;
    });
    document.querySelectorAll("[data-i18n-ph]").forEach(el => {
      const v = t(el.getAttribute("data-i18n-ph"));
      if (v) el.setAttribute("placeholder", v);
    });
    const lbl = document.getElementById("langLabel");
    if (lbl) lbl.textContent = code.toUpperCase();
    document.querySelectorAll(".lang-menu button").forEach(b => {
      b.classList.toggle("active", b.dataset.lang === code);
    });
    window.dispatchEvent(new CustomEvent("eftu:lang", { detail: code }));
  }

  /* ---------- Cinematic Ambient Hero Canvas (Video-like 60fps Waves) ---------- */
  function initHeroCanvas() {
    const canvas = document.getElementById("heroCanvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let w = 0, h = 0, dpr = Math.min(window.devicePixelRatio || 1, 2);

    function resize() {
      const rect = canvas.parentElement.getBoundingClientRect();
      w = rect.width; h = rect.height;
      canvas.width = w * dpr; canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    resize();
    window.addEventListener("resize", resize);

    const nodes = Array.from({ length: 28 }, (_, i) => ({
      x: (i * 137.5) % 100 / 100,
      y: (i * 53.7) % 100 / 100,
      vx: ((i % 2 ? 1 : -1) * (0.00008 + (i % 5) * 0.00002)),
      vy: ((i % 3 ? 1 : -1) * (0.00006 + (i % 4) * 0.00002)),
      r: 1.6 + (i % 3) * 0.8
    }));

    let time = 0;
    function frame() {
      time += 0.007;
      const dark = document.documentElement.getAttribute("data-theme") === "dark";
      ctx.clearRect(0, 0, w, h);

      // 1. Soft architectural top-right radial glow
      const rg = ctx.createRadialGradient(w * 0.78, h * 0.36, 20, w * 0.78, h * 0.36, Math.max(w, h) * 0.55);
      if (dark) {
        rg.addColorStop(0, "rgba(99, 102, 241, 0.16)");
        rg.addColorStop(0.55, "rgba(59, 130, 246, 0.06)");
        rg.addColorStop(1, "rgba(8, 12, 20, 0)");
      } else {
        rg.addColorStop(0, "rgba(79, 70, 229, 0.08)");
        rg.addColorStop(0.55, "rgba(99, 102, 241, 0.03)");
        rg.addColorStop(1, "rgba(255, 255, 255, 0)");
      }
      ctx.fillStyle = rg;
      ctx.fillRect(0, 0, w, h);

      // 2. Flowing silk wave ribbons (video-like ambient motion)
      for (let k = 0; k < 4; k++) {
        ctx.beginPath();
        const baseY = h * (0.62 + k * 0.085);
        const amp = 22 + k * 8;
        const freq = 0.0022 + k * 0.0005;
        ctx.moveTo(0, baseY);
        for (let x = 0; x <= w; x += 24) {
          const y = baseY + Math.sin(x * freq + time * (1 + k * 0.25) + k * 1.4) * amp
                          + Math.cos(x * freq * 0.6 - time * 0.7) * (amp * 0.45);
          ctx.lineTo(x, y);
        }
        ctx.strokeStyle = dark
          ? `rgba(129, 140, 248, ${0.14 - k * 0.025})`
          : `rgba(79, 70, 229, ${0.10 - k * 0.018})`;
        ctx.lineWidth = 1.4;
        ctx.stroke();
      }

      // 3. Subtle connected particle constellation
      const pts = nodes.map(n => {
        n.x = (n.x + n.vx + 1) % 1;
        n.y = (n.y + n.vy + 1) % 1;
        return { x: n.x * w, y: n.y * h, r: n.r };
      });
      for (let i = 0; i < pts.length; i++) {
        for (let j = i + 1; j < pts.length; j++) {
          const dx = pts[i].x - pts[j].x, dy = pts[i].y - pts[j].y;
          const dist = Math.hypot(dx, dy);
          if (dist < 150) {
            const alpha = (1 - dist / 150) * (dark ? 0.14 : 0.09);
            ctx.strokeStyle = dark ? `rgba(129,140,248,${alpha})` : `rgba(79,70,229,${alpha})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(pts[i].x, pts[i].y);
            ctx.lineTo(pts[j].x, pts[j].y);
            ctx.stroke();
          }
        }
      }
      ctx.fillStyle = dark ? "rgba(129,140,248,0.32)" : "rgba(79,70,229,0.22)";
      pts.forEach(p => {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      });

      requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  }

  document.addEventListener("DOMContentLoaded", () => {
    if (window.renderIcons) renderIcons();

    // Language menu
    const langMenu = document.getElementById("langMenu");
    const langDd = document.getElementById("langDd");
    const langBtn = document.getElementById("langBtn");
    if (langMenu && langDd && langBtn) {
      langMenu.innerHTML = LANGS.map(l =>
        `<button type="button" data-lang="${l.code}"><span class="code">${l.code.toUpperCase()}</span><span>${l.label}</span>${eftuIcon("check", 15)}</button>`
      ).join("");
      langMenu.querySelectorAll("button").forEach(b => {
        b.addEventListener("click", () => { applyLang(b.dataset.lang); langDd.classList.remove("open"); });
      });
      langBtn.addEventListener("click", e => { e.stopPropagation(); langDd.classList.toggle("open"); });
      document.addEventListener("click", () => langDd.classList.remove("open"));
    }

    // Default theme = crisp white ("light")
    applyTheme(localStorage.getItem("eftu_theme") || "light");
    applyLang(getLang());

    const themeBtn = document.getElementById("themeToggle");
    if (themeBtn) {
      themeBtn.addEventListener("click", () => {
        const cur = document.documentElement.getAttribute("data-theme") || "light";
        applyTheme(cur === "dark" ? "light" : "dark");
      });
    }

    // Seamless header scroll state
    const header = document.querySelector(".site-header");
    if (header && !header.classList.contains("solid")) {
      const onScroll = () => header.classList.toggle("scrolled", window.scrollY > 20);
      window.addEventListener("scroll", onScroll, { passive: true });
      onScroll();
    }

    // Mobile drawer
    const menuBtn = document.getElementById("menuBtn");
    const drawer = document.getElementById("mobileDrawer");
    if (menuBtn && drawer) {
      menuBtn.addEventListener("click", () => drawer.classList.toggle("open"));
      drawer.querySelectorAll("a").forEach(a => a.addEventListener("click", () => drawer.classList.remove("open")));
    }

    // Copy & download placeholders
    document.querySelectorAll("[data-copy]").forEach(btn => {
      btn.addEventListener("click", () => {
        navigator.clipboard?.writeText(btn.getAttribute("data-copy"));
        showToast(t("copied"));
      });
    });
    document.querySelectorAll("[data-dl-placeholder]").forEach(btn => {
      btn.addEventListener("click", e => { e.preventDefault(); showToast(t("dl_soon")); });
    });

    // Reveal on scroll (plus immediate reveal for hash jumps & visible elements)
    const revealEls = [...document.querySelectorAll(".reveal")];
    const checkVisible = () => {
      revealEls.forEach(el => {
        const r = el.getBoundingClientRect();
        if (r.top < window.innerHeight + 120) el.classList.add("in");
      });
    };
    const io = new IntersectionObserver(entries => {
      entries.forEach(en => {
        if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
      });
    }, { threshold: 0.01 });
    revealEls.forEach(el => io.observe(el));
    if (window.location.hash) revealEls.forEach(el => el.classList.add("in"));
    window.addEventListener("hashchange", () => revealEls.forEach(el => el.classList.add("in")));
    window.addEventListener("scroll", checkVisible, { passive: true });
    checkVisible();

    // Start ambient canvas hero
    initHeroCanvas();

    // Live GitHub Releases total download counter (official repo only)
    const dlEl = document.getElementById("dlTotalCount");
    if (dlEl) {
      fetch("https://api.github.com/repos/whyefkan/EftuScript/releases")
        .then(r => r.ok ? r.json() : [])
        .then(rels => {
          let total = 0;
          if (Array.isArray(rels)) {
            rels.forEach(rel => (rel.assets || []).forEach(a => { total += (a.download_count || 0); }));
          }
          dlEl.textContent = total.toLocaleString();
        })
        .catch(() => { dlEl.textContent = "—"; });
    }
  });
})();
