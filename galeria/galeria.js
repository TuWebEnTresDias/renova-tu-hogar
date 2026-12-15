const links = Array.from(document.querySelectorAll(".gallery-photo"));
const viewer = document.querySelector(".gallery-dialog");
if (links.length && typeof viewer?.showModal === "function") {
  const photo = viewer.querySelector(".gallery-expanded");
  const counter = viewer.querySelector(".gallery-counter");
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
  let current = 0;
  let previous = null;
  let request = 0;
  function render(index, immediate = false) {
    current = (index + links.length) % links.length;
    const link = links[current];
    const alt = link.querySelector("img").alt;
    const ticket = ++request;
    counter.textContent = `${current + 1} / ${links.length}`;
    const apply = () => {
      if (ticket !== request) return;
      photo.src = link.href;
      photo.alt = alt;
      photo.classList.remove("gallery-frame-enter");
      if (!reduced.matches) requestAnimationFrame(() => requestAnimationFrame(() => {
        if (ticket === request) photo.classList.add("gallery-frame-enter");
      }));
    };
    if (immediate) { apply(); return; }
    const next = new Image();
    next.src = link.href;
    next.decode().then(apply, apply);
  }
  links.forEach((link, i) => link.addEventListener("click", event => {
    if (event.button || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    previous = link;
    render(i, true);
    viewer.showModal();
  }));
  viewer.querySelector(".gallery-close").addEventListener("click", () => viewer.close());
  viewer.querySelectorAll("[data-step]").forEach(button => button.addEventListener("click", () => render(current + Number(button.dataset.step))));
  viewer.addEventListener("keydown", event => {
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
    event.preventDefault();
    render(current + (event.key === "ArrowLeft" ? -1 : 1));
  });
  viewer.addEventListener("close", () => {
    request++;
    previous?.focus({preventScroll:true});
  });
}
