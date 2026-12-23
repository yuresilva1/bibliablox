(function () {
  const DELAY_MS = 30000;
  const CLABE = "734180015558394779";
  const STORAGE_KEY = "contrib-popup-visto";

  // Se já apareceu antes neste navegador, não faz nada
  try {
    if (localStorage.getItem(STORAGE_KEY)) return;
  } catch (_) {}

  const box = document.createElement("div");
  box.id = "contrib";
  box.className = "contrib";
  box.hidden = true;
  box.setAttribute("role", "dialog");
  box.setAttribute("aria-modal", "true");
  box.setAttribute("aria-labelledby", "contrib-title");
  box.innerHTML = `
    <div class="contrib-box">
      <button id="contrib-x" class="contrib-x" aria-label="Cerrar">✕</button>
      <div class="contrib-emoji" aria-hidden="true">💛</div>
      <h2 id="contrib-title">¿Ya contribuiste al proyecto?</h2>
      <p class="contrib-text">Bíblia Blox es gratis para los niños. Tu apoyo hace que siga creciendo.</p>
      <div id="contrib-pay" class="contrib-pay">
        <p class="contrib-pay-title">Contribuye por SPEI:</p>
        <div class="clabe-row">
          <code id="contrib-clabe">734180015558394779</code>
          <button id="contrib-copy" class="contrib-btn contrib-copy">📋 Copiar</button>
        </div>
        <ul class="contrib-data">
          <li><strong>Banco:</strong> STP (Sistema de Transferencias y Pagos)</li>
          <li><strong>Beneficiario:</strong>FINCO PAY</li>
          <li><strong>Persona:</strong>XPag Global</li>
        </ul>
      </div>
      <div id="contrib-choice" class="contrib-actions">
        <button id="contrib-yes" class="contrib-btn contrib-yes">✅ Sí, ya contribuí</button>
      </div>
    </div>`;
  document.body.appendChild(box);

  const copyBtn = document.getElementById("contrib-copy");

  function show() {
    box.hidden = false;
    try {
      localStorage.setItem(STORAGE_KEY, "1");
    } catch (_) {}
  }

  function close() {
    box.hidden = true;
  }

  document.getElementById("contrib-yes").addEventListener("click", close);
  document.getElementById("contrib-x").addEventListener("click", close);
  box.addEventListener("click", (e) => {
    if (e.target === box) close();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !box.hidden) close();
  });

  copyBtn.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(CLABE);
    } catch (_) {
      const range = document.createRange();
      range.selectNodeContents(document.getElementById("contrib-clabe"));
      const sel = window.getSelection();
      sel.removeAllRanges();
      sel.addRange(range);
    }
    copyBtn.textContent = "✅ Copiado";
    setTimeout(() => (copyBtn.textContent = "📋 Copiar"), 2000);
  });

  setTimeout(show, DELAY_MS);
})();