/*
 * Contact page: the inquiry form has no server. On submit it builds a message
 * and opens WhatsApp or the visitor's email app with everything filled in.
 */
(function () {
  const { whatsappLink, emailLink, instagramLink, params, site, esc } = window.YUMI;

  document.querySelectorAll("[data-link]").forEach((a) => {
    const type = a.dataset.link;
    if (type === "whatsapp") a.href = whatsappLink("Hi YUMI!");
    if (type === "instagram") a.href = instagramLink();
    if (type === "email") a.href = emailLink("Hello YUMI");
    if (type === "retail") a.href = whatsappLink("Hi YUMI! I'd like to discuss a retail / display design collaboration.");
  });
  document.querySelectorAll("[data-show]").forEach((el) => {
    const key = el.dataset.show;
    el.textContent = key === "instagram" ? "@" + site.contact.instagram : site.contact[key];
  });

  const form = document.getElementById("inquiry-form");
  const type = form.elements.type;
  const item = form.elements.item;
  const itemRow = document.getElementById("item-row");

  if (["custom", "retail", "general"].includes(params.get("type"))) type.value = params.get("type");
  if (params.get("item")) item.value = params.get("item");

  const syncItem = () => {
    itemRow.querySelector("label").textContent =
      type.value === "retail" ? "Project / space (brand, location, size)" : "Piece you're interested in (optional)";
  };
  type.addEventListener("change", syncItem);
  syncItem();

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    if (!form.reportValidity()) return;
    const f = form.elements;
    const typeLabel = f.type.options[f.type.selectedIndex].text;
    const lines = [
      `Hi YUMI! New inquiry: ${typeLabel}`,
      ``,
      `Name: ${f.name.value.trim()}`,
      f.item.value.trim() ? `${type.value === "retail" ? "Project" : "Piece"}: ${f.item.value.trim()}` : null,
      f.timeline.value.trim() ? `Timeline / budget: ${f.timeline.value.trim()}` : null,
      ``,
      f.message.value.trim(),
    ].filter((l) => l !== null);
    const text = lines.join("\n");
    const url = f.via.value === "email" ? emailLink(`YUMI inquiry: ${typeLabel}`, text) : whatsappLink(text);
    window.open(url, "_blank", "noopener");
    document.getElementById("form-status").textContent =
      f.via.value === "email" ? "Your email app should open with the message ready." : "WhatsApp should open with your message ready to send.";
  });
})();
