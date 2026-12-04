/* Standalone product page: product.html?id=<product-id> */
(function () {
  const { getProduct, productDetail, params, site } = window.YUMI;
  const p = getProduct(params.get("id"));
  const root = document.getElementById("product-root");

  if (!p) {
    root.innerHTML = `<div class="empty"><h1 class="h2">Piece not found</h1>
      <p>This piece may have found its home already.</p>
      <a class="btn btn--primary" href="collections.html">Browse the collection</a></div>`;
    return;
  }
  document.title = `${p.name} | ${site.brand}`;
  root.innerHTML = productDetail(p);
})();
