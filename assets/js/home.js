/* Home page: featured pieces and retail design highlight */
(function () {
  const { products, retail, productCard, img, esc, observeReveals } = window.YUMI;

  const grid = document.getElementById("featured-grid");
  const featured = products.filter((p) => p.featured);
  grid.innerHTML = (featured.length ? featured : products.slice(0, 3)).map(productCard).join("");

  const project = retail.find((r) => r.featured) || retail[0];
  const slot = document.getElementById("retail-highlight");
  if (project && slot) {
    slot.innerHTML = `
      <div class="split reveal">
        <div class="split__media">${img(project.cover, project.title)}</div>
        <div class="split__text">
          <p class="eyebrow">Retail Design · ${esc(project.type)}</p>
          <h2 class="h2">${esc(project.title)}</h2>
          <p>${esc(project.concept)}</p>
          <div class="swatches">${(project.palette || [])
            .map((s) => `<span class="swatch" style="--swatch:${esc(s.color)}" title="${esc(s.name)}"></span>`)
            .join("")}</div>
          <a class="btn btn--ghost" href="retail.html#${encodeURIComponent(project.id)}">View the space</a>
        </div>
      </div>`;
  } else if (slot) {
    slot.closest("section").hidden = true;
  }

  observeReveals();
})();
