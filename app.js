(() => {
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  // ---- work grid ----
  const grid = document.getElementById("work-grid");
  if (grid && window.PROJECTS) {
    const card = (p) => {
      const ext = /^https?:/.test(p.href);
      const live = /live/i.test(p.status);
      const stats = p.featured && p.stats
        ? `<div class="card-mini-stats">${p.stats.map((s) => `<div><b>${esc(s.n)}</b><span>${esc(s.l)}</span></div>`).join("")}</div>`
        : "";
      const art = p.logo
        ? `<div class="card-art" style="--accent:${esc(p.accent || "#3E6B8F")}"><div class="orbit"></div><div class="orbit two"></div><img src="${esc(p.logo)}" alt="" loading="lazy"></div>`
        : "";
      return `
        <a class="card reveal${p.featured ? " featured" : ""}" href="${esc(p.href)}"${ext ? ' target="_blank" rel="noopener"' : ""}>
          <div class="card-body">
            <div class="card-top">
              <span class="mono">${esc(p.kind)} · ${esc(p.year)}</span>
              <span class="pill${live ? " live" : ""}">${esc(p.status)}</span>
            </div>
            <h3>${esc(p.name)}</h3>
            <p>${esc(p.blurb)}</p>
            ${stats}
            <div class="tags">${(p.tags || []).map((t) => `<span class="tag">${esc(t)}</span>`).join("")}</div>
            <span class="card-cta">Read the case study <span class="arrow">→</span></span>
          </div>
          ${p.featured ? art : ""}
        </a>`;
    };
    const slot = (label) => `
      <div class="card slot reveal">
        <div class="card-body">
          <span class="mono">Next build · loading</span>
          <h3>${label}</h3>
          <p>More AI builds are on the way.</p>
        </div>
      </div>`;
    const featured = window.PROJECTS.filter((p) => p.featured);
    const rest = window.PROJECTS.filter((p) => !p.featured);
    // Keep the row under the hero card visually full: pad with "coming next" slots.
    const slots = rest.length === 0 ? 3 : (3 - (rest.length % 3)) % 3;
    grid.innerHTML =
      featured.map(card).join("") +
      rest.map(card).join("") +
      Array.from({ length: slots }, (_, i) => slot(["Agent", "Copilot", "Pipeline"][i % 3] + "<span class='acid'>_</span>")).join("");
  }

  // ---- commit ticker: duplicate the track so the loop is seamless ----
  document.querySelectorAll(".ticker-track").forEach((t) => { t.innerHTML += t.innerHTML; });

  // ---- nav border on scroll ----
  const nav = document.querySelector(".nav");
  const onScroll = () => nav && nav.classList.toggle("scrolled", window.scrollY > 8);
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // ---- count-up numbers: <span data-count="627" data-suffix="k"> ----
  const countUp = (el) => {
    const target = parseFloat(el.dataset.count);
    const dec = (el.dataset.count.split(".")[1] || "").length;
    const dur = 1600;
    const t0 = performance.now();
    const tick = (now) => {
      const k = Math.min(1, (now - t0) / dur);
      const e = 1 - Math.pow(1 - k, 4);
      el.textContent = (target * e).toLocaleString(undefined, { minimumFractionDigits: dec, maximumFractionDigits: dec });
      if (k < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };

  // ---- reveal + one-shot animations ----
  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (!en.isIntersecting) return;
      const el = en.target;
      el.classList.add("in");
      el.querySelectorAll("[data-count]").forEach(countUp);
      if (el.matches("[data-count]")) countUp(el);
      el.querySelectorAll("[data-width]").forEach((b) => (b.style.width = b.dataset.width));
      el.querySelectorAll("[data-height]").forEach((b) => (b.style.height = b.dataset.height));
      if (el.dataset.typewriter !== undefined) typewriter(el);
      io.unobserve(el);
    });
  }, { threshold: 0.15 });
  document.querySelectorAll(".reveal, [data-observe]").forEach((el) => io.observe(el));

  // ---- terminal typewriter: lines in <template>, typed one by one ----
  function typewriter(el) {
    const body = el.querySelector(".term-body");
    const tpl = el.querySelector("template");
    if (!body || !tpl) return;
    const lines = [...tpl.content.children];
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) { lines.forEach((l) => body.appendChild(l.cloneNode(true))); return; }
    let i = 0;
    const caret = document.createElement("span");
    caret.className = "caret";
    const next = () => {
      if (i >= lines.length) { body.appendChild(caret); return; }
      const src = lines[i++];
      const line = src.cloneNode(false);
      body.appendChild(line);
      const text = src.textContent;
      let j = 0;
      const speed = src.classList.contains("q") ? 26 : 8;
      const type = () => {
        line.textContent = text.slice(0, ++j);
        if (j < text.length) setTimeout(type, speed);
        else setTimeout(next, src.classList.contains("q") ? 500 : 180);
      };
      type();
    };
    next();
  }

  const y = document.getElementById("year");
  if (y) y.textContent = new Date().getFullYear();
})();
