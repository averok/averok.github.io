(() => {
  const picker = document.querySelector(".picker");
  const input = picker.querySelector("input");
  const count = picker.querySelector(".count");
  const empty = picker.querySelector(".empty");
  const mode = document.querySelector(".statusline .mode");
  const keys = document.querySelector(".statusline .keys");
  const previews = [...picker.querySelectorAll(".picker-preview section")];
  const plain = (s) => s.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase();
  const rows = [...picker.querySelectorAll("li[data-title]")].map((li, i) => ({
    li, link: li.querySelector("a"), preview: previews[i],
    title: plain(li.dataset.title), text: plain(li.dataset.text),
  }));
  let visible = rows;
  let current = rows[0];

  const select = (row, scroll = true) => {
    current = row;
    rows.forEach((r) => {
      r.link.classList.toggle("selected", r === row);
      r.preview.hidden = r !== row;
    });
    if (row && scroll) row.li.scrollIntoView({ block: "nearest" });
  };
  const move = (step) => {
    if (!visible.length) return;
    const i = visible.indexOf(current) + step;
    select(visible[(i + visible.length) % visible.length]);
  };
  // difusa en título y etiquetas (letras en orden); literal en el texto
  const fuzzy = (query, s) => {
    let i = 0;
    for (const c of s) if (c === query[i]) i++;
    return i === query.length;
  };

  input.addEventListener("input", () => {
    const q = plain(input.value.trim());
    visible = rows.filter((r) => fuzzy(q, r.title) || r.text.includes(q));
    rows.forEach((r) => { r.li.hidden = !visible.includes(r); });
    count.textContent = `${visible.length}/${rows.length}`;
    empty.hidden = visible.length > 0;
    select(visible[0]);
  });
  input.addEventListener("focus", () => { mode.textContent = "INSERT"; });
  input.addEventListener("blur", () => { mode.textContent = "NORMAL"; });
  rows.forEach((r) => r.link.addEventListener("mousemove", () => select(r, false)));

  addEventListener("keydown", (e) => {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    const typing = document.activeElement === input;
    if (e.key === "ArrowDown" || (!typing && e.key === "j")) move(1);
    else if (e.key === "ArrowUp" || (!typing && e.key === "k")) move(-1);
    else if (!typing && e.key === "/") input.focus();
    else if (typing && e.key === "Escape") input.blur();
    else if (e.key === "Enter" && (typing || e.target === document.body) && current) location.href = current.link.href;
    else return;
    e.preventDefault();
  });
  keys.textContent = "j/k: mover · /: buscar · enter: abrir";
})();
