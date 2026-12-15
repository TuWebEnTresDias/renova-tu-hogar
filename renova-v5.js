const gallery = document.querySelector(".gallery");
const dialog = document.querySelector(".photo-dialog");

if (gallery && typeof dialog?.showModal === "function") {
  const photo = dialog.querySelector("img");
  const caption = dialog.querySelector("#foto-titulo");

  gallery.addEventListener("click", (event) => {
    if (event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;

    const link = event.target.closest("a");
    if (!link) return;

    const thumbnail = link.querySelector("img");
    photo.src = link.href;
    photo.alt = thumbnail.alt;
    caption.textContent = link.closest("figure").querySelector("figcaption").textContent;
    dialog.showModal();
    event.preventDefault();
  });
}

const quote = document.querySelector("#presupuesto");
const directContact = document.querySelector(".contact-direct");
if (quote && directContact) {
  quote.addEventListener("submit", (event) => {
    event.preventDefault();
    const fields = new FormData(quote);
    const nombre = String(fields.get("nombre") || "").trim();
    const zona = String(fields.get("zona") || "").trim();
    const trabajo = String(fields.get("trabajo") || "").trim();
    if (!nombre || !trabajo) {
      const field = quote.elements[!nombre ? "nombre" : "trabajo"];
      field.setCustomValidity("Completá este campo.");
      field.reportValidity();
      return;
    }
    const link = new URL(directContact.href);
    link.searchParams.set("text", [
      `Hola, soy ${nombre}. Quisiera pedir un presupuesto.`,
      ...(zona ? [`Barrio o localidad: ${zona}`] : []),
      `Trabajo: ${trabajo}`
    ].join("\n"));
    window.location.assign(link.href);
  });
  quote.addEventListener("input", (event) => {
    if (typeof event.target.setCustomValidity === "function") event.target.setCustomValidity("");
  });
  quote.hidden = false;
}
