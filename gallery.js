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
