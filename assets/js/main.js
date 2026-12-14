/* Skill Srijan — site engine.
   Reads content from content.js (window.SITE) and renders the header,
   footer, cards and lists. You normally don't need to edit this file. */
(function () {
  "use strict";
  const S = window.SITE;
  if (!S) { console.error("content.js did not load"); return; }

  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => Array.from(c.querySelectorAll(s));
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const ICON = (name) => `<svg aria-hidden="true"><use href="assets/icons.svg#i-${name}"/></svg>`;
  const esc = (v) => String(v ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const get = (path) => path.split(".").reduce((o, k) => (o == null ? o : o[k]), S);
  const currentFile = () => (location.pathname.split("/").pop() || "index.html");
  const isPlaceholder = (href) => !href || href === "#";

  /* ---------- Header & footer ---------- */
  function renderHeader() {
    const el = $("#site-header");
    if (!el) return;
    const links = S.nav.map((n) => {
      const active = n.href === currentFile() ? ' aria-current="page"' : "";
      return `<a href="${esc(n.href)}"${active}>${esc(n.label)}</a>`;
    }).join("");
    el.innerHTML = `
      <header class="site-header" id="top">
        <div class="container nav-wrap">
          <a class="brand" href="index.html" aria-label="${esc(S.name)} home">
            <span class="brand-mark" aria-hidden="true">${ICON("chip")}</span>
            <span class="brand-text">${esc(S.name.split(" ")[0])}<span>${esc(S.name.split(" ").slice(1).join(" "))}</span></span>
          </a>
          <nav class="main-nav" id="main-nav" aria-label="Main">${links}</nav>
          <div class="nav-actions">
            <a class="btn btn-small btn-desktop" href="contact.html">Register</a>
            <button class="icon-btn menu-toggle" type="button" aria-expanded="false" aria-controls="main-nav" aria-label="Open menu">
              <span class="i-open">${ICON("menu")}</span><span class="i-close" hidden>${ICON("close")}</span>
            </button>
          </div>
        </div>
      </header>`;
  }

  function renderFooter() {
    const el = $("#site-footer");
    if (!el) return;
    const year = new Date().getFullYear();
    const explore = S.nav.map((n) => `<a href="${esc(n.href)}">${esc(n.label)}</a>`).join("");
    const social = S.social.map((s) => `<a href="${esc(s.url)}" ${isPlaceholder(s.url) ? 'data-toast="Add your ' + esc(s.name) + ' link"' : ""}>${esc(s.name)}</a>`).join("");
    el.innerHTML = `
      <footer class="site-footer">
        <div class="container footer-grid">
          <div>
            <a class="brand" href="index.html">
              <span class="brand-mark" aria-hidden="true">${ICON("chip")}</span>
              <span class="brand-text">${esc(S.name.split(" ")[0])}<span>${esc(S.name.split(" ").slice(1).join(" "))}</span></span>
            </a>
            <p class="muted">${esc(S.company.motto)}</p>
          </div>
          <div><h4>Explore</h4>${explore}</div>
          <div><h4>Follow</h4>${social}</div>
          <div>
            <h4>Stay in the loop</h4>
            <form class="news" id="news-form" novalidate>
              <input type="email" name="news" placeholder="you@email.com" aria-label="Email for updates" required>
              <button class="btn btn-small" type="submit">Subscribe</button>
            </form>
            <p class="form-note" role="status" aria-live="polite"></p>
          </div>
        </div>
        <div class="container copy">
          <span>&copy; ${year} ${esc(S.name)}. All rights reserved.</span>
          <a href="#top" class="to-top">Back to top ${ICON("arrow")}</a>
        </div>
      </footer>`;
  }

  /* ---------- Card renderers (used by data-list="...") ---------- */
  const cardRenderers = {
    clubs: (c) => `
      <article class="card course reveal">
        <div class="card-top"><span class="pill">${esc(c.level)}</span><span class="card-icon">${ICON(c.icon)}</span></div>
        <h3>${esc(c.title)}</h3>
        <p>${esc(c.desc)}</p>
        <p class="projects"><strong>Sample projects:</strong> ${c.projects.map(esc).join(" · ")}</p>
        <div class="card-links">
          <a href="contact.html?interest=${encodeURIComponent(c.title)}">Enquire ${ICON("arrow")}</a>
          ${isPlaceholder(c.flyer) ? "" : `<a class="ghost-link" href="${esc(c.flyer)}" download>${ICON("download")} Flyer</a>`}
        </div>
      </article>`,

    products: (p) => `
      <article class="card product reveal">
        <div class="product-media">${ICON(p.icon)}</div>
        <div class="product-body">
          <span class="pill pill-violet">${esc(p.tag)}</span>
          <h3>${esc(p.title)}</h3>
          <p>${esc(p.desc)}</p>
          <div class="product-foot">
            <a href="contact.html?interest=${encodeURIComponent("Kits & Products")}">Enquire ${ICON("arrow")}</a>
            <button class="cart-btn" type="button" aria-label="Add ${esc(p.title)} to enquiry" data-toast="Added to your enquiry list">${ICON("cart")}</button>
          </div>
        </div>
      </article>`,

    services: (s) => `
      <article class="service reveal">
        <span class="svc-icon">${ICON(s.icon)}</span>
        <h3>${esc(s.title)}</h3>
        <p>${esc(s.desc)}</p>
        <a class="svc-link" href="contact.html?interest=${encodeURIComponent("Services")}">Ask about this ${ICON("arrow")}</a>
      </article>`,

    gallery: (g, i) => `
      <figure class="g-tile g${(i % 5) + 1} reveal">
        <div class="ph">${g.image ? `<img src="${esc(g.image)}" alt="${esc(g.title)}" loading="lazy">` : ICON(g.icon)}</div>
        <figcaption>${esc(g.caption || g.title)}</figcaption>
      </figure>`,

    founders: (f) => personCard(f),
    team: (t) => personCard(t),

    stats: (s) => `
      <div><strong data-count="${Number(s.value)}">${Number(s.value)}</strong><span>${esc(s.label)}</span></div>`,

    homeStats: (s) => `
      <li><strong>${Number(s.value)}</strong><span>${esc(s.label)}</span></li>`,

    whatWeDo: (item) => `<li>${esc(item)}</li>`
  };

  function personCard(p) {
    const initials = p.name.replace(/\[|\]/g, "").split(" ").map((w) => w[0] || "").join("").slice(0, 2).toUpperCase();
    const photo = p.photo ? `<img src="${esc(p.photo)}" alt="${esc(p.name)}" loading="lazy">` : `<span>${esc(initials)}</span>`;
    return `
      <article class="card person reveal">
        <div class="avatar">${photo}</div>
        <div>
          <h3>${esc(p.name)}</h3>
          <p class="role">${esc(p.role)}</p>
          <p class="muted">${esc(p.bio)}</p>
          <div class="tag-row">${(p.skills || []).map((s) => `<span>${esc(s)}</span>`).join("")}</div>
        </div>
      </article>`;
  }

  function renderLists() {
    $$("[data-list]").forEach((el) => {
      const key = el.dataset.list;
      // Renderer: data-template if given, otherwise the last part of the key ("company.founders" -> "founders")
      const fn = cardRenderers[el.dataset.template || key.split(".").pop()];
      let items = get(key) || [];
      if (!fn) return;
      if (el.dataset.limit) items = items.slice(0, Number(el.dataset.limit));
      el.innerHTML = items.map((it, i) => fn(it, i)).join("");
    });
  }

  /* ---------- Simple text/link binding ----------
     <h1 data-bind="home.headline"> fills the text
     <a data-bind-href="home.primaryCta.href" data-bind="home.primaryCta.label"> fills text and link */
  function renderBindings() {
    $$("[data-bind]").forEach((el) => {
      const v = get(el.dataset.bind);
      if (v != null) el.textContent = v;
    });
    $$("[data-bind-href]").forEach((el) => {
      const v = get(el.dataset.bindHref);
      if (v != null) el.setAttribute("href", v);
    });
    $$("[data-bind-html]").forEach((el) => {
      const v = get(el.dataset.bindHtml);
      if (v != null) el.innerHTML = v;
    });
    $$("[data-bind-list]").forEach((el) => {
      const v = get(el.dataset.bindList) || [];
      if (el.dataset.bindListTag === "ol" || el.dataset.bindListTag === "ul") {
        el.innerHTML = v.map((x) => `<li>${esc(x)}</li>`).join("");
      }
    });
    const marquee = $(".marquee-track");
    if (marquee && S.home.marquee) {
      const row = S.home.marquee.map((t) => `<span>${esc(t)}</span>`).join("");
      marquee.innerHTML = row + row;
    }
    $$("[data-social]").forEach((el) => {
      el.innerHTML = S.social.map((s) => `<a href="${esc(s.url)}" ${isPlaceholder(s.url) ? 'data-toast="Add your ' + esc(s.name) + ' link"' : ""}>${esc(s.name)}</a>`).join("");
    });
    $$("[data-brand]").forEach((el) => (el.textContent = S.name));
    $$("[data-tagline]").forEach((el) => (el.textContent = S.tagline));
    $$("[data-email]").forEach((el) => { el.textContent = S.email; el.setAttribute("href", "mailto:" + S.email); });
    $$("[data-phone]").forEach((el) => { el.textContent = S.phone; el.setAttribute("href", "tel:" + S.phone.replace(/\s/g, "")); });
    $$("[data-address]").forEach((el) => (el.textContent = S.address));
    $$("[data-motto]").forEach((el) => (el.textContent = S.company.motto));
    $$("[data-aim]").forEach((el) => (el.textContent = S.company.aim));
    $$("[data-vision]").forEach((el) => (el.textContent = S.company.vision));
    $$("[data-intro]").forEach((el) => (el.textContent = S.company.intro));
    $$("[data-contact-intro]").forEach((el) => (el.textContent = S.contact.intro));
    if (S.offers) {
      $$("[data-offer-eyebrow]").forEach((el) => (el.textContent = S.offers.eyebrow));
      $$("[data-offer-title]").forEach((el) => (el.textContent = S.offers.title));
      $$("[data-offer-text]").forEach((el) => (el.textContent = S.offers.text));
      $$("[data-offer-flyer]").forEach((el) => el.setAttribute("href", S.offers.flyer));
    }
    if (document.title && $("meta[name=description]")) $("meta[name=description]").setAttribute("content", S.description);
    document.title = document.title.replace("{brand}", S.name);
  }

  /* Contact form: fill dropdowns and preselect the interest from the URL */
  function renderContactForm() {
    const form = $("#contact-form");
    if (!form) return;
    const state = $('select[name="state"]', form);
    const interest = $('select[name="interest"]', form);
    if (state) state.innerHTML = `<option value="">Select state</option>` + S.contact.states.map((s) => `<option>${esc(s)}</option>`).join("");
    if (interest) interest.innerHTML = S.contact.interests.map((s) => `<option>${esc(s)}</option>`).join("");
    const wanted = new URLSearchParams(location.search).get("interest");
    if (wanted && interest) {
      const match = Array.from(interest.options).find((o) => o.value.toLowerCase().includes(wanted.toLowerCase()) || wanted.toLowerCase().includes(o.value.toLowerCase()));
      if (match) interest.value = match.value;
    }
  }

  /* ---------- Behaviour ---------- */
  function setupMenu() {
    const toggle = $(".menu-toggle");
    const nav = $("#main-nav");
    if (!toggle || !nav) return;
    const setMenu = (open) => {
      nav.classList.toggle("open", open);
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
      $(".i-open", toggle).hidden = open;
      $(".i-close", toggle).hidden = !open;
    };
    toggle.addEventListener("click", () => setMenu(!nav.classList.contains("open")));
    $$("a", nav).forEach((a) => a.addEventListener("click", () => setMenu(false)));
    document.addEventListener("keydown", (e) => e.key === "Escape" && setMenu(false));
  }

  function setupHeaderShadow() {
    const header = $(".site-header");
    if (!header) return;
    const update = () => header.classList.toggle("scrolled", window.scrollY > 10);
    window.addEventListener("scroll", update, { passive: true });
    update();
  }

  function setupReveal() {
    const els = $$(".reveal");
    if (!("IntersectionObserver" in window) || reduce) {
      els.forEach((el) => el.classList.add("in"));
      return;
    }
    const io = new IntersectionObserver((entries) => entries.forEach((en) => {
      if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
    }), { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    els.forEach((el) => io.observe(el));
  }

  function setupCounters() {
    const els = $$("[data-count]");
    if (!els.length) return;
    if (!("IntersectionObserver" in window) || reduce) return;
    const io = new IntersectionObserver((entries) => entries.forEach((en) => {
      if (!en.isIntersecting) return;
      const el = en.target;
      const end = Number(el.dataset.count);
      const start = performance.now();
      const step = (t) => {
        const p = Math.min((t - start) / 1100, 1);
        el.textContent = Math.round(end * (1 - Math.pow(1 - p, 3)));
        if (p < 1) requestAnimationFrame(step);
      };
      el.textContent = "0";
      requestAnimationFrame(step);
      io.unobserve(el);
    }), { threshold: 0.6 });
    els.forEach((el) => io.observe(el));
  }

  function setupSpotlight() {
    if (reduce) return;
    $$(".card").forEach((card) => card.addEventListener("pointermove", (e) => {
      const r = card.getBoundingClientRect();
      card.style.setProperty("--mx", `${e.clientX - r.left}px`);
      card.style.setProperty("--my", `${e.clientY - r.top}px`);
    }));
  }

  let toastEl, toastTimer;
  function toast(msg) {
    if (!toastEl) {
      toastEl = document.createElement("div");
      toastEl.className = "toast";
      toastEl.setAttribute("role", "status");
      toastEl.setAttribute("aria-live", "polite");
      document.body.appendChild(toastEl);
    }
    toastEl.textContent = msg;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("show"), 2600);
  }
  function setupToasts() {
    document.addEventListener("click", (e) => {
      const el = e.target.closest("[data-toast]");
      if (!el) return;
      e.preventDefault();
      toast(el.dataset.toast);
    });
  }

  const emailOk = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);

  function setupContactForm() {
    const form = $("#contact-form");
    if (!form) return;
    const hidden = $('input[name="who"]', form);
    const segs = $$(".seg-btn", form);
    segs.forEach((btn) => btn.addEventListener("click", () => {
      segs.forEach((b) => { b.classList.toggle("is-on", b === btn); b.setAttribute("aria-selected", String(b === btn)); });
      if (hidden) hidden.value = btn.dataset.who;
    }));

    const note = $(".form-note", form);
    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      const name = $('[name="name"]', form);
      const email = $('[name="email"]', form);
      const state = $('[name="state"]', form);
      [name, email, state].forEach((f) => f && f.classList.remove("invalid"));
      let ok = true;
      if (!name.value.trim()) { name.classList.add("invalid"); ok = false; }
      if (!emailOk(email.value.trim())) { email.classList.add("invalid"); ok = false; }
      if (state && !state.value) { state.classList.add("invalid"); ok = false; }
      if (!ok) { note.textContent = "Please fill in your name, a valid email and your state."; return; }

      const endpoint = form.dataset.endpoint;
      note.textContent = "Sending...";
      try {
        if (endpoint) {
          const res = await fetch(endpoint, { method: "POST", body: new FormData(form), headers: { Accept: "application/json" } });
          if (!res.ok) throw new Error("Request failed");
        }
        // With no endpoint set, the form only shows a confirmation (see README).
        note.textContent = "Thanks! We will reply to your enquiry soon.";
        toast("Enquiry sent");
        form.reset();
        if (hidden) hidden.value = "Student";
        segs.forEach((b, i) => { b.classList.toggle("is-on", i === 0); b.setAttribute("aria-selected", String(i === 0)); });
      } catch (err) {
        note.textContent = "Something went wrong. Please email us at " + S.email + ".";
      }
    });
  }

  function setupNewsletter() {
    const news = $("#news-form");
    if (!news) return;
    news.addEventListener("submit", (e) => {
      e.preventDefault();
      const input = $("input", news);
      const note = news.nextElementSibling;
      if (!emailOk(input.value.trim())) { note.textContent = "Enter a valid email address."; return; }
      note.textContent = "Subscribed. Welcome aboard!";
      input.value = "";
    });
  }

  /* ---------- Boot ---------- */
  function boot() {
    renderHeader();
    renderFooter();
    renderBindings();
    renderLists();
    renderContactForm();
    setupMenu();
    setupHeaderShadow();
    setupReveal();
    setupCounters();
    setupSpotlight();
    setupToasts();
    setupContactForm();
    setupNewsletter();
    const y = $("#year");
    if (y) y.textContent = new Date().getFullYear();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
