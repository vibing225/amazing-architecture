/* SITE — Amazing Architecture: page content + signature pieces (plan/project slider, project builder) */
(function () {
  const S = window.SITE, C = S.contact;
  const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
  const esc = v => String(v == null ? "" : v).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const arrow = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
  const waIco = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.7.8-.8 1-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.3-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.7a2.7 2.7 0 0 0 1.8-1.3 2.2 2.2 0 0 0 .2-1.3c-.1-.1-.3-.2-.5-.3Z"/></svg>';
  const ICONS = {
    conception: '<path d="M4 20l4-1 11-11-3-3L5 16z"/><path d="M14 6l3 3"/><path d="M3 21h18"/>',
    ingenierie: '<path d="M4 20V9l8-5 8 5v11"/><path d="M4 20h16M9 20v-6h6v6M4 13h16"/>',
    suivi: '<path d="M4 15a8 8 0 0 1 16 0"/><path d="M2 15h20v3H2zM12 7V4M9 8l-1-3M15 8l1-3"/>',
    conseil: '<path d="M4 5h16v11H9l-5 4z"/><path d="M8 9h8M8 12h5"/>',
    phone: '<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="1"/><path d="M3 7l9 6 9-6"/>',
    pin: '<path d="M12 21s7-6.2 7-12a7 7 0 0 0-14 0c0 5.8 7 12 7 12z"/><circle cx="12" cy="9" r="2.5"/>',
    fb: '<path d="M15 3h-3a4 4 0 0 0-4 4v3H5v4h3v7h4v-7h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>'
  };
  const ico = k => `<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[k] || ""}</svg>`;
  const svc = id => S.services.find(s => s.id === id);
  const wa = text => C.whatsapp ? `https://wa.me/${C.whatsapp}?text=${encodeURIComponent(text)}` : "";
  const tel = C.phone ? "tel:" + C.phone.replace(/[^\d+]/g, "") : "";

  /* ---------- Plan / project slider ---------- */
  function baHTML(o) {
    return `<div class="ba" style="--pos:50%">
      <div class="ba-layer ba-after"><img src="${esc(o.project)}" alt="${esc(o.caption)}" draggable="false"></div>
      <div class="ba-layer ba-before"><img src="${esc(o.plan)}" alt="${esc(o.caption)} : dessin" draggable="false"></div>
      <span class="ba-tag l">${esc(o.left)}</span><span class="ba-tag r">${esc(o.right)}</span>
      <div class="ba-line" aria-hidden="true"><span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 6l-6 6 6 6M15 6l6 6-6 6"/></svg></span></div>
      <input class="ba-range" type="range" min="0" max="100" value="50" aria-label="Comparer ${esc(o.left)} et ${esc(o.right)}">
      <span class="ba-hint">Glissez pour construire</span>
    </div>`;
  }
  function wireBA(ba, intro) {
    const r = ba.querySelector(".ba-range");
    const set = v => { ba.style.setProperty("--pos", v + "%"); r.value = v; };
    r.addEventListener("input", () => { ba.classList.remove("anim"); ba.classList.add("touched"); set(r.value); });
    if (intro && !reduce) {
      set(100);
      requestAnimationFrame(() => requestAnimationFrame(() => { ba.classList.add("anim"); setTimeout(() => set(42), 350); }));
    }
  }
  function hero(el) {
    const list = S.heroShowcase || [];
    if (!list.length) return;
    el.innerHTML = `<div class="ba-holder"></div><div class="hero-under"><span class="cap"></span>
      ${list.length > 1 ? `<div class="tabs" role="tablist">${list.map((o, i) => `<button role="tab" aria-selected="${i === 0}" data-i="${i}">${esc(o.label)}</button>`).join("")}</div>` : ""}</div>`;
    const holder = el.querySelector(".ba-holder"), cap = el.querySelector(".cap");
    const show = (i, intro) => {
      const o = list[i];
      holder.innerHTML = baHTML(o); wireBA(holder.querySelector(".ba"), intro);
      cap.innerHTML = `<b>${esc(o.caption)}</b>`;
      el.querySelectorAll("[role=tab]").forEach(t => t.setAttribute("aria-selected", +t.dataset.i === i));
    };
    el.addEventListener("click", e => { const t = e.target.closest("[role=tab]"); if (t) show(+t.dataset.i, true); });
    let started = false;
    const go = () => { if (!started) { started = true; show(0, true); } };
    // start the "build" animation once the preloader is gone
    document.documentElement.classList.contains("pl") ? document.addEventListener("site:ready", go, { once: true }) : null;
    holder.innerHTML = baHTML(list[0]); cap.innerHTML = `<b>${esc(list[0].caption)}</b>`;
    setTimeout(go, document.documentElement.classList.contains("pl") ? 1500 : 200);
  }

  /* ---------- Expertise strip ---------- */
  const strip = el => el.innerHTML = S.services.map(s =>
    `<a class="rv" href="expertises.html#${s.id}">${ico(s.id)}<b>${esc(s.name)}</b><span>${esc(s.line)}</span></a>`).join("");

  /* ---------- Projects ---------- */
  const pgrid = el => el.innerHTML = S.projects.slice(0, 3).map(p =>
    `<a class="pcard rv" href="projets.html#${p.id}"><img src="${esc(p.img)}" alt="${esc(p.title)}" loading="lazy"><div class="pc-txt"><span class="kind">${esc(p.kind)}</span><h3>${esc(p.title)}</h3></div></a>`).join("");

  function plist(el) {
    el.innerHTML = S.projects.map(p => {
      const sc = (S.heroShowcase || []).find(o => o.project.includes(p.id === "villa" ? "villa" : p.id === "centre-sante" ? "maquette" : "__"));
      return `<article class="proj" id="${p.id}">
        <div class="pic rv">${sc ? baHTML(sc) : `<img src="${esc(p.img)}" alt="${esc(p.title)}" loading="lazy">`}</div>
        <div class="rv"><span class="kind">${esc(p.kind)}</span><h2>${esc(p.title)}</h2><p>${esc(p.text)}</p></div>
      </article>`;
    }).join("");
    el.querySelectorAll(".ba").forEach(b => wireBA(b, false));
  }

  /* ---------- Services page ---------- */
  const services = el => el.innerHTML = S.services.map(s => `<article class="svc" id="${s.id}">
      <div class="pic slant rv"><img src="${esc(s.img)}" alt="${esc(s.name)}" loading="lazy"></div>
      <div class="rv">${ico(s.id)}<h2>${esc(s.name)}</h2><p class="line">${esc(s.line)}</p><p class="detail">${esc(s.detail)}</p>
        <ul>${s.points.map(p => `<li>${esc(p)}</li>`).join("")}</ul>
        <a class="btn btn-primary" href="contact.html#projet">Parler de mon projet ${arrow}</a></div>
    </article>`).join("");

  /* ---------- Expertise (soil) ---------- */
  function expertise(el) {
    const X = S.expertise;
    el.querySelector("h2").textContent = X.title;
    el.querySelector("dl").innerHTML = X.points.map(p => `<dt>${esc(p.t)}</dt><dd>${esc(p.d)}</dd>`).join("");
  }

  /* ---------- Missions ---------- */
  const missions = el => el.innerHTML = S.missions.map((m, i) =>
    `<div class="rv"><b>Mission ${i + 1}</b><h3>${esc(m.t)}</h3><p>${esc(m.d)}</p></div>`).join("");

  /* ---------- SIGNATURE: "Préparer mon projet" ---------- */
  function builder(el) {
    const B = S.builder;
    el.innerHTML = `<div class="b-in">
        <div><span class="b-q" id="q1">Quel est votre projet ?</span><div class="opts" role="radiogroup" aria-labelledby="q1">${B.types.map(t => `<label><input type="radio" name="b-type" value="${t.id}"><span>${esc(t.label)}</span></label>`).join("")}</div></div>
        <div><span class="b-q" id="q2">Où en êtes-vous ?</span><div class="opts" role="radiogroup" aria-labelledby="q2">${B.stages.map(t => `<label><input type="radio" name="b-stage" value="${t.id}"><span>${esc(t.label)}</span></label>`).join("")}</div></div>
        <div class="field"><label for="b-where">Où se trouve le projet ? <span class="muted" style="font-weight:400">(facultatif)</span></label><input id="b-where" placeholder="Ex. Kipé, Ratoma"></div>
        <div class="field"><label for="b-name">Votre nom <span class="muted" style="font-weight:400">(facultatif)</span></label><input id="b-name" autocomplete="name"></div>
      </div>
      <div class="b-out" aria-live="polite"></div>`;
    const out = el.querySelector(".b-out");
    const pre = (n, v) => { const i = el.querySelector(`[name=${n}][value=${v}]`); if (i) i.checked = true; };
    pre("b-type", "villa"); pre("b-stage", "terrain");
    const render = () => {
      const t = B.types.find(x => x.id === el.querySelector('[name=b-type]:checked')?.value);
      const st = B.stages.find(x => x.id === el.querySelector('[name=b-stage]:checked')?.value);
      const where = el.querySelector("#b-where").value.trim(), name = el.querySelector("#b-name").value.trim();
      if (!t || !st) {
        out.innerHTML = `<div><h3>Votre parcours avec nous</h3><p class="sub">Choisissez votre projet et l'étape où vous en êtes : on vous montre comment on vous accompagne et quoi préparer.</p></div>
          <p class="b-empty">${!t && !st ? "Deux réponses et c'est prêt." : "Plus qu'une réponse."}</p>
          <div class="b-actions">${C.whatsapp ? `<a class="btn btn-primary btn-wa" href="${wa("Bonjour Amazing Architecture, je souhaite parler d'un projet.")}" target="_blank" rel="noopener">${waIco} Écrire sur WhatsApp</a>` : ""}</div>`;
        return;
      }
      const msg = `Bonjour Amazing Architecture${name ? ", je suis " + name : ""}. Je souhaite parler d'un projet : ${t.label.toLowerCase()}. Où j'en suis : ${st.label.toLowerCase()}.${where ? " Lieu : " + where + "." : ""}`;
      out.innerHTML = `<div><h3>${esc(t.label)}</h3><p class="sub">${esc(st.label)}${where ? " · " + esc(where) : ""}</p></div>
        <ol class="path">${st.plan.map((id, i) => `<li style="animation-delay:${i * 0.07}s"><span><b>${esc(svc(id).name)}</b><small>${esc(B.planNotes[id])}</small></span></li>`).join("")}</ol>
        ${st.soil || t.id === "immeuble" ? `<p class="soil">Avant de construire, on étudie votre sol : deux terrains voisins n'ont pas forcément la même résistance.</p>` : ""}
        <div class="bring"><h4>À préparer pour le premier rendez-vous</h4><ul>${st.bring.map(b => `<li>${esc(b)}</li>`).join("")}</ul></div>
        <div class="b-actions">
          ${C.whatsapp ? `<a class="btn btn-primary btn-wa" href="${wa(msg)}" target="_blank" rel="noopener">${waIco} Envoyer sur WhatsApp</a>` : ""}
          ${tel ? `<a class="btn btn-ghost" href="${tel}">Appeler</a>` : ""}
        </div>`;
    };
    el.addEventListener("change", render);
    el.addEventListener("input", e => { if (e.target.id === "b-where" || e.target.id === "b-name") render(); });
    render();
  }

  /* ---------- Contact cards ---------- */
  function cards(el) {
    const list = [
      C.whatsapp && { k: "wa", href: wa("Bonjour Amazing Architecture, je souhaite parler d'un projet."), small: "WhatsApp", b: C.phone, ext: 1 },
      C.phone && { k: "phone", href: tel, small: "Téléphone", b: C.phone },
      C.email && { k: "mail", href: "mailto:" + C.email, small: "E-mail", b: C.email },
      C.address && { k: "pin", small: "Adresse", b: C.address }
    ].filter(Boolean);
    el.innerHTML = list.map(c => {
      const icon = c.k === "wa" ? `<span class="ico" style="display:block">${waIco}</span>` : ico(c.k);
      const inner = `${icon}<small>${esc(c.small)}</small><b>${esc(c.b)}</b>`;
      return c.href ? `<a class="ccard rv" href="${esc(c.href)}"${c.ext ? ' target="_blank" rel="noopener"' : ""}>${inner}</a>` : `<div class="ccard rv">${inner}</div>`;
    }).join("");
  }

  /* WhatsApp links in static HTML */
  $$("[data-wa]").forEach(a => { if (C.whatsapp) { a.href = wa("Bonjour Amazing Architecture, je souhaite parler d'un projet."); a.target = "_blank"; a.rel = "noopener"; a.insertAdjacentHTML("afterbegin", waIco); } else a.remove(); });
  $$("[data-tel]").forEach(a => { if (tel) { a.href = tel; } else a.remove(); });
  $$("[data-pitch]").forEach(p => p.textContent = S.pitch);

  if ($("#hero-ba")) hero($("#hero-ba"));
  if ($("#strip")) strip($("#strip"));
  if ($("#pgrid")) pgrid($("#pgrid"));
  if ($("#plist")) plist($("#plist"));
  if ($("#services")) services($("#services"));
  if ($("#expertise")) expertise($("#expertise"));
  if ($("#missions")) missions($("#missions"));
  $$(".builder").forEach(builder);
  if ($("#cards")) cards($("#cards"));
})();
