/* ============================================================
   MOVIE EXPLORER — script.js
   Vanilla JavaScript. No frameworks, no build step.

   01 Data
   02 Storage helper
   03 State & DOM references
   04 Small utilities
   05 Loading screen
   06 Theme
   07 Favourites
   08 Featured hero
   09 Filtering & grid rendering
   10 Modal
   11 UI behaviour (nav, reveal, ripple)
   12 Boot
   ============================================================ */

/* ---------- 01 Data ------------------------------------------------
   Twelve original films. Titles, credits and posters are all fictional,
   so nothing here depends on a third-party image host or API.
   Swap this array for a fetch() call to TMDB/OMDb and the rest of the
   app keeps working unchanged — every function reads from `MOVIES`.
------------------------------------------------------------------- */
const MOVIES = [
  {
    id: 1,
    title: "The Long Orbit",
    year: 2021,
    genre: "Sci-Fi",
    runtime: 142,
    rating: 8.6,
    director: "Idris Halvorsen",
    poster: "assets/images/the-long-orbit.svg",
    description:
      "Six months from home, the only surviving crew member of a deep-space freighter starts receiving replies to messages she has not sent yet."
  },
  {
    id: 2,
    title: "Ashfall Protocol",
    year: 2023,
    genre: "Action",
    runtime: 128,
    rating: 8.1,
    director: "Mira Okonkwo",
    poster: "assets/images/ashfall-protocol.svg",
    description:
      "A volcanologist and a disgraced rescue pilot have eleven hours to empty a city built on a caldera that the government insists is dormant."
  },
  {
    id: 3,
    title: "Salt & Stone",
    year: 2019,
    genre: "Drama",
    runtime: 116,
    rating: 8.3,
    director: "Amira Belkacem",
    poster: "assets/images/salt-and-stone.svg",
    description:
      "Two sisters return to the quarry town their father left them and discover the inheritance is a debt, not a gift."
  },
  {
    id: 4,
    title: "Neon Karma",
    year: 2024,
    genre: "Thriller",
    runtime: 109,
    rating: 7.9,
    director: "Jun-seo Park",
    poster: "assets/images/neon-karma.svg",
    description:
      "A night-shift debt collector finds his own name on tomorrow's ledger and has until sunrise to work out who put it there."
  },
  {
    id: 5,
    title: "The Paper Kingdom",
    year: 2022,
    genre: "Animation",
    runtime: 96,
    rating: 8.4,
    director: "Elena Vasquez",
    poster: "assets/images/the-paper-kingdom.svg",
    description:
      "A bookbinder's daughter folds a paper city to keep her grandmother company, and wakes to find the city folding her back."
  },
  {
    id: 6,
    title: "Very Bad Wedding",
    year: 2023,
    genre: "Comedy",
    runtime: 101,
    rating: 7.2,
    director: "Tomás Rivera",
    poster: "assets/images/very-bad-wedding.svg",
    description:
      "The venue floods, the band quits, and the best man is arrested — all before the ceremony that nobody actually wants to cancel."
  },
  {
    id: 7,
    title: "Iron Monsoon",
    year: 2020,
    genre: "Action",
    runtime: 134,
    rating: 7.6,
    director: "Ravi Chandran",
    poster: "assets/images/iron-monsoon.svg",
    description:
      "A dock foreman turned smuggler runs one last shipment through a storm that has already sunk everything else on the water."
  },
  {
    id: 8,
    title: "Echo Chamber",
    year: 2024,
    genre: "Thriller",
    runtime: 118,
    rating: 8.0,
    director: "Nadia Sorenson",
    poster: "assets/images/echo-chamber.svg",
    description:
      "An audio forensics analyst is hired to authenticate a confession and realises the voice on the tape is answering her questions."
  },
  {
    id: 9,
    title: "Quiet Harvest",
    year: 2018,
    genre: "Drama",
    runtime: 127,
    rating: 8.7,
    director: "Kenji Amano",
    poster: "assets/images/quiet-harvest.svg",
    description:
      "Across four seasons on a failing rice farm, a father and son say almost nothing to each other and mean all of it."
  },
  {
    id: 10,
    title: "Starlight Diner",
    year: 2022,
    genre: "Comedy",
    runtime: 94,
    rating: 7.4,
    director: "Fiona Blake",
    poster: "assets/images/starlight-diner.svg",
    description:
      "The graveyard shift at a highway diner attracts insomniacs, a runaway bride and, at 3am on Tuesdays, something that is not a customer."
  },
  {
    id: 11,
    title: "The Cartographer's Cat",
    year: 2023,
    genre: "Animation",
    runtime: 88,
    rating: 8.2,
    director: "Léa Moreau",
    poster: "assets/images/the-cartographers-cat.svg",
    description:
      "A mapmaker's cat walks off the edge of a finished map and has to draw her way home one paw print at a time."
  },
  {
    id: 12,
    title: "Void Signal",
    year: 2025,
    genre: "Sci-Fi",
    runtime: 131,
    rating: 7.8,
    director: "Samuel Adeyemi",
    poster: "assets/images/void-signal.svg",
    description:
      "A radio astronomer decodes a repeating pulse from empty sky and finds a recording of her own laboratory, made eleven years from now."
  }
];

