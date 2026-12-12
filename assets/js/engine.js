/* ENGINE — shared on every site. Reads window.SITE (config.js). Don't edit per client. */
(function () {
  const S = window.SITE || {};
  const B = S.business || {}, C = S.contact || {};
  const esc = v => String(v == null ? "" : v).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const here = (location.pathname.split("/").pop() || "index.html");
  const arrow = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
  const phoneIco = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/></svg>';
  const mark = () => B.logo ? `<img src="${esc(B.logo)}" alt="">` : (window.MARK || "");
  const pages = S.pages || [];
  const cur = p => (p.href === here || (here === "" && p.href === "index.html")) ? ' aria-current="page"' : "";
  const tel = C.phone ? "tel:" + C.phone.replace(/[^\d+]/g, "") : "";

  function nav() {
    const n = document.createElement("header");
    n.className = "nav";
    n.innerHTML = `<div class="wrap">
      <a class="brand" href="index.html">${mark()}<span>${esc(B.name)}<small>${esc(B.trade)}${B.tag ? " · " + esc(B.tag) : ""}</small></span></a>
      <nav class="nav-main" aria-label="Navigation principale"><ul class="nav-links">${pages.map(p => `<li><a href="${esc(p.href)}"${cur(p)}>${esc(p.label)}</a></li>`).join("")}</ul></nav>
      ${S.cta ? `<a class="btn btn-primary nav-cta" href="${esc(S.cta.href)}">${esc(S.cta.label)}</a>` : ""}
      <button class="burger" aria-label="Ouvrir le menu" aria-expanded="false" aria-controls="menu-sheet"><span></span><span></span></button>
    </div>`;
    const skip = document.querySelector(".skip");
    skip ? skip.after(n) : document.body.prepend(n);
    const sh = document.createElement("div");
    sh.className = "sheet"; sh.id = "menu-sheet"; sh.setAttribute("role", "dialog"); sh.setAttribute("aria-modal", "true"); sh.setAttribute("aria-label", "Menu");
    sh.innerHTML = `<div class="sheet-top"><span class="brand">${mark()}<span>${esc(B.name)}</span></span><button class="sheet-close" aria-label="Fermer le menu">×</button></div>
      <nav aria-label="Menu">${pages.map(p => `<a href="${esc(p.href)}"${cur(p)}>${esc(p.label)}</a>`).join("")}</nav>
      <div class="sheet-foot">${S.cta ? `<a class="btn" href="${esc(S.cta.href)}">${esc(S.cta.label)} ${arrow}</a>` : ""}${tel ? `<a class="btn" href="${tel}">${phoneIco} ${esc(C.phone)}</a>` : ""}</div>`;
    document.body.appendChild(sh);
    const burger = n.querySelector(".burger");
    const open = v => {
      sh.classList.toggle("open", v); document.body.classList.toggle("locked", v); burger.setAttribute("aria-expanded", v);
      // everything except the sheet becomes inert while it is open, so Tab stays inside the menu
      [...document.body.children].forEach(el => { if (el !== sh) el.inert = v; });
      if (v) sh.querySelector(".sheet-close").focus();
    };
    burger.addEventListener("click", () => open(true));
    sh.querySelector(".sheet-close").addEventListener("click", () => { open(false); burger.focus(); });
    sh.querySelectorAll("nav a").forEach(a => a.addEventListener("click", () => open(false)));
    addEventListener("keydown", e => { if (e.key === "Escape" && sh.classList.contains("open")) { open(false); burger.focus(); } });
    const onS = () => n.classList.toggle("scrolled", scrollY > 8);
    addEventListener("scroll", onS, { passive: true }); onS();
  }

  function footer() {
    const f = document.createElement("footer");
    f.className = "footer";
    const z = S.zones || {};
    const zl = [...(z.cities || []).map(c => c.name), ...(z.departments || []).map(d => `${d.name} (${d.code})`)];
    f.innerHTML = `<div class="wrap">
      <div class="foot-grid">
        <div><p class="foot-big">${esc(S.footerLine || B.name)}</p>${S.cta ? `<a class="btn btn-primary" href="${esc(S.cta.href)}">${esc(S.cta.label)} ${arrow}</a>` : ""}</div>
        <div><h2 class="foot-h">Pages</h2><ul>${pages.map(p => `<li><a href="${esc(p.href)}">${esc(p.label)}</a></li>`).join("")}</ul></div>
        <div><h2 class="foot-h">Contact</h2><ul>
          ${tel ? `<li><a href="${tel}">${esc(C.phone)}</a></li>` : ""}
          ${C.email ? `<li><a href="mailto:${esc(C.email)}">${esc(C.email)}</a></li>` : ""}
          ${C.address ? `<li>${C.mapsUrl ? `<a href="${esc(C.mapsUrl)}" target="_blank" rel="noopener">${esc(C.address)}</a>` : esc(C.address)}</li>` : ""}
          ${zl.length ? `<li class="muted-foot">${zl.map(esc).join(", ")}</li>` : ""}
        </ul></div>
      </div>
      <div class="foot-base"><span>© ${new Date().getFullYear()} ${esc(B.name)}${B.tag ? " " + esc(B.tag) : ""}</span>${S.demo ? `<span>${esc(S.demoLine || "Site de démonstration")}</span>` : ""}</div>
    </div>`;
    document.body.appendChild(f);
  }

  function preloader() {
    const root = document.documentElement;
    // opt-in: only pages whose <head> adds the "pl" class get the preloader
    if (!root.classList.contains("pl")) { document.body.classList.add("entering"); return; }
    let seen = true;
    try { seen = !!sessionStorage.getItem("pl"); sessionStorage.setItem("pl", "1"); } catch (e) {}
    if (seen || reduce) { root.classList.remove("pl"); document.body.classList.add("entering"); return; }
    const p = document.createElement("div");
    p.className = "preloader";
    p.innerHTML = `<div class="pl-mark">${mark()}<span>${esc(B.name)}</span><div class="pl-bar"><i></i></div></div>`;
    document.body.appendChild(p);
    root.classList.remove("pl");
    setTimeout(() => { p.classList.add("done"); document.dispatchEvent(new Event("site:ready")); setTimeout(() => p.remove(), 900); }, 1300);
    return true;
  }

  function slots() {
    const imgs = S.images || {};
    document.querySelectorAll("[data-slot]").forEach(el => {
      const src = imgs[el.dataset.slot];
      el.classList.add("slot");
      if (src) {
        el.innerHTML = `<img src="${esc(src)}" alt="${esc(el.dataset.alt || "")}" loading="lazy">`;
        el.querySelector("img").addEventListener("error", () => { el.innerHTML = ""; el.classList.add("empty"); });
      } else el.classList.add("empty");
    });
  }

  /* Hours: returns {has, open, today:[slots], next} in the business timezone */
  function hoursInfo() {
    const H = S.hours || {};
    const has = Object.values(H).some(d => d && d.length);
    if (!has) return { has: false };
    const now = new Date(new Date().toLocaleString("en-US", { timeZone: C.timezone || undefined }));
    const d = now.getDay(), m = now.getHours() * 60 + now.getMinutes();
    const toM = t => { const [h, mm] = t.split(":").map(Number); return h * 60 + mm; };
    const today = H[d] || [];
    const open = today.some(s => { const [a, b] = s.split("-"); return m >= toM(a) && m < toM(b); });
    return { has, open, today, day: d };
  }

  function reveals() {
    document.querySelectorAll(".words").forEach(el => {
      if (el.dataset.split) return; el.dataset.split = 1;
      let i = 0;
      el.innerHTML = el.textContent.trim().split(/\s+/).map(w => `<span class="w"><span style="transition-delay:${(i++ * 0.06).toFixed(2)}s">${esc(w)}</span></span>`).join(" ");
    });
    const els = document.querySelectorAll(".rv,.clip,.words");
    if (reduce || !("IntersectionObserver" in window)) { els.forEach(e => e.classList.add("in")); return; }
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { rootMargin: "0px 0px -8% 0px", threshold: .08 });
    els.forEach(e => io.observe(e));
  }

  function pageFade() {
    if (reduce) return;
    const f = document.createElement("div"); f.className = "fade"; document.body.appendChild(f);
    document.addEventListener("click", e => {
      const a = e.target.closest("a"); if (!a) return;
      const href = a.getAttribute("href") || "";
      if (!/\.html($|#)/.test(href) || a.target || e.metaKey || e.ctrlKey || e.shiftKey) return;
      if (href.split("#")[0] === here && href.includes("#")) return;
      e.preventDefault(); f.classList.add("on");
      setTimeout(() => { location.href = href; }, 120);
    });
    addEventListener("pageshow", () => f.classList.remove("on"));
  }

  function demoForms() {
    document.querySelectorAll("form[data-demo]").forEach(fm => {
      fm.addEventListener("submit", e => {
        e.preventDefault();
        const msg = fm.querySelector(".form-msg");
        const bad = [...fm.querySelectorAll("[required]")].find(i => !i.value.trim());
        if (bad) { bad.focus(); if (msg) { msg.textContent = "Il manque une information : " + (fm.querySelector(`label[for="${bad.id}"]`)?.textContent || "champ requis") + "."; msg.classList.add("show"); } return; }
        if (msg) { msg.textContent = fm.dataset.demo; msg.classList.add("show"); }
      });
    });
  }

  window.ENGINE = { esc, arrow, phoneIco, tel, hoursInfo, reduce };

  document.addEventListener("DOMContentLoaded", () => {
    nav(); footer(); slots(); demoForms(); pageFade();
    const waiting = preloader();
    if (waiting) document.addEventListener("site:ready", reveals, { once: true }); else reveals();
  });
})();
