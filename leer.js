const readerGrid = document.getElementById("grid");

STORIES.forEach(({ slug, title }, i) => {
  const card = document.createElement("div");
  card.className = "card story-card";
  card.innerHTML = `
    <a class="poster" href="/leer/${slug}" aria-label="Leer ${title}">
      <img src="posters/${slug}.jpg" alt="" loading="lazy">
    </a>
    <span class="name"></span>
    <div class="actions">
      <a class="btn-read" href="/leer/${slug}">📖 Leer</a>
      <a class="btn-dl" href="pdfs/${slug}.pdf" download="${slug}.pdf" aria-label="Descargar PDF ${title}">⬇ PDF</a>
    </div>`;
  card.querySelector(".name").textContent = `${String(i + 1).padStart(2, "0")}. ${title}`;
  readerGrid.appendChild(card);
});
