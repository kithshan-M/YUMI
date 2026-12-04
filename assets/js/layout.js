/*
 * Builds the header, footer and floating WhatsApp button on every page,
 * and handles the mobile menu and dark / parchment theme toggle.
 */
(function () {
  const { site, esc, whatsappLink, emailLink, instagramLink } = window.YUMI;
  const current = document.body.dataset.page;

  const nav = [
    { id: "home", href: "index.html", label: "Home" },
    { id: "collections", href: "collections.html", label: "Collections" },
    { id: "retail", href: "retail.html", label: "Retail Spaces" },
    { id: "about", href: "about.html", label: "The Maker" },
    { id: "contact", href: "contact.html", label: "Custom & Contact" },
  ];

  // Text wordmark shows first; the SVG logo is swapped in inline so it can follow the theme colours.
  const logo = `<span class="logo__word" data-svg="${esc(site.logo || "")}">${esc(site.brand)}</span>`;

  function inlineSvg(el) {
    const url = el.dataset.svg;
    if (!url) return;
    fetch(url)
      .then((r) => (r.ok ? r.text() : Promise.reject()))
      .then((svg) => {
        if (!svg.includes("<svg")) return;
        el.innerHTML = svg;
        el.classList.add("is-svg");
      })
      .catch(() => {}); // e.g. opened from file:// — keep the text wordmark
  }

  const header = document.createElement("header");
  header.className = "site-header";
  header.innerHTML = `
    <div class="container site-header__inner">
      <a href="index.html" class="logo" aria-label="${esc(site.brand)} home">${logo}</a>
      <nav class="site-nav" aria-label="Main">
        <ul class="site-nav__list" id="site-nav-list">
          ${nav
            .map((n) => `<li><a href="${n.href}"${n.id === current ? ' aria-current="page"' : ""}>${n.label}</a></li>`)
            .join("")}
        </ul>
      </nav>
      <div class="site-header__tools">
        <button class="icon-btn" type="button" data-theme-toggle aria-label="Switch colour theme">
          <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path fill="currentColor" d="M12 3a9 9 0 1 0 9 9 7 7 0 0 1-9-9z"/></svg>
        </button>
        <button class="icon-btn nav-toggle" type="button" aria-expanded="false" aria-controls="site-nav-list" aria-label="Open menu">
          <span></span><span></span>
        </button>
      </div>
    </div>`;
  document.body.prepend(header);

  const footer = document.createElement("footer");
  footer.className = "site-footer";
  footer.innerHTML = `
    <div class="container site-footer__inner">
      <div>
        <p class="site-footer__brand" data-svg="${esc(site.logoFull || "")}">${esc(site.brand)}
          <span class="site-footer__tagline">${esc(site.tagline)}</span></p>
        <p class="muted">Handmade in ${esc(site.location)}</p>
      </div>
      <ul class="site-footer__links">
        <li class="eyebrow">Explore</li>
        ${nav.map((n) => `<li><a href="${n.href}">${n.label}</a></li>`).join("")}
      </ul>
      <ul class="site-footer__links">
        <li class="eyebrow">Connect</li>
        <li><a href="${whatsappLink("Hi YUMI!")}" target="_blank" rel="noopener">WhatsApp</a></li>
        <li><a href="${instagramLink()}" target="_blank" rel="noopener">Instagram</a></li>
        <li><a href="${emailLink("Hello YUMI")}">Email</a></li>
      </ul>
    </div>
    <div class="container site-footer__base">
      <p>&copy; ${new Date().getFullYear()} ${esc(site.brand)} · ${esc(site.founder)}</p>
    </div>`;
  document.body.append(footer);
  document.querySelectorAll("[data-svg]").forEach(inlineSvg);

  const fab = document.createElement("a");
  fab.className = "wa-fab";
  fab.href = whatsappLink("Hi YUMI! I have a question.");
  fab.target = "_blank";
  fab.rel = "noopener";
  fab.setAttribute("aria-label", "Chat on WhatsApp");
  fab.innerHTML = `<svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true"><path fill="currentColor" d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.2-.4.3-.4.7-1.2.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.4.8 3.2.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.5-.3z"/></svg>`;
  document.body.append(fab);

  // Mobile menu
  const toggle = header.querySelector(".nav-toggle");
  const list = header.querySelector(".site-nav__list");
  toggle.addEventListener("click", () => {
    const open = list.classList.toggle("is-open");
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    document.body.classList.toggle("nav-open", open);
  });

  // Theme toggle (dark is default; parchment is the light option)
  header.querySelector("[data-theme-toggle]").addEventListener("click", () => {
    const next = document.documentElement.dataset.theme === "light" ? "dark" : "light";
    document.documentElement.dataset.theme = next;
    try { localStorage.setItem("yumi-theme", next); } catch (e) {}
  });

  // Solid header after scrolling past the hero
  const onScroll = () => header.classList.toggle("is-scrolled", window.scrollY > 40);
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  window.YUMI.observeReveals();
})();
