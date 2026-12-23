(function () {
  const MIN = 101;
  const MAX = 420;

  const pill = document.createElement("div");
  pill.id = "online";
  pill.className = "online-pill";
  pill.setAttribute("aria-live", "polite");
  pill.innerHTML = `<span class="online-dot" aria-hidden="true"></span><span id="online-count"></span>`;
  document.body.appendChild(pill);

  const countEl = document.getElementById("online-count");
  let count = 120 + Math.floor(Math.random() * 60);

  function render() {
    countEl.textContent = `${count} en línea`;
  }

  function tick() {
    const delta = Math.floor(Math.random() * 9) - 4;
    count = Math.min(MAX, Math.max(MIN, count + delta));
    render();
    setTimeout(tick, 3000 + Math.random() * 5000);
  }

  render();
  setTimeout(tick, 3000 + Math.random() * 5000);
})();
