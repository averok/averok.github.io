(() => {
  const dialog = document.querySelector("dialog.lightbox");
  const links = [...document.querySelectorAll("[data-lightbox]")];
  if (!dialog || !links.length) return;
  const img = dialog.querySelector("img");
  const caption = dialog.querySelector(".caption");
  let index = 0;

  const show = (i) => {
    index = (i + links.length) % links.length;
    const link = links[index];
    img.src = link.href;
    img.alt = link.dataset.caption;
    caption.textContent = `${link.dataset.caption} [${index + 1}/${links.length}]`;
  };

  links.forEach((link, i) => link.addEventListener("click", (e) => {
    if (e.ctrlKey || e.metaKey || e.shiftKey) return;
    e.preventDefault();
    show(i);
    dialog.showModal();
  }));
  dialog.querySelectorAll("[data-step]").forEach((b) =>
    b.addEventListener("click", () => show(index + Number(b.dataset.step))));
  dialog.querySelector(".close").addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", (e) => { if (e.target === dialog) dialog.close(); });
  // deslizar con el dedo sobre la foto; un segundo dedo (zoom) anula el gesto
  let start = null;
  img.addEventListener("pointerdown", (e) => {
    start = e.pointerType !== "mouse" && e.isPrimary ? { x: e.clientX, y: e.clientY } : null;
  });
  img.addEventListener("pointercancel", () => { start = null; });
  img.addEventListener("pointerup", (e) => {
    if (!start || !e.isPrimary) return;
    const dx = e.clientX - start.x;
    const dy = e.clientY - start.y;
    start = null;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) show(index + (dx < 0 ? 1 : -1));
  });
  dialog.addEventListener("keydown", (e) => {
    if (e.key === "ArrowLeft") show(index - 1);
    if (e.key === "ArrowRight") show(index + 1);
  });
})();
