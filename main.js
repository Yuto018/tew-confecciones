// ====== CAMBIA AQUÍ TU NÚMERO DE WHATSAPP (código de país + número, sin + ni espacios) ======
const WHATSAPP = "51900000000";
// ============================================================================================

const wa = (text) => `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}`;
document.querySelectorAll(".js-year").forEach((el) => (el.textContent = new Date().getFullYear()));

// ---------- Quote form (home) ----------
const form = document.getElementById("quote");
if (form) {
  const err = document.getElementById("q-error");
  const fail = (text, name) => { err.textContent = text; err.hidden = false; form.elements[name].focus(); };
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const d = new FormData(form);
    const qty = parseInt(d.get("cantidad"), 10);
    const brand = (d.get("empresa") || "").trim();
    if (!qty || qty < 1) return fail("Indica cuántas prendas necesitas.", "cantidad");
    if (!brand) return fail("Escribe el nombre de tu empresa o marca.", "empresa");
    err.hidden = true;
    const detail = (d.get("detalle") || "").trim();
    const msg = `Hola TEW Confecciones, quiero cotizar un pedido.\n• Prenda: ${d.get("prenda")}\n• Cantidad: ${qty}\n• Empresa/marca: ${brand}` +
      (detail ? `\n• Detalle: ${detail}` : "");
    window.open(wa(msg), "_blank", "noopener");
  });
}

// ---------- Catalogue ----------
const list = document.getElementById("products");
if (list && typeof PRODUCTOS !== "undefined") {
  const filters = document.getElementById("filters");
  const count = document.getElementById("count");
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

  list.innerHTML = PRODUCTOS.map((p) => `
    <li class="product" data-cat="${esc(p.categoria)}">
      <div class="product-img"><img src="${esc(p.foto)}" alt="${esc(p.nombre)}" width="700" height="875" loading="lazy"></div>
      <div class="product-body">
        <p class="product-cat">${esc(CATEGORIAS[p.categoria] || p.categoria)} <span>${esc(p.ref)}</span></p>
        <h2>${esc(p.nombre)}</h2>
        <dl>
          <div><dt>Tela</dt><dd>${esc(p.tela)}</dd></div>
          <div><dt>Tallas</dt><dd>${esc(p.tallas)}</dd></div>
        </dl>
        <ul class="swatches" aria-label="Colores de ejemplo">${p.colores.map((c) => `<li style="--c:${esc(c)}" title="${esc(c)}"></li>`).join("")}</ul>
        <a class="btn btn-line" target="_blank" rel="noopener"
           href="${wa(`Hola TEW Confecciones, quiero cotizar el modelo ${p.nombre} (${p.ref}).`)}">Cotizar este modelo</a>
      </div>
    </li>`).join("");

  const cats = Object.keys(CATEGORIAS).filter((k) => k === "todos" || PRODUCTOS.some((p) => p.categoria === k));
  filters.innerHTML = cats.map((k) => `<button type="button" data-cat="${k}">${esc(CATEGORIAS[k])}</button>`).join("");

  const apply = (cat) => {
    if (!cats.includes(cat)) cat = "todos";
    let n = 0;
    list.querySelectorAll(".product").forEach((li) => {
      const show = cat === "todos" || li.dataset.cat === cat;
      li.hidden = !show; if (show) n++;
    });
    filters.querySelectorAll("button").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.cat === cat)));
    count.textContent = `${n} ${n === 1 ? "modelo" : "modelos"}`;
  };
  filters.addEventListener("click", (e) => {
    const b = e.target.closest("button"); if (!b) return;
    history.replaceState(null, "", b.dataset.cat === "todos" ? location.pathname : `#${b.dataset.cat}`);
    apply(b.dataset.cat);
  });
  addEventListener("hashchange", () => apply(location.hash.slice(1)));
  apply(location.hash.slice(1));
}
