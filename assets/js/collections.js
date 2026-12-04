/* Collections page: category filters, product grid and detail modal */
(function () {
  const { site, products, productCard, productDetail, getProduct, params, esc } = window.YUMI;

  const filters = document.getElementById("filters");
  const grid = document.getElementById("product-grid");
  const count = document.getElementById("product-count");
  const dialog = document.getElementById("product-dialog");
  const dialogBody = document.getElementById("product-dialog-body");

  const cats = [{ id: "all", label: "All Pieces" }, ...(site.categories || [])];
  let active = cats.some((c) => c.id === params.get("category")) ? params.get("category") : "all";

  filters.innerHTML = cats
    .map((c) => `<button type="button" class="chip" data-filter="${esc(c.id)}" aria-pressed="${c.id === active}">${esc(c.label)}</button>`)
    .join("");

  function render() {
    const list = active === "all" ? products : products.filter((p) => p.category === active);
    grid.innerHTML = list.length
      ? list.map(productCard).join("")
      : `<p class="empty">New pieces for this collection are being made. Check back soon.</p>`;
    count.textContent = `${list.length} piece${list.length === 1 ? "" : "s"}`;
    filters.querySelectorAll(".chip").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.filter === active)));
  }

  filters.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-filter]");
    if (!btn) return;
    active = btn.dataset.filter;
    const url = new URL(location.href);
    active === "all" ? url.searchParams.delete("category") : url.searchParams.set("category", active);
    url.searchParams.delete("item");
    history.replaceState(null, "", url);
    render();
  });

  function openProduct(id) {
    const p = getProduct(id);
    if (!p) return;
    dialogBody.innerHTML = productDetail(p);
    dialog.showModal();
    const url = new URL(location.href);
    url.searchParams.set("item", id);
    history.replaceState(null, "", url);
  }

  grid.addEventListener("click", (e) => {
    const link = e.target.closest("[data-product]");
    if (!link || e.metaKey || e.ctrlKey || e.shiftKey || !dialog.showModal) return;
    e.preventDefault();
    openProduct(link.dataset.product);
  });

  dialog.addEventListener("close", () => {
    const url = new URL(location.href);
    url.searchParams.delete("item");
    history.replaceState(null, "", url);
  });
  dialog.addEventListener("click", (e) => {
    if (e.target === dialog || e.target.closest("[data-close]")) dialog.close();
  });

  render();
  if (params.get("item")) openProduct(params.get("item"));
})();
