const grid = document.getElementById("grid");
const empty = document.getElementById("empty");
const search = document.getElementById("search");
const player = document.getElementById("player");
const video = document.getElementById("video");
const bigPlay = document.getElementById("big-play");
const toggleBtn = document.getElementById("toggle");
const prevBtn = document.getElementById("prev");
const nextBtn = document.getElementById("next");
const autonext = document.getElementById("autonext");
const pTitle = document.getElementById("p-title");
const pCount = document.getElementById("p-count");

let visible = STORIES.slice();
let current = -1;

const normalize = (s) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();

function renderGrid() {
  grid.innerHTML = "";
  visible.forEach((story) => {
    const idx = STORIES.indexOf(story);
    const btn = document.createElement("button");
    btn.className = "card";
    btn.setAttribute("aria-label", `Ver ${story.title}`);
    btn.innerHTML = `
      <div class="poster">
        <img src="posters/${story.slug}.jpg" alt="" loading="lazy">
        <span class="badge" aria-hidden="true">▶</span>
      </div>
      <span class="name"></span>`;
    btn.querySelector(".name").textContent = story.title;
    btn.addEventListener("click", () => openStory(idx));
    grid.appendChild(btn);
  });
  empty.hidden = visible.length > 0;
}

search.addEventListener("input", () => {
  const q = normalize(search.value.trim());
  visible = STORIES.filter((s) => normalize(s.title).includes(q));
  renderGrid();
});

const PLAYBACK_RATE = 0.75;

function openStory(idx) {
  current = idx;
  const story = STORIES[idx];
  pTitle.textContent = story.title;
  pCount.textContent = `${idx + 1} / ${STORIES.length}`;
  prevBtn.disabled = idx === 0;
  nextBtn.disabled = idx === STORIES.length - 1;
  video.src = `videos/${story.slug}.mp4`;
  video.load();
  video.playbackRate = PLAYBACK_RATE;
  player.hidden = false;
  document.body.style.overflow = "hidden";
  play();
}

function play() {
  const p = video.play();
  if (p && p.catch) p.catch(() => showPauseState());
}

function showPauseState() {
  bigPlay.classList.remove("hidden");
  toggleBtn.textContent = "▶";
}

function togglePlay() {
  if (video.paused) play();
  else video.pause();
}

video.addEventListener("play", () => {
  bigPlay.classList.add("hidden");
  toggleBtn.textContent = "❚❚";
});
video.addEventListener("pause", showPauseState);
video.addEventListener("ended", () => {
  if (autonext.checked && current < STORIES.length - 1) openStory(current + 1);
  else showPauseState();
});
video.addEventListener("error", () => {
  pTitle.textContent = "Ups, este video no carga. Intenta otra historia.";
});

bigPlay.addEventListener("click", play);
toggleBtn.addEventListener("click", togglePlay);
video.addEventListener("click", togglePlay);
prevBtn.addEventListener("click", () => current > 0 && openStory(current - 1));
nextBtn.addEventListener("click", () => current < STORIES.length - 1 && openStory(current + 1));

document.getElementById("close").addEventListener("click", () => {
  video.pause();
  video.removeAttribute("src");
  video.load();
  player.hidden = true;
  document.body.style.overflow = "";
  bigPlay.classList.remove("hidden");
});

renderGrid();

const tabStories = document.getElementById("tab-stories");
const tabCharacters = document.getElementById("tab-characters");
const storiesSection = document.getElementById("stories-section");
const charactersSection = document.getElementById("characters-section");
const charGrid = document.getElementById("char-grid");
const charPanel = document.getElementById("char");
const cVideo = document.getElementById("c-video");

let characters = [];

function showTab(name) {
  const isStories = name === "stories";
  tabStories.classList.toggle("is-active", isStories);
  tabCharacters.classList.toggle("is-active", !isStories);
  tabStories.setAttribute("aria-selected", String(isStories));
  tabCharacters.setAttribute("aria-selected", String(!isStories));
  storiesSection.hidden = !isStories;
  charactersSection.hidden = isStories;
}

tabStories.addEventListener("click", () => showTab("stories"));
tabCharacters.addEventListener("click", () => showTab("characters"));

function renderCharacters() {
  charGrid.innerHTML = "";
  characters.forEach((c, idx) => {
    const btn = document.createElement("button");
    btn.className = "card";
    btn.setAttribute("aria-label", `Ver personaje ${c.nombre}`);
    btn.innerHTML = `
      <div class="poster">
        <img src="posters/${c.slug}.jpg" alt="" loading="lazy">
        <span class="badge" aria-hidden="true">★</span>
      </div>
      <span class="name"></span>
      <span class="clase"></span>`;
    btn.querySelector(".name").textContent = c.nombre;
    btn.querySelector(".clase").textContent = c.clase;
    btn.addEventListener("click", () => openCharacter(idx));
    charGrid.appendChild(btn);
  });
}

function openCharacter(idx) {
  const c = characters[idx];
  document.getElementById("c-title").textContent = c.nombre;
  document.getElementById("c-class").textContent = c.clase;
  document.getElementById("c-who").textContent = c.quien;
  const deeds = document.getElementById("c-deeds");
  deeds.innerHTML = "";
  c.hizo.forEach((h) => {
    const li = document.createElement("li");
    li.textContent = h;
    deeds.appendChild(li);
  });
  const verses = document.getElementById("c-verses");
  verses.innerHTML = "";
  c.versiculos.forEach((v) => {
    const block = document.createElement("blockquote");
    block.className = "verse";
    const text = document.createElement("p");
    text.textContent = `“${v.texto}”`;
    const ref = document.createElement("cite");
    ref.textContent = v.ref;
    block.append(text, ref);
    verses.appendChild(block);
  });
  document.getElementById("c-lesson").textContent = c.leccion;
  cVideo.src = `videos/personajes/${c.slug}.mp4`;
  cVideo.load();
  cVideo.playbackRate = PLAYBACK_RATE;
  charPanel.hidden = false;
  document.body.style.overflow = "hidden";
  charPanel.scrollTop = 0;
}

document.getElementById("char-close").addEventListener("click", () => {
  cVideo.pause();
  cVideo.removeAttribute("src");
  cVideo.load();
  charPanel.hidden = true;
  document.body.style.overflow = "";
});

fetch("personajes.json")
  .then((r) => r.json())
  .then((data) => {
    characters = data;
    renderCharacters();
  })
  .catch(() => {
    charGrid.textContent = "No se pudieron cargar los personajes.";
  });
