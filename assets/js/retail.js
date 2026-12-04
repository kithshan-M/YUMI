/* Retail Design / Spaces page */
(function () {
  const { retail, img, esc, observeReveals, whatsappLink } = window.YUMI;

  const wa = document.querySelector("[data-retail-wa]");
  if (wa) wa.href = whatsappLink("Hi YUMI! I'd like to discuss a retail / display design collaboration.");
  const root = document.getElementById("retail-projects");

  root.innerHTML = retail
    .map(
      (r, i) => `
      <article class="project reveal" id="${esc(r.id)}">
        <header class="project__head">
          <span class="project__index">${String(i + 1).padStart(2, "0")}</span>
          <div>
            <p class="eyebrow">${esc(r.type)}${r.year ? " · " + esc(r.year) : ""}</p>
            <h2 class="h2">${esc(r.title)}</h2>
          </div>
        </header>

        <div class="project__cover">${img(r.cover, r.title + " concept")}</div>

        <div class="project__grid">
          <div class="project__note">
            <h3 class="h4">Concept Note</h3>
            <p>${esc(r.concept)}</p>
          </div>
          ${
            r.spatial?.length
              ? `<div><h3 class="h4">Layout &amp; Spatial Ideas</h3><ul class="list-dash">${r.spatial.map((s) => `<li>${esc(s)}</li>`).join("")}</ul></div>`
              : ""
          }
          ${r.lighting ? `<div><h3 class="h4">Lighting</h3><p>${esc(r.lighting)}</p></div>` : ""}
          ${
            r.palette?.length
              ? `<div><h3 class="h4">Material Palette</h3><ul class="palette">${r.palette
                  .map((s) => `<li><span class="swatch" style="--swatch:${esc(s.color)}"></span>${esc(s.name)}</li>`)
                  .join("")}</ul></div>`
              : ""
          }
        </div>

        ${
          r.moodboard?.length
            ? `<div class="moodboard" style="--rows:${Math.max(1, r.moodboard.length - 1)}">${r.moodboard.map((src, j) => img(src, `${r.title} moodboard ${j + 1}`)).join("")}</div>`
            : ""
        }
      </article>`
    )
    .join("");

  observeReveals();
  if (location.hash) document.querySelector(location.hash)?.scrollIntoView();
})();
