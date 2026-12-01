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