/** Genre buttons, in display order. */
const GENRES = ["All", "Action", "Sci-Fi", "Drama", "Comedy", "Animation", "Thriller"];

/** Films promoted in the hero, rotated automatically. */
const FEATURED_IDS = [1, 4, 5];

/* ---------- 02 Storage helper --------------------------------------
   localStorage throws in private-browsing modes and inside sandboxed
   previews, so every call is guarded and falls back to an in-memory
   map. Preferences then still work for the session, and persist
   normally once the page is served from a real origin.
------------------------------------------------------------------- */
const store = (() => {
  const memory = new Map();
  let available = false;

  try {
    const probe = "__probe__";
    window.localStorage.setItem(probe, "1");
    window.localStorage.removeItem(probe);
    available = true;
  } catch {
    available = false;
  }

  return {
    available,
    get(key, fallback) {
      try {
        const raw = available ? window.localStorage.getItem(key) : memory.get(key);
        return raw === null || raw === undefined ? fallback : JSON.parse(raw);
      } catch {
        return fallback;
      }
    },
    set(key, value) {
      const raw = JSON.stringify(value);
      try {
        if (available) window.localStorage.setItem(key, raw);
        else memory.set(key, raw);
      } catch {
        memory.set(key, raw);
      }
    }
  };
})();

const KEY_FAVOURITES = "reel-index:favourites";
const KEY_THEME = "reel-index:theme";

/* ---------- 03 State & DOM references ------------------------------ */
const state = {
  search: "",
  genre: "All",
  favouritesOnly: false,
  favourites: new Set(store.get(KEY_FAVOURITES, [])),
  featuredIndex: 0,
  lastFocused: null
};

/** Shorthand selectors. */
const $ = (selector, scope = document) => scope.querySelector(selector);
const $$ = (selector, scope = document) => [...scope.querySelectorAll(selector)];

const dom = {
  loader: $("#loader"),
  leaderNum: $("#leaderNum"),
  nav: $("#nav"),
  themeToggle: $("#themeToggle"),

  heroBg: $("#heroBg"),
  heroTitle: $("#heroTitle"),
  heroTag: $("#heroTag"),
  heroPosterImg: $("#heroPosterImg"),
  heroDetails: $("#heroDetails"),
  heroFav: $("#heroFav"),
  heroDots: $("#heroDots"),
  stubYear: $("#stubYear"),
  stubRuntime: $("#stubRuntime"),
  stubDirector: $("#stubDirector"),
  stubScore: $("#stubScore"),

  searchInput: $("#searchInput"),
  searchClear: $("#searchClear"),
  genreFilters: $("#genreFilters"),
  favFilter: $("#favFilter"),
  favCount: $("#favCount"),
  grid: $("#movieGrid"),
  resultCount: $("#resultCount"),
  empty: $("#emptyState"),
  emptyTitle: $("#emptyTitle"),
  emptyText: $("#emptyText"),
  resetFilters: $("#resetFilters"),

  modal: $("#modal"),
  modalPanel: $(".modal__panel"),
  modalPoster: $("#modalPoster"),
  modalTitle: $("#modalTitle"),
  modalTags: $("#modalTags"),
  modalYear: $("#modalYear"),
  modalRuntime: $("#modalRuntime"),
  modalDirector: $("#modalDirector"),
  modalRating: $("#modalRating"),
  modalDesc: $("#modalDesc"),
  modalFav: $("#modalFav"),
  modalClose: $("#modalClose"),

  year: $("#year")
};

