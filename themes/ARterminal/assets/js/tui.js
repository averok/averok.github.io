(() => {
  const pos = document.querySelector(".statusline .pos");
  const update = () => {
    const max = document.documentElement.scrollHeight - innerHeight;
    const p = max > 0 ? Math.round((scrollY / max) * 100) : 0;
    pos.textContent = max <= 0 ? "All" : p <= 0 ? "Top" : p >= 100 ? "Bot" : `${p}%`;
  };
  addEventListener("scroll", update, { passive: true });
  addEventListener("resize", update);
  update();

  const tabs = document.querySelectorAll(".site-header nav a");
  addEventListener("keydown", (e) => {
    if (e.ctrlKey || e.metaKey || e.altKey || e.target.matches("input, textarea")) return;
    if (/^[1-9]$/.test(e.key) && tabs[e.key - 1]) location.href = tabs[e.key - 1].href;
  });

  if (document.querySelector(".picker")) return;

  // j/k recorren entradas y álbumes; si no hay, desplazan la página.
  const items = [...document.querySelectorAll("main article.box:has(.box-title a), main a.card")];
  let index = -1;
  addEventListener("keydown", (e) => {
    if (e.ctrlKey || e.metaKey || e.altKey || document.querySelector("dialog[open]")) return;
    if (e.key !== "j" && e.key !== "k") return;
    const step = e.key === "j" ? 1 : -1;
    if (!items.length) return scrollBy({ top: step * 80 });
    index = Math.min(items.length - 1, Math.max(0, index + step));
    const item = items[index];
    const link = item.matches("a") ? item : item.querySelector(".box-title a");
    items.forEach((i) => i.classList.toggle("selected", i === item));
    link.focus({ preventScroll: true }); // Enter abre el enlace enfocado
    item.scrollIntoView({ block: "center" });
  });
})();
