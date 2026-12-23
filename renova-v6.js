const photoArea = document.querySelector("main");
const dialog = document.querySelector(".photo-dialog");

if (photoArea && typeof dialog?.showModal === "function") {
  const photo = dialog.querySelector("img");
  const caption = dialog.querySelector("#foto-titulo");

  let origin = null;
  photoArea.addEventListener("click", (event) => {
    if (event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;

    const link = event.target.closest("a[data-lightbox]");
    if (!link) return;

    const thumbnail = link.querySelector("img");
    if (!thumbnail) return;
    origin = link;
    photo.src = link.href;
    photo.alt = thumbnail.alt;
    caption.textContent = link.dataset.caption || link.closest("figure")?.querySelector("figcaption")?.textContent || thumbnail.alt;
    dialog.showModal();
    event.preventDefault();
  });
  dialog.addEventListener("close", () => {
    if (origin?.isConnected) origin.focus({ preventScroll: true });
  });
}

const quote = document.querySelector("#presupuesto");
const directContact = document.querySelector(".contact-direct");
if (quote && directContact) {
  quote.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!quote.reportValidity()) return;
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
    window.SiteConversions?.formSubmitted(quote, 'whatsapp_handoff');
    window.location.assign(link.href);
  });
  quote.addEventListener("input", (event) => {
    if (typeof event.target.setCustomValidity === "function") event.target.setCustomValidity("");
  });
  quote.hidden = false;
}

/* Realce de entrada: las secciones permanecen visibles si JS o animación no están disponibles. */
if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add("scroll-arrived");
      observer.unobserve(entry.target);
    }
  }, { threshold: 0.12 });
  for (const el of document.querySelectorAll(".section-intro, .feature, .service-detail, .work-project, .more-inspiration, .contact-inner")) {
    if (el.getBoundingClientRect().top > window.innerHeight) observer.observe(el);
  }
}