/* ---------- 04 Small utilities ------------------------------------- */

/** 142 -> "2h 22m" */
const formatRuntime = (minutes) => {
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return h ? `${h}h ${m}m` : `${m}m`;
};

/** Look a film up by id. */
const getMovie = (id) => MOVIES.find((movie) => movie.id === Number(id));

/** Escape user-facing strings before they touch innerHTML. */
const escapeHtml = (value) =>
  String(value).replace(/[&<>"']/g, (char) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  }[char]));

/** Heart icon markup, reused by every card. */
const heartIcon = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20.5S3.5 15 3.5 9.2A4.7 4.7 0 0 1 12 6.6a4.7 4.7 0 0 1 8.5 2.6c0 5.8-8.5 11.3-8.5 11.3z" stroke-linejoin="round"/></svg>`;

const prefersReducedMotion = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ---------- 05 Loading screen --------------------------------------
   A short academy-leader countdown, then the page fades in. Kept to
   ~1.2s so it reads as an intro rather than a delay.
------------------------------------------------------------------- */
function runLoadingScreen() {
  const frames = ["3", "2", "1"];
  let index = 0;

  const advance = () => {
    index += 1;
    if (index < frames.length) {
      dom.leaderNum.textContent = frames[index];
      window.setTimeout(advance, 380);
    } else {
      dom.loader.classList.add("is-done");
      document.body.classList.add("page-fade");
      window.setTimeout(() => dom.loader.remove(), 700);
    }
  };

  if (prefersReducedMotion()) {
    dom.loader.classList.add("is-done");
    dom.loader.remove();
    return;
  }
  window.setTimeout(advance, 420);
}

/* ---------- 06 Theme ------------------------------------------------ */
function applyTheme(theme, animate = false) {
  if (animate) {
    document.body.classList.add("theme-switching");
    window.setTimeout(() => document.body.classList.remove("theme-switching"), 560);
  }

  document.documentElement.dataset.theme = theme;
  dom.themeToggle.setAttribute(
    "aria-label",
    theme === "dark" ? "Switch to light theme" : "Switch to dark theme"
  );

  const meta = $('meta[name="theme-color"]');
  if (meta) meta.setAttribute("content", theme === "dark" ? "#0f172a" : "#f1f5f9");

  store.set(KEY_THEME, theme);
}

function initTheme() {
  const systemPrefersLight = window.matchMedia("(prefers-color-scheme: light)").matches;
  const saved = store.get(KEY_THEME, systemPrefersLight ? "light" : "dark");
  applyTheme(saved);

  dom.themeToggle.addEventListener("click", () => {
    const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    applyTheme(next, true);
  });
}

/* ---------- 07 Favourites ------------------------------------------ */
const isFavourite = (id) => state.favourites.has(Number(id));

function toggleFavourite(id) {
  const key = Number(id);
  if (state.favourites.has(key)) state.favourites.delete(key);
  else state.favourites.add(key);

  store.set(KEY_FAVOURITES, [...state.favourites]);
  syncFavouriteUI(key);

  // Leaving "favourites only" mode empty would be confusing, so re-render.
  if (state.favouritesOnly) renderGrid();
}

/** Keep the card, hero and modal buttons showing the same truth. */
function syncFavouriteUI(id) {
  const active = isFavourite(id);

  const cardButton = $(`.fav[data-id="${id}"]`);
  if (cardButton) {
    cardButton.classList.toggle("is-active", active);
    cardButton.setAttribute("aria-pressed", String(active));
    cardButton.setAttribute(
      "aria-label",
      `${active ? "Remove" : "Add"} ${getMovie(id).title} ${active ? "from" : "to"} favourites`
    );
  }

  if (Number(dom.heroFav.dataset.id) === Number(id)) {
    dom.heroFav.textContent = active ? "♥ Saved to favourites" : "Save to favourites";
  }

  if (Number(dom.modalFav.dataset.id) === Number(id)) {
    dom.modalFav.textContent = active ? "♥ Saved to favourites" : "Save to favourites";
  }

  dom.favCount.textContent = String(state.favourites.size);
}

/* ---------- 08 Featured hero ---------------------------------------- */
let featuredTimer = null;

function renderFeatured(index) {
  const movie = getMovie(FEATURED_IDS[index]);
  state.featuredIndex = index;

  dom.heroTitle.textContent = movie.title;
  dom.heroTag.textContent = movie.description;
  dom.stubYear.textContent = movie.year;
  dom.stubRuntime.textContent = formatRuntime(movie.runtime);
  dom.stubDirector.textContent = movie.director;
  dom.stubScore.textContent = movie.rating.toFixed(1);

  dom.heroPosterImg.src = movie.poster;
  dom.heroPosterImg.alt = `Poster for ${movie.title}`;
  dom.heroBg.style.backgroundImage = `url("${movie.poster}")`;
  dom.heroBg.classList.add("is-live");

  dom.heroDetails.dataset.id = movie.id;
  dom.heroFav.dataset.id = movie.id;
  syncFavouriteUI(movie.id);

  $$(".dot", dom.heroDots).forEach((dot, i) => {
    dot.classList.toggle("is-active", i === index);
    dot.setAttribute("aria-selected", String(i === index));
  });
}

function initFeatured() {
  // Build the dot controls once.
  FEATURED_IDS.forEach((id, i) => {
    const dot = document.createElement("button");
    dot.type = "button";
    dot.className = "dot";
    dot.setAttribute("role", "tab");
    dot.setAttribute("aria-label", `Show ${getMovie(id).title}`);
    dot.addEventListener("click", () => {
      renderFeatured(i);
      restartFeaturedTimer();
    });
    dom.heroDots.append(dot);
  });

  renderFeatured(0);

  dom.heroDetails.addEventListener("click", () => openModal(dom.heroDetails.dataset.id));
  dom.heroFav.addEventListener("click", () => toggleFavourite(dom.heroFav.dataset.id));

  if (!prefersReducedMotion()) restartFeaturedTimer();

  // Pause rotation while the visitor is reading the hero.
  const hero = $(".hero");
  hero.addEventListener("mouseenter", stopFeaturedTimer);
  hero.addEventListener("mouseleave", () => {
    if (!prefersReducedMotion()) restartFeaturedTimer();
  });
}

function restartFeaturedTimer() {
  stopFeaturedTimer();
  featuredTimer = window.setInterval(() => {
    renderFeatured((state.featuredIndex + 1) % FEATURED_IDS.length);
  }, 8000);
}

function stopFeaturedTimer() {
  if (featuredTimer) window.clearInterval(featuredTimer);
  featuredTimer = null;
}

/* ---------- 09 Filtering & grid rendering --------------------------- */

/** Apply search + genre + favourites filters to the catalogue. */
function getVisibleMovies() {
  const term = state.search.trim().toLowerCase();

  return MOVIES.filter((movie) => {
    const matchesGenre = state.genre === "All" || movie.genre === state.genre;
    const matchesFavourite = !state.favouritesOnly || isFavourite(movie.id);
    const matchesSearch =
      !term ||
      movie.title.toLowerCase().includes(term) ||
      movie.director.toLowerCase().includes(term) ||
      movie.genre.toLowerCase().includes(term) ||
      String(movie.year).includes(term);

    return matchesGenre && matchesFavourite && matchesSearch;
  });
}

/** Build one card. Returns an element so listeners can be bound directly. */
function createCard(movie, index) {
  const card = document.createElement("article");
  card.className = "card";
  card.style.animationDelay = `${Math.min(index * 55, 500)}ms`;

  const favActive = isFavourite(movie.id);

  card.innerHTML = `
    <div class="card__poster">
      <img src="${movie.poster}" alt="Poster for ${escapeHtml(movie.title)}" loading="lazy" />
      <div class="card__top">
        <span class="badge badge--rating">★ ${movie.rating.toFixed(1)}</span>
        <button class="fav ${favActive ? "is-active" : ""}" type="button"
                data-id="${movie.id}" aria-pressed="${favActive}"
                aria-label="${favActive ? "Remove" : "Add"} ${escapeHtml(movie.title)} ${favActive ? "from" : "to"} favourites">
          ${heartIcon}
        </button>
      </div>
      <div class="card__bottom">
        <span class="badge badge--genre">${escapeHtml(movie.genre)}</span>
      </div>
    </div>

    <div class="card__body">
      <h3 class="card__title">${escapeHtml(movie.title)}</h3>
      <p class="mono card__meta">${movie.year} · ${formatRuntime(movie.runtime)} · ${escapeHtml(movie.director)}</p>
      <p class="card__desc">${escapeHtml(movie.description)}</p>
      <button class="btn btn--ghost btn--block" type="button" data-details="${movie.id}">View details</button>
    </div>
  `;

  $(".fav", card).addEventListener("click", (event) => {
    event.stopPropagation();
    toggleFavourite(movie.id);
  });

  $("[data-details]", card).addEventListener("click", () => openModal(movie.id));

  return card;
}

/** Redraw the grid, the result count and the empty state. */
function renderGrid() {
  const movies = getVisibleMovies();

  dom.grid.innerHTML = "";
  movies.forEach((movie, index) => dom.grid.append(createCard(movie, index)));

  // Trigger the fade-up animation on the next frame so it always replays.
  requestAnimationFrame(() => {
    $$(".card", dom.grid).forEach((card) => card.classList.add("is-in"));
  });

  dom.resultCount.textContent = `${movies.length} ${movies.length === 1 ? "film" : "films"}`;
  dom.empty.classList.toggle("is-visible", movies.length === 0);

  if (movies.length === 0) {
    const noFavourites = state.favouritesOnly && state.favourites.size === 0;
    dom.emptyTitle.textContent = noFavourites
      ? "You haven't saved any films yet"
      : "No films match that search";
    dom.emptyText.textContent = noFavourites
      ? "Tap the heart on any poster and it will show up here — even after you refresh."
      : "Try a different title, or clear the filters to see the full catalogue.";
  }
}

/** Genre chips. */
function initGenreFilters() {
  GENRES.forEach((genre) => {
    const chip = document.createElement("button");
    chip.type = "button";
    chip.className = `chip ${genre === state.genre ? "is-active" : ""}`;
    chip.textContent = genre;
    chip.setAttribute("aria-pressed", String(genre === state.genre));

    chip.addEventListener("click", () => {
      state.genre = genre;
      $$(".chip", dom.genreFilters).forEach((other) => {
        const active = other === chip;
        other.classList.toggle("is-active", active);
        other.setAttribute("aria-pressed", String(active));
      });
      renderGrid();
    });

    dom.genreFilters.append(chip);
  });
}

/** Search box, favourites toggle and the reset button. */
function initFilters() {
  dom.searchInput.addEventListener("input", (event) => {
    state.search = event.target.value;
    dom.searchClear.classList.toggle("is-visible", state.search.length > 0);
    renderGrid();
  });

  dom.searchClear.addEventListener("click", () => {
    dom.searchInput.value = "";
    state.search = "";
    dom.searchClear.classList.remove("is-visible");
    dom.searchInput.focus();
    renderGrid();
  });

  dom.favFilter.addEventListener("click", () => {
    state.favouritesOnly = !state.favouritesOnly;
    dom.favFilter.classList.toggle("is-active", state.favouritesOnly);
    dom.favFilter.setAttribute("aria-pressed", String(state.favouritesOnly));
    renderGrid();
  });

  dom.resetFilters.addEventListener("click", resetFilters);

  // "Favourites" links in the header and footer jump to the filtered grid.
  $$("[data-jump-favourites]").forEach((link) => {
    link.addEventListener("click", () => {
      if (!state.favouritesOnly) dom.favFilter.click();
    });
  });
}

function resetFilters() {
  state.search = "";
  state.genre = "All";
  state.favouritesOnly = false;

  dom.searchInput.value = "";
  dom.searchClear.classList.remove("is-visible");
  dom.favFilter.classList.remove("is-active");
  dom.favFilter.setAttribute("aria-pressed", "false");

  $$(".chip", dom.genreFilters).forEach((chip, i) => {
    chip.classList.toggle("is-active", i === 0);
    chip.setAttribute("aria-pressed", String(i === 0));
  });

  renderGrid();
}

/* ---------- 10 Modal ------------------------------------------------ */
function openModal(id) {
  const movie = getMovie(id);
  if (!movie) return;

  state.lastFocused = document.activeElement;

  dom.modalPoster.src = movie.poster;
  dom.modalPoster.alt = `Poster for ${movie.title}`;
  dom.modalTitle.textContent = movie.title;
  dom.modalYear.textContent = movie.year;
  dom.modalRuntime.textContent = formatRuntime(movie.runtime);
  dom.modalDirector.textContent = movie.director;
  dom.modalRating.textContent = `${movie.rating.toFixed(1)} / 10`;
  dom.modalDesc.textContent = movie.description;

  dom.modalTags.innerHTML = `
    <span class="badge badge--genre">${escapeHtml(movie.genre)}</span>
    <span class="badge">${movie.year}</span>
    <span class="badge">${formatRuntime(movie.runtime)}</span>
    <span class="badge badge--rating">★ ${movie.rating.toFixed(1)}</span>
  `;

  dom.modalFav.dataset.id = movie.id;
  syncFavouriteUI(movie.id);

  dom.modal.classList.add("is-open");
  dom.modal.setAttribute("aria-hidden", "false");
  document.body.classList.add("is-locked");
  window.setTimeout(() => dom.modalClose.focus(), 60);
}

function closeModal() {
  dom.modal.classList.remove("is-open");
  dom.modal.setAttribute("aria-hidden", "true");
  document.body.classList.remove("is-locked");
  if (state.lastFocused) state.lastFocused.focus();
}

function initModal() {
  dom.modalClose.addEventListener("click", closeModal);
  $$("[data-close-modal]").forEach((el) => el.addEventListener("click", closeModal));
  dom.modalFav.addEventListener("click", () => toggleFavourite(dom.modalFav.dataset.id));

  document.addEventListener("keydown", (event) => {
    if (!dom.modal.classList.contains("is-open")) return;

    if (event.key === "Escape") {
      closeModal();
      return;
    }

    // Keep Tab inside the dialog while it is open.
    if (event.key === "Tab") {
      const focusable = $$(
        'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])',
        dom.modalPanel
      ).filter((el) => !el.disabled);
      if (focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }
  });
}

/* ---------- 11 UI behaviour (nav, reveal, ripple) ------------------- */

/** Solid glass navigation once the page scrolls away from the hero. */
function initStickyNav() {
  const onScroll = () => dom.nav.classList.toggle("is-stuck", window.scrollY > 40);
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
}

/** Fade sections up as they enter the viewport. */
function initReveal() {
  const targets = $$(".reveal");
  if (!("IntersectionObserver" in window) || prefersReducedMotion()) {
    targets.forEach((el) => el.classList.add("is-in"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-in");
        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.15, rootMargin: "0px 0px -40px" }
  );

  targets.forEach((el) => observer.observe(el));
}

/** Material-style ripple on any .btn or .chip, bound once via delegation. */
function initRipple() {
  document.addEventListener("click", (event) => {
    const target = event.target.closest(".btn, .chip");
    if (!target || prefersReducedMotion()) return;

    const rect = target.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const ripple = document.createElement("span");

    ripple.className = "ripple";
    ripple.style.width = ripple.style.height = `${size}px`;
    ripple.style.left = `${event.clientX - rect.left - size / 2}px`;
    ripple.style.top = `${event.clientY - rect.top - size / 2}px`;

    target.append(ripple);
    window.setTimeout(() => ripple.remove(), 640);
  });
}

/* ---------- 12 Boot ------------------------------------------------- */
function init() {
  dom.year.textContent = String(new Date().getFullYear());

  initTheme();
  initGenreFilters();
  initFilters();
  initFeatured();
  initModal();
  initStickyNav();
  initReveal();
  initRipple();

  renderGrid();
  dom.favCount.textContent = String(state.favourites.size);
  runLoadingScreen();

  if (!store.available) {
    console.info(
      "[Reel Index] localStorage is unavailable here, so favourites and the theme are kept in memory for this session only."
    );
  }
}

document.addEventListener("DOMContentLoaded", init);
