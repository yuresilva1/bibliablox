(function () {
  const cfg = window.READER;
  if (!cfg) return;

  const img = document.getElementById("page");
  const count = document.getElementById("count");
  const btnPrev = document.getElementById("btnPrev");
  const btnNext = document.getElementById("btnNext");
  let page = 0;

  const pageSrc = (i) => `/leer/img/${cfg.slug}/${String(i).padStart(2, "0")}.jpg`;

  function show(i) {
    if (i < 0 || i >= cfg.pages) return;
    page = i;
    img.src = pageSrc(i);
    img.alt = `${cfg.title} - página ${i + 1}`;
    count.textContent = `${i + 1} / ${cfg.pages}`;
    btnPrev.disabled = i === 0;
    btnNext.disabled = i === cfg.pages - 1;
    if (i + 1 < cfg.pages) new Image().src = pageSrc(i + 1);
    history.replaceState(null, "", `#${i + 1}`);
    window.scrollTo(0, 0);
  }

  const prev = () => show(page - 1);
  const next = () => show(page + 1);

  btnPrev.addEventListener("click", prev);
  btnNext.addEventListener("click", next);
  document.getElementById("zonePrev").addEventListener("click", prev);
  document.getElementById("zoneNext").addEventListener("click", next);

  document.addEventListener("keydown", (e) => {
    if (e.key === "ArrowLeft") prev();
    if (e.key === "ArrowRight") next();
  });

  let startX = 0;
  let startY = 0;
  document.addEventListener("touchstart", (e) => {
    startX = e.touches[0].clientX;
    startY = e.touches[0].clientY;
  }, { passive: true });
  document.addEventListener("touchend", (e) => {
    const dx = e.changedTouches[0].clientX - startX;
    const dy = e.changedTouches[0].clientY - startY;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5) {
      dx < 0 ? next() : prev();
    }
  }, { passive: true });

  const fromHash = parseInt(location.hash.replace("#", ""), 10);
  show(Number.isInteger(fromHash) ? fromHash - 1 : 0);
})();
