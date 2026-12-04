/*
 * Shared helpers used by every page: data access, image placeholders,
 * WhatsApp / email links, product cards and the product detail view.
 */
(function () {
  const DATA = window.YUMI_DATA || {};
  const site = DATA.site || {};
  const products = DATA.products || [];
  const retail = DATA.retail || [];

  const esc = (value) =>
    String(value ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

  /* Branded placeholder shown when an image file is missing. */
  function placeholder(label) {
    const text = esc(label || "YUMI").slice(0, 40);
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 500" preserveAspectRatio="xMidYMid slice">
      <defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#2a1820"/><stop offset=".55" stop-color="#5C162E"/><stop offset="1" stop-color="#141214"/>
      </linearGradient></defs>
      <rect width="400" height="500" fill="url(#g)"/>
      <rect x="20" y="20" width="360" height="460" fill="none" stroke="#C5A059" stroke-opacity=".35"/>
      <text x="200" y="245" text-anchor="middle" font-family="Georgia,serif" font-size="34" letter-spacing="8" fill="#C5A059">YUMI</text>
      <text x="200" y="280" text-anchor="middle" font-family="Georgia,serif" font-style="italic" font-size="15" fill="#F4EFEA" fill-opacity=".7">${text}</text>
    </svg>`;
    return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
  }

  /* <img> markup with lazy loading and a placeholder fallback. */
  function img(src, alt, attrs = "") {
    return `<img src="${esc(src)}" alt="${esc(alt)}" loading="lazy" decoding="async" ${attrs}
      onerror="this.onerror=null;this.src=YUMI.placeholder(this.alt)">`;
  }

  const formatPrice = (p) =>
    typeof p.price === "number" ? `${site.currency || "LKR"} ${p.price.toLocaleString("en-US")}` : "Made to Order";

  const categoryLabel = (id) => (site.categories || []).find((c) => c.id === id)?.label || id;

  const whatsappLink = (message) =>
    `https://wa.me/${(site.contact?.whatsapp || "").replace(/\D/g, "")}?text=${encodeURIComponent(message)}`;

  const emailLink = (subject, body = "") =>
    `mailto:${site.contact?.email || ""}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

  const instagramLink = () => `https://instagram.com/${site.contact?.instagram || ""}`;

  function productMessage(p) {
    return p.price === null
      ? `Hi YUMI! I'd love to place a made-to-order request for "${p.name}". Could you share details on measurements and timeline?`
      : `Hi YUMI! I'm interested in "${p.name}" (${formatPrice(p)}). Is it available?`;
  }

  /* Product card used in grids. */
  function productCard(p) {
    const [first, second] = p.images || [];
    return `
      <article class="product-card">
        <a href="product.html?id=${encodeURIComponent(p.id)}" class="product-card__link" data-product="${esc(p.id)}">
          <div class="product-card__media${second ? " has-hover" : ""}">
            ${img(first, p.name, 'class="product-card__img"')}
            ${second ? img(second, p.name + " (alternate view)", 'class="product-card__img product-card__img--alt"') : ""}
          </div>
          <div class="product-card__body">
            <p class="eyebrow">${esc(categoryLabel(p.category))}</p>
            <h3 class="product-card__title">${esc(p.name)}</h3>
            <p class="product-card__price${p.price === null ? " is-mto" : ""}">${esc(formatPrice(p))}</p>
          </div>
        </a>
      </article>`;
  }

  /* Full product detail markup, used in the modal and on product.html. */
  function productDetail(p) {
    const images = p.images?.length ? p.images : [""];
    const msg = productMessage(p);
    return `
      <div class="detail">
        <div class="detail__gallery">
          <div class="detail__main">${img(images[0], p.name, 'data-main-image loading="eager"')}</div>
          ${
            images.length > 1
              ? `<div class="detail__thumbs">${images
                  .map(
                    (src, i) => `<button type="button" class="detail__thumb${i === 0 ? " is-active" : ""}" data-thumb="${esc(src)}" aria-label="View image ${i + 1}">
                      ${img(src, `${p.name} view ${i + 1}`)}</button>`
                  )
                  .join("")}</div>`
              : ""
          }
        </div>
        <div class="detail__info">
          <p class="eyebrow">${esc(categoryLabel(p.category))}</p>
          <h2 class="detail__title">${esc(p.name)}</h2>
          <p class="detail__price${p.price === null ? " is-mto" : ""}">${esc(formatPrice(p))}</p>
          ${p.story ? `<p class="detail__story">${esc(p.story)}</p>` : ""}
          <dl class="detail__specs">
            ${p.materials?.length ? `<dt>Materials</dt><dd><ul>${p.materials.map((m) => `<li>${esc(m)}</li>`).join("")}</ul></dd>` : ""}
            ${p.size ? `<dt>${p.category === "apparel" ? "Sizing" : "Dimensions"}</dt><dd>${esc(p.size)}</dd>` : ""}
          </dl>
          <div class="detail__actions">
            <a class="btn btn--primary" href="${whatsappLink(msg)}" target="_blank" rel="noopener">Order via WhatsApp</a>
            <a class="btn btn--ghost" href="contact.html?type=custom&item=${encodeURIComponent(p.name)}">Inquire Now</a>
          </div>
          <p class="detail__note">Every piece is made by hand, so small variations are part of its character.</p>
        </div>
      </div>`;
  }

  /* Thumbnail clicks swap the main image (works for any detail view on the page). */
  document.addEventListener("click", (e) => {
    const thumb = e.target.closest("[data-thumb]");
    if (!thumb) return;
    const detail = thumb.closest(".detail");
    const main = detail.querySelector("[data-main-image]");
    main.onerror = () => { main.onerror = null; main.src = placeholder(main.alt); };
    main.src = thumb.dataset.thumb;
    detail.querySelectorAll(".detail__thumb").forEach((t) => t.classList.toggle("is-active", t === thumb));
  });

  /* Fade-in on scroll for elements with .reveal */
  function observeReveals(root = document) {
    const items = root.querySelectorAll(".reveal:not(.is-visible)");
    if (!("IntersectionObserver" in window)) return items.forEach((el) => el.classList.add("is-visible"));
    const io = new IntersectionObserver(
      (entries) => entries.forEach((en) => en.isIntersecting && (en.target.classList.add("is-visible"), io.unobserve(en.target))),
      { rootMargin: "0px 0px -10% 0px" }
    );
    items.forEach((el) => io.observe(el));
  }

  window.YUMI = {
    site, products, retail, esc, placeholder, img, formatPrice, categoryLabel,
    whatsappLink, emailLink, instagramLink, productMessage, productCard, productDetail, observeReveals,
    getProduct: (id) => products.find((p) => p.id === id),
    params: new URLSearchParams(location.search),
  };
})();
