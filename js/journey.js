/* ÈNVOQUE LANDLORD HANDBOOK: THE JOURNEY (scroll engine) */
(() => {
  "use strict";
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const isMobile = () => innerWidth <= 900;

  /* ---------- chapter rail ---------- */
  const secs = $$("main > section[data-name]");
  const rail = $(".rail");
  rail.innerHTML = secs.map(s => `<a href="#${s.id}" aria-label="${s.dataset.title}"><span>${s.dataset.name}</span></a>`).join("");
  const railA = $$("a", rail);

  /* ---------- intro ---------- */
  const intro = $("#intro");
  addEventListener("load", () => setTimeout(() => intro.classList.add("go"), 150));
  setTimeout(() => intro.classList.add("go"), 900);
  if (!reduce && matchMedia("(pointer:fine)").matches) {
    let tx = 0, ty = 0, cx = 0, cy = 0;
    intro.addEventListener("pointermove", e => {
      const r = intro.getBoundingClientRect();
      tx = ((e.clientX - r.left) / r.width - .5) * -34; ty = ((e.clientY - r.top) / r.height - .5) * -24;
    });
    (function loop() { cx += (tx - cx) * .06; cy += (ty - cy) * .06; intro.style.setProperty("--mx", cx.toFixed(1) + "px"); intro.style.setProperty("--my", cy.toFixed(1) + "px"); requestAnimationFrame(loop); })();
  }

  /* ---------- welcome beats (pinned) ---------- */
  const wel = $("#welcome"), beats = $$(".beat", wel), wdots = $(".dots", wel), wbg = $(".bgimg", wel), wpin = $(".pin", wel);
  beats.forEach(() => wdots.appendChild(document.createElement("i")));
  const wdotEls = $$("i", wdots);
  const trio = $$(".trio span", wel), trioLine = $("#trio-line");
  const TRIO = ["To embody bold design, cultural relevance, and confident, expressive style.", "To stir emotion, bring forth value, and create moments that matter.", "To activate growth, leadership, and motion in your investment journey."];
  const TRIO_BEAT = 3;

  /* ---------- fee explorer ---------- */
  const exlist = $("#exlist"), fees = (window.HB && window.HB.fees) || [];
  exlist.innerHTML = fees.map((f, i) => `<li><button type="button" data-i="${i}" aria-pressed="${i === 0}"><b>${f.n}</b><span>${f.t}</span><small>${f.tag}</small></button></li>`).join("");
  const exBtns = $$("button", exlist);
  function showFee(i) {
    const f = fees[i]; if (!f) return;
    exBtns.forEach((b, k) => b.setAttribute("aria-pressed", String(k === i)));
    $("#exnum").textContent = f.n; $("#extag").textContent = f.tag; $("#exh").textContent = f.t; $("#exp").textContent = f.d;
    const body = $("#exbody"), p = $("#exp");
    [body, p].forEach(el => { el.classList.remove("swap"); void el.offsetWidth; el.classList.add("swap"); });
  }
  exlist.addEventListener("click", e => { const b = e.target.closest("button"); if (b) showFee(+b.dataset.i); });
  if (fees.length) showFee(0);


  /* ---------- experience wheel ---------- */
  const mom = (window.HB && window.HB.moments) || [], xplist = $("#xplist"), xpout = $(".xpout");
  xplist.innerHTML = mom.map((m, i) => `<li><button type="button" data-i="${i}" aria-pressed="${i === 0}"><b>${String(i + 1).padStart(2, "0")}</b><span>${m.t}</span></button></li>`).join("");
  const xpBtns = $$("button", xplist);
  function showMoment(i) {
    const m = mom[i]; if (!m) return;
    xpBtns.forEach((b, k) => b.setAttribute("aria-pressed", String(k === i)));
    $("#xpn").textContent = String(i + 1).padStart(2, "0"); $("#xph").textContent = m.t; $("#xpd").textContent = m.d;
    $("#xparc").style.strokeDasharray = (i + 1) + " " + (mom.length - i);
    xpout.classList.remove("swap"); void xpout.offsetWidth; xpout.classList.add("swap");
  }
  xplist.addEventListener("click", e => { const b = e.target.closest("button"); if (b) showMoment(+b.dataset.i); });
  if (mom.length) showMoment(0);



  /* ---------- tenancy timeline (pinned horizontal track, same dwell-and-glide as the Brand Guide pillars) ---------- */
  const TL = $("#tenancy"), tlTrack = $("#tltrack"), STOPS = (window.HB && window.HB.stops) || [];
  const esc = s => String(s).replace(/[&<>]/g, m => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" }[m]));
  if (TL && tlTrack) {
    /* Each stop is TWO frames on the track: a title frame (image, headline, lede, intro) then a detail frame
       (the titled points and the closing line). Generous type, no cramming. */
    const frames = [];
    const logical = [...new Set(STOPS.map(s => s.n))];
    STOPS.forEach((s, i) => {
      const si = logical.indexOf(s.n);
      if (!s.detailOnly) frames.push({ stop: si, kind: "title", html: `
      <article class="stop title" id="stop-${s.id}" style="--tint:${s.tint};--accent:${s.accent};--pos:${s.pos}" aria-label="${esc(s.name)}">
        <div class="svis" aria-hidden="true"><div class="im" data-tlpar style="background-image:url(assets/img/${s.img}.jpg)"></div><span class="big">${s.n}</span></div>
        <div class="stxt">
          <span class="eyebrow">Step ${s.n} of ${String(logical.length).padStart(2, "0")}</span>
          <h3 class="pan">${esc(s.head)}</h3>
          <p class="lede ivy">${esc(s.lede)}${s.sub ? ` <em>${esc(s.sub)}</em>` : ""}</p>
          ${s.intro ? `<p class="intro">${esc(s.intro)}</p>` : ""}
        </div>
      </article>` });
      frames.push({ stop: si, kind: "detail", html: `
      <article class="stop detail" style="--tint:${s.tint};--accent:${s.accent};--cols:${s.cols || 2}" aria-label="${esc(s.name)}, the detail">
        <div class="dwrap">
          <span class="eyebrow">${esc(s.name)}${s.title ? ` · ${esc(s.title)}` : ""}</span>
          <div class="sgrid">
            ${(s.blocks || []).map(b => `<div><h4>${esc(b.h)}</h4><p>${esc(b.p)}</p></div>`).join("")}
            ${(s.lists || []).map(l => `<div><h4>${esc(l.h)}</h4><ul>${l.li.map(x => `<li>${esc(x)}</li>`).join("")}</ul></div>`).join("")}
          </div>
          ${s.extra ? `<p class="sextra">${esc(s.extra)}</p>` : ""}
          ${s.close ? `<div class="sclose">${s.close.map(c => `<p>${esc(c)}</p>`).join("")}</div>` : ""}
        </div>
      </article>` });
    });
    tlTrack.innerHTML = frames.map(f => f.html).join("");
    window.__tlFrames = frames;
    const LOG = logical.map(nn => STOPS.find(s => s.n === nn)); window.__tlLogical = LOG;
    const n = LOG.length;
    TL.style.setProperty("--tl-h", (frames.length * 120) + "vh");
    $(".tl-ticks", TL).innerHTML = LOG.map((s, i) => `<li style="left:${n > 1 ? (i / (n - 1)) * 100 : 0}%"></li>`).join("");
  }
  const tlStops = $$(".stop", TL || document), tlNum = $(".tl-n"), tlName = $(".tl-name");
  let tlLast = -1;


  /* ---------- protection: what-if picker ---------- */
  const PR = (window.HB && window.HB.protect) || null;
  if (PR && $("#prlist")) {
    const ex = s => String(s).replace(/[&<>]/g, m => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" }[m]));
    $("#prlede").textContent = PR.lede; $("#prclose1").textContent = PR.close[0]; $("#prclose2").textContent = PR.close[1];
    const list = $("#prlist"), ptag = $("#prtag"), ph = $("#prh"), pbody = $("#prbody");
    list.innerHTML = PR.cards.map((c, i) => `<button type="button" role="listitem" aria-pressed="${i === 0}" data-i="${i}"><b>${String(i + 1).padStart(2, "0")}</b><span>${ex(c.q)}</span></button>`).join("");
    const show = i => {
      const c = PR.cards[i]; ptag.textContent = c.tag; ph.textContent = c.h;
      pbody.style.animation = "none"; void pbody.offsetWidth; pbody.style.animation = "";
      pbody.innerHTML = (c.p ? `<p>${ex(c.p)}</p>` : "") + (c.li ? `<ul>${c.li.map(x => `<li>${ex(x)}</li>`).join("")}</ul>` : "") + (c.p2 ? `<p class="${c.id === "ncat" || c.id === "garden" || c.id === "mould" ? "after" : ""}">${ex(c.p2)}</p>` : "");
      $$("button", list).forEach((b, k) => b.setAttribute("aria-pressed", String(k === i)));
    };
    list.addEventListener("click", e => { const b = e.target.closest("button"); if (b) show(+b.dataset.i); });
    show(0);
  }


  /* ---------- client exclusives: division picker ---------- */
  const EX = (window.HB && window.HB.exclusives) || null;
  if (EX && $("#extabs")) {
    const ex = s => String(s).replace(/[&<>]/g, m => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" }[m]));
    const ul = a => a && a.length ? `<ul>${a.map(x => `<li>${ex(x)}</li>`).join("")}</ul>` : "";
    $("#exhead").textContent = EX.head; $("#exlede").textContent = EX.lede; $("#exclose").textContent = EX.close[0];
    const tabs = $("#extabs"), stage = $("#exstage");
    tabs.innerHTML = EX.divs.map((d, i) => `<button type="button" role="tab" aria-selected="${i === 0}" data-i="${i}">${ex(d.name)}</button>`).join("");
    const show = i => {
      const d = EX.divs[i];
      stage.style.setProperty("--xc", d.colour); $("#exclusives").style.setProperty("--xa", d.accent); stage.style.setProperty("--xa", d.accent);
      $("#exnum").textContent = d.n; $("#expage").textContent = d.page; $("#exname").textContent = d.name; $("#exline").textContent = d.line;
      const left = `<div class="ex-col">${d.paras.map(p => `<p>${ex(p)}</p>`).join("")}</div>`;
      const right = `<div class="ex-col">${d.lead ? `<h4>${ex(d.lead)}</h4>` : ""}${ul(d.li)}${d.lead2 ? `<h4>${ex(d.lead2)}</h4>` : ""}${ul(d.li2)}${(d.more || []).map(p => `<p>${ex(p)}</p>`).join("")}</div>`;
      const subs = (d.subs || []).map(s => `<div class="ex-col wide"><h4>${ex(s.h)}</h4><p>${ex(s.p)}</p>${s.p2 ? `<p>${ex(s.p2)}</p>` : ""}${ul(s.li)}${s.p3 ? `<p>${ex(s.p3)}</p>` : ""}</div>`).join("");
      const cols = $("#excols"); cols.style.animation = "none"; void cols.offsetWidth; cols.style.animation = "";
      cols.innerHTML = left + right + subs;
      $$("button", tabs).forEach((b, k) => b.setAttribute("aria-selected", String(k === i)));
    };
    tabs.addEventListener("click", e => { const b = e.target.closest("button"); if (b) show(+b.dataset.i); });
    show(0);
  }


  /* ---------- behind the scenes: 12 duties light as you scroll, triad beats, matrix ---------- */
  const BH = (window.HB && window.HB.behind) || null;
  if (BH && $("#bhlist")) {
    const ex = s => String(s).replace(/[&<>]/g, m => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" }[m]));
    $("#bhseen").textContent = BH.seen; $("#bhlede").textContent = BH.lede; $("#bhfrom").textContent = BH.from; $("#bhunseen").textContent = BH.unseen;
    $("#bhlist").innerHTML = BH.duties.map(d => `<li>${ex(d)}</li>`).join("");
    $("#bhtriad").innerHTML = BH.triad.map(t => `<p>${ex(t)}</p>`).join("");
    $("#mxlede").textContent = BH.matrixLede; $("#mxintro").textContent = BH.matrixIntro; $("#mxclose").textContent = BH.close;
    $("#mxth").textContent = BH.trad.h; $("#mxwh").textContent = BH.way.h;
    $("#mxtl").innerHTML = BH.trad.li.map((t, i) => `<li style="--i:${i}">${ex(t)}</li>`).join("");
    $("#mxwl").innerHTML = BH.way.li.map((t, i) => `<li style="--i:${i}">${ex(t)}</li>`).join("");
    const items = $$("#bhlist li"), n = items.length, num = $("#bhn"), work = $("#bhwork");
    const tri = $$("#bhtriad p"), mx = $("#matrix");
    const upd = () => {
      const narrow = matchMedia("(max-width:900px)").matches;
      let k;
      if (narrow) {
        k = 0; items.forEach((li, i) => { const on = li.getBoundingClientRect().top < innerHeight * 0.78; li.classList.toggle("on", on); if (on) k = i + 1; });
      } else {
        const r = work.getBoundingClientRect(), span = r.height - innerHeight;
        const p = Math.max(0, Math.min(1, -r.top / Math.max(1, span)));
        k = Math.round(p * n);
        items.forEach((li, i) => li.classList.toggle("on", i < k));
      }
      num.textContent = String(k).padStart(2, "0");
      tri.forEach(t => { const b = t.getBoundingClientRect(); t.classList.toggle("on", b.top < innerHeight * 0.72 && b.bottom > innerHeight * 0.1); });
      const m = mx.getBoundingClientRect(); if (m.top < innerHeight * 0.55) mx.classList.add("in-view");
    };
    addEventListener("scroll", upd, { passive: true }); addEventListener("resize", upd); upd();
  }


  /* ---------- glossary: A to Z rail, live search, big entry ---------- */
  const GL = (window.HB && window.HB.glossary) || null;
  if (GL && $("#gllist")) {
    const ex = s => String(s).replace(/[&<>]/g, m => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" }[m]));
    $("#gllede").textContent = GL.lede; $("#glown").textContent = GL.own;
    const C = GL.close; $("#clsite").textContent = C.site; $("#cla").innerHTML = C.a.map(ex).join("<br>"); $("#clb").innerHTML = C.b.map(ex).join("<br>");
    $("#clp").textContent = C.p; $("#clq").textContent = C.q; $("#clseen").innerHTML = C.seen.map(ex).join("<br>"); $("#clr").innerHTML = C.r.map(ex).join("<br>");
    const terms = GL.terms.map((t, i) => ({ ...t, i, L: t.t[0].toUpperCase() }));
    const have = new Set(terms.map(t => t.L));
    const rail = $("#glrail"), list = $("#gllist"), q = $("#glq");
    rail.innerHTML = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("").map(l => `<button type="button" data-l="${l}" aria-selected="false"${have.has(l) ? "" : " disabled"} aria-label="${l}${have.has(l) ? "" : ", no terms"}">${l}</button>`).join("");
    let cur = 0, letter = "";
    const card = t => { $("#gllet").textContent = t.L; $("#glterm").textContent = t.t; $("#gldef").textContent = t.d; };
    const draw = () => {
      const needle = q.value.trim().toLowerCase();
      const shown = terms.filter(t => (!letter || t.L === letter) && (!needle || t.t.toLowerCase().includes(needle) || t.d.toLowerCase().includes(needle)));
      list.innerHTML = shown.length ? shown.map(t => `<li><button type="button" data-i="${t.i}" aria-selected="${t.i === cur}">${ex(t.t)}<em>${t.L}</em></button></li>`).join("") : `<li class="gl-empty">No term matches that. Try another word.</li>`;
      $("#glcount").textContent = `${shown.length} of ${terms.length} terms`;
      $$("button", rail).forEach(b => b.setAttribute("aria-selected", String(b.dataset.l === letter)));
      if (shown.length && !shown.some(t => t.i === cur)) { cur = shown[0].i; $$("button", list).forEach((b, k) => b.setAttribute("aria-selected", String(k === 0))); }
      if (shown.length) card(terms[cur]);
    };
    list.addEventListener("click", e => { const b = e.target.closest("button[data-i]"); if (!b) return; cur = +b.dataset.i; $$("button", list).forEach(x => x.setAttribute("aria-selected", String(x === b))); card(terms[cur]); });
    rail.addEventListener("click", e => { const b = e.target.closest("button"); if (!b || b.disabled) return; letter = letter === b.dataset.l ? "" : b.dataset.l; draw(); });
    q.addEventListener("input", draw);
    draw();
  }

  /* ---------- investment specialist: lists + regions ---------- */
  const HBd = window.HB || {};
  const fill = (id, arr) => { const el = $(id); if (el) el.innerHTML = (arr || []).map(t => `<li>${t}</li>`).join(""); };
  fill("#splist-does", HBd.does); fill("#splist-how", HBd.how);
  const rgl = $("#rglist");
  if (rgl) {
    rgl.innerHTML = (HBd.regions || []).map((r, i) => `<button type="button" data-i="${i}" aria-pressed="false">${r}</button>`).join("");
    rgl.addEventListener("click", e => {
      const b = e.target.closest("button"); if (!b) return;
      const on = b.getAttribute("aria-pressed") === "true";
      $$("button", rgl).forEach(x => x.setAttribute("aria-pressed", "false"));
      if (!on) b.setAttribute("aria-pressed", "true");
    });
  }

  /* ---------- reveals ---------- */
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); } }), { threshold: .14, rootMargin: "0px 0px -6% 0px" });
  $$(".reveal").forEach(el => io.observe(el));


  const spImg = $(".sp-img");

  /* ---------- scroll loop ---------- */
  const chapname = $("#chapname"), chapbar = $(".chapnow b i"), topbar = $(".top");
  const LIGHT = $$("[data-light]");
  let vh = innerHeight, ticking = false, lastBeat = -1, lastTrio = -1;
  const sectionProgress = el => { const r = el.getBoundingClientRect(); return clamp(-r.top / Math.max(1, r.height - vh)); };

  function frame() {
    ticking = false;
    const doc = document.documentElement;
    doc.style.setProperty("--sp", (scrollY / Math.max(1, doc.scrollHeight - vh)).toFixed(4));

    let cur = 0; secs.forEach((s, i) => { if (s.getBoundingClientRect().top < vh * .5) cur = i; });
    chapname.textContent = secs[cur].dataset.name; railA.forEach((a, i) => a.classList.toggle("is-on", i === cur));
    const cr = secs[cur].getBoundingClientRect(); chapbar.style.setProperty("--p", clamp(-cr.top / Math.max(1, cr.height - vh)).toFixed(3));

    if (spImg && !reduce) { const hr = spImg.parentElement.getBoundingClientRect(); if (hr.bottom > -100 && hr.top < vh + 100) spImg.style.transform = `translate3d(0,${((hr.top + hr.height / 2 - vh / 2) * -.1).toFixed(1)}px,0)`; }


    // tenancy timeline: scroll drives horizontal travel on desktop, with a hold on each stop then a glide to the next
    if (TL && tlStops.length) {
      if (!isMobile()) {
        const raw = sectionProgress(TL), n = tlStops.length - 1, dist = tlTrack.scrollWidth - innerWidth;
        const seg = raw * n, i0 = Math.min(Math.max(n - 1, 0), Math.floor(seg)), f = seg - i0, HOLD = .34, t = clamp((f - HOLD) / (1 - 2 * HOLD)), e = t * t * t * (t * (t * 6 - 15) + 10);
        const p = n === 0 ? 0 : (raw >= 1 ? 1 : (i0 + e) / n);
        tlTrack.style.transform = `translate3d(${(-p * dist).toFixed(1)}px,0,0)`;
        TL.style.setProperty("--tp", p.toFixed(4));
        const cur = Math.round(p * n), si = (window.__tlFrames[cur] || { stop: 0 }).stop;
        /* the house travels continuously: frame progress mapped to stop progress (a stop spans its two frames) */
        const fpos = p * n, fl = Math.min(n, Math.floor(fpos)), ff = fpos - fl, s0 = (window.__tlFrames[fl] || { stop: 0 }).stop, s1 = (window.__tlFrames[Math.min(n, fl + 1)] || { stop: s0 }).stop;
        const sPos = s0 + (s1 - s0) * ff, S = Math.max(1, window.__tlLogical.length - 1);
        TL.style.setProperty("--sp2", clamp(sPos / S).toFixed(4));
        if (si !== tlLast) { tlLast = si; tlNum.textContent = window.__tlLogical[si].n; tlName.textContent = window.__tlLogical[si].name; }
        if (!reduce) $$("[data-tlpar]", TL).forEach(el => { const r = el.parentElement.getBoundingClientRect(); const off = (r.left + r.width / 2 - innerWidth / 2) * -.06; el.style.transform = `translate3d(${off.toFixed(1)}px,0,0)`; });
      } else { tlTrack.style.transform = ""; }
    }

    // header and rail follow the surface underneath (dark ink on pale sections, white elsewhere)
    { const probe = 34; const onLight = LIGHT.some(el => { const r = el.getBoundingClientRect(); return r.top <= probe && r.bottom >= probe; });
      topbar.classList.toggle("is-light", onLight); rail.classList.toggle("is-light", onLight); }

    // welcome beats
    { const p = sectionProgress(wel), n = beats.length, idx = Math.min(n - 1, Math.floor(p * n * .999));
      if (idx !== lastBeat) { lastBeat = idx; beats.forEach((b, i) => b.classList.toggle("is-on", i === idx)); wdotEls.forEach((d, i) => d.classList.toggle("is-on", i === idx)); wpin.dataset.n = String(idx + 1).padStart(2, "0"); }
      wbg.style.opacity = idx === 2 || idx === 8 || idx === 10 ? 1 : 0;
      if (idx === TRIO_BEAT) { const local = p * n - TRIO_BEAT, k = clamp(Math.floor(local * 3), 0, 2);
        trio.forEach((s, i) => s.classList.toggle("is-lit", i <= k));
        if (k !== lastTrio) { lastTrio = k; trioLine.textContent = TRIO[k]; } }
      else if (lastTrio !== -1) { lastTrio = -1; trio.forEach(s => s.classList.remove("is-lit")); trioLine.textContent = TRIO[0]; } }
  }
  const req = () => { if (!ticking) { ticking = true; requestAnimationFrame(frame); } };
  addEventListener("scroll", req, { passive: true });
  addEventListener("resize", () => { vh = innerHeight; req(); });
  frame();

  /* ---------- smooth anchor nav ---------- */
  document.addEventListener("click", e => {
    const a = e.target.closest('a[href^="#"]'); if (!a) return;
    const t = $(a.getAttribute("href")); if (!t) return; e.preventDefault();
    t.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
  });
})();
