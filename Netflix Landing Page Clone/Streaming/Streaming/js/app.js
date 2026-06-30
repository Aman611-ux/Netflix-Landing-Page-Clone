/* =====================================================
   VELVET — app.js
   Core data + rendering + interactions
   "use strict" — no eval, no innerHTML with user input,
   no inline handlers beyond safe internal callbacks.
   ===================================================== */
'use strict';

(function () {

  /* ---------------- DATA (original, fictional titles only) ---------------- */
  const MOVIES = [
    { id: 1,  title: 'The Hour of Quiet Fire', genre: 'Thriller', year: 2026, rating: 8.9, duration: '2h 11m', seed: 'velvet-hero-main', tags: ['featured','trending','topRated'] },
    { id: 2,  title: 'Glass Orchard',          genre: 'Drama',    year: 2025, rating: 8.4, duration: '1h 58m', seed: 'glass-orchard', tags: ['featured','popular'] },
    { id: 3,  title: 'Nine Red Moons',         genre: 'Sci-Fi',   year: 2026, rating: 9.1, duration: '2h 24m', seed: 'nine-red-moons', tags: ['featured','trending','topRated'] },
    { id: 4,  title: 'Paper Lanterns',         genre: 'Romance',  year: 2024, rating: 7.8, duration: '1h 47m', seed: 'paper-lanterns', tags: ['featured','recent'] },
    { id: 5,  title: 'The Last Cartographer',  genre: 'Drama',    year: 2025, rating: 8.6, duration: '2h 05m', seed: 'last-cartographer', tags: ['featured','popular','topRated'] },
    { id: 6,  title: 'Static & Salt',          genre: 'Horror',   year: 2026, rating: 7.6, duration: '1h 39m', seed: 'static-salt', tags: ['featured','trending'] },
    { id: 7,  title: 'Iron Larkspur',          genre: 'Action',   year: 2025, rating: 8.2, duration: '2h 16m', seed: 'iron-larkspur', tags: ['trending','popular'] },
    { id: 8,  title: 'Quiet Frequencies',      genre: 'Sci-Fi',   year: 2024, rating: 8.0, duration: '1h 52m', seed: 'quiet-frequencies', tags: ['trending','recent'] },
    { id: 9,  title: 'Borrowed Constellations',genre: 'Drama',    year: 2026, rating: 8.8, duration: '2h 02m', seed: 'borrowed-constellations', tags: ['trending','topRated'] },
    { id: 10, title: 'The Marigold Hour',      genre: 'Comedy',   year: 2025, rating: 7.4, duration: '1h 41m', seed: 'marigold-hour', tags: ['trending','popular'] },
    { id: 11, title: 'Hollow Harbor',          genre: 'Thriller', year: 2024, rating: 8.1, duration: '2h 09m', seed: 'hollow-harbor', tags: ['popular'] },
    { id: 12, title: 'Sundown Atlas',          genre: 'Action',   year: 2025, rating: 7.9, duration: '2h 14m', seed: 'sundown-atlas', tags: ['popular','recent'] },
    { id: 13, title: 'The Cinder Choir',       genre: 'Drama',    year: 2026, rating: 8.5, duration: '1h 56m', seed: 'cinder-choir', tags: ['popular','topRated'] },
    { id: 14, title: 'Wildglass',              genre: 'Fantasy',  year: 2025, rating: 8.3, duration: '2h 18m', seed: 'wildglass', tags: ['popular'] },
    { id: 15, title: 'Eleven Empty Chairs',    genre: 'Drama',    year: 2024, rating: 8.7, duration: '2h 01m', seed: 'eleven-empty-chairs', tags: ['popular','topRated'] },
    { id: 16, title: 'Velvet Static',          genre: 'Sci-Fi',   year: 2026, rating: 9.0, duration: '2h 20m', seed: 'velvet-static', tags: ['topRated','recent'] },
    { id: 17, title: 'The Long Defrost',       genre: 'Drama',    year: 2025, rating: 8.6, duration: '1h 49m', seed: 'long-defrost', tags: ['topRated'] },
    { id: 18, title: 'Knife & Marrow',         genre: 'Thriller', year: 2024, rating: 8.4, duration: '2h 07m', seed: 'knife-marrow', tags: ['topRated'] },
    { id: 19, title: 'Salt Cathedral',         genre: 'Fantasy',  year: 2026, rating: 8.9, duration: '2h 31m', seed: 'salt-cathedral', tags: ['topRated','recent'] },
    { id: 20, title: 'A Brief History of Rain',genre: 'Documentary', year: 2025, rating: 8.2, duration: '1h 33m', seed: 'brief-history-rain', tags: ['topRated'] },
    { id: 21, title: 'Continue: Foxglove S2',  genre: 'Drama',    year: 2026, rating: 8.5, duration: 'Ep. 6 · 42m', seed: 'foxglove', tags: ['continue'], progress: 64 },
    { id: 22, title: 'Continue: Static & Salt',genre: 'Horror',   year: 2026, rating: 7.6, duration: '1h 39m', seed: 'static-salt', tags: ['continue'], progress: 22 },
    { id: 23, title: 'Continue: Nine Red Moons',genre: 'Sci-Fi',  year: 2026, rating: 9.1, duration: '2h 24m', seed: 'nine-red-moons', tags: ['continue'], progress: 88 },
    { id: 24, title: 'Continue: The Marigold Hour', genre: 'Comedy', year: 2025, rating: 7.4, duration: '1h 41m', seed: 'marigold-hour', tags: ['continue'], progress: 41 },
    { id: 25, title: 'Paper Lanterns',         genre: 'Romance',  year: 2024, rating: 7.8, duration: '1h 47m', seed: 'paper-lanterns', tags: ['recent'] },
    { id: 26, title: 'Quiet Frequencies',      genre: 'Sci-Fi',   year: 2024, rating: 8.0, duration: '1h 52m', seed: 'quiet-frequencies', tags: ['recent'] },
    { id: 27, title: 'Salt Cathedral',         genre: 'Fantasy',  year: 2026, rating: 8.9, duration: '2h 31m', seed: 'salt-cathedral', tags: ['recent'] },
    { id: 28, title: 'Velvet Static',          genre: 'Sci-Fi',   year: 2026, rating: 9.0, duration: '2h 20m', seed: 'velvet-static', tags: ['recent'] },
    { id: 29, title: 'Sundown Atlas',          genre: 'Action',   year: 2025, rating: 7.9, duration: '2h 14m', seed: 'sundown-atlas', tags: ['recent'] },
    { id: 30, title: 'Foxglove (Series)',      genre: 'Drama',    year: 2026, rating: 8.5, duration: '3 Seasons', seed: 'foxglove', tags: ['recent','trending'] },
  ];

  const GENRES = ['Drama','Sci-Fi','Thriller','Comedy','Horror','Romance','Action','Fantasy','Documentary','Animation'];

  const FAVORITES = new Set();

  /* ---------------- Helpers ---------------- */
  function escapeHTML(str) {
    const div = document.createElement('div');
    div.textContent = str;
    return div.innerHTML;
  }

  function posterURL(seed, w, h) {
    return `https://picsum.photos/seed/${encodeURIComponent(seed)}/${w}/${h}`;
  }

  function uniqueByTitle(list) {
    const seen = new Set();
    return list.filter(m => {
      if (seen.has(m.title)) return false;
      seen.add(m.title);
      return true;
    });
  }

  /* ---------------- Card rendering ---------------- */
  function buildCard(movie) {
    const card = document.createElement('article');
    card.className = 'movie-card reveal-on-scroll';
    card.tabIndex = 0;
    card.setAttribute('role', 'button');
    card.setAttribute('aria-label', `${movie.title}, ${movie.genre}, ${movie.year}, rated ${movie.rating}`);
    card.dataset.id = movie.id;

    const progressHTML = movie.progress
      ? `<div class="card-progress-track"><div class="card-progress-fill" style="width:${movie.progress}%"></div></div>`
      : '';

    card.innerHTML = `
      <div class="poster-wrap">
        <img src="${posterURL(movie.seed, 300, 450)}" alt="${escapeHTML(movie.title)} poster" loading="lazy" decoding="async" width="300" height="450" />
        <div class="card-top-actions">
          <button class="card-fav-btn ${FAVORITES.has(movie.id) ? 'is-fav' : ''}" type="button" data-card-fav aria-label="Toggle favorite for ${escapeHTML(movie.title)}">
            <i class="fa-${FAVORITES.has(movie.id) ? 'solid' : 'regular'} fa-heart"></i>
          </button>
        </div>
        <div class="card-overlay">
          <div class="card-play-btn"><i class="fa-solid fa-play"></i></div>
          <div class="card-title">${escapeHTML(movie.title)}</div>
          <div class="card-meta">
            <span class="card-rating"><i class="fa-solid fa-star"></i> ${movie.rating}</span>
            <span>${movie.year}</span>
            <span>${escapeHTML(movie.duration)}</span>
          </div>
        </div>
        ${progressHTML}
      </div>
      <div class="card-genre-pill">${escapeHTML(movie.genre)}</div>
    `;

    card.addEventListener('click', (e) => {
      if (e.target.closest('[data-card-fav]')) return;
      openMovieModal(movie);
    });
    card.addEventListener('keydown', (e) => {
      if ((e.key === 'Enter' || e.key === ' ') && !e.target.closest('[data-card-fav]')) {
        e.preventDefault();
        openMovieModal(movie);
      }
    });
    card.querySelector('[data-card-fav]').addEventListener('click', (e) => {
      e.stopPropagation();
      toggleFavorite(movie, e.currentTarget);
    });

    return card;
  }

  function renderRail(containerId, movies) {
    const el = document.getElementById(containerId);
    if (!el) return;
    el.innerHTML = '';
    if (!movies.length) {
      const empty = document.createElement('p');
      empty.className = 'search-empty';
      empty.textContent = 'Nothing here yet.';
      el.appendChild(empty);
      return;
    }
    movies.forEach(m => el.appendChild(buildCard(m)));
    observeReveals(el.querySelectorAll('.reveal-on-scroll'));
  }

  function renderSkeletons(containerId, count) {
    const el = document.getElementById(containerId);
    if (!el) return;
    el.innerHTML = '';
    for (let i = 0; i < count; i++) {
      const sk = document.createElement('div');
      sk.className = 'skeleton-card';
      el.appendChild(sk);
    }
  }

  /* ---------------- Favorites ---------------- */
  function toggleFavorite(movie, btn) {
    const isFav = FAVORITES.has(movie.id);
    if (isFav) {
      FAVORITES.delete(movie.id);
      btn.classList.remove('is-fav');
      btn.querySelector('i').className = 'fa-regular fa-heart';
      showToast(`Removed "${movie.title}" from My List`);
    } else {
      FAVORITES.add(movie.id);
      btn.classList.add('is-fav');
      btn.querySelector('i').className = 'fa-solid fa-heart';
      showToast(`Added "${movie.title}" to My List`);
    }
  }

  /* ---------------- Hero favorite toggle ---------------- */
  function initHeroFav() {
    const btn = document.querySelector('[data-fav-toggle]');
    if (!btn) return;
    btn.addEventListener('click', () => {
      btn.classList.toggle('is-active');
      const i = btn.querySelector('i');
      const active = btn.classList.contains('is-active');
      i.className = active ? 'fa-solid fa-heart' : 'fa-regular fa-heart';
      showToast(active ? 'Added to My List' : 'Removed from My List');
    });
  }

  /* ---------------- Movie modal ---------------- */
  function openMovieModal(movie) {
    const content = document.getElementById('movieModalContent');
    content.innerHTML = `
      <button type="button" class="btn-close btn-close-white" data-bs-dismiss="modal" aria-label="Close"></button>
      <img src="${posterURL(movie.seed, 700, 389)}" class="modal-img" alt="${escapeHTML(movie.title)} key art" loading="lazy" decoding="async" />
      <div class="modal-body">
        <h3>${escapeHTML(movie.title)}</h3>
        <div class="hero-meta mb-3">
          <span class="badge-match">${Math.round(movie.rating * 10)}% Match</span>
          <span>${movie.year}</span>
          <span class="badge-age">16+</span>
          <span>${escapeHTML(movie.duration)}</span>
        </div>
        <p>An original VELVET production. Full synopsis available once you press play — for this demo,
        enjoy the poster and details above.</p>
        <p class="modal-cast"><strong>Genre:</strong> ${escapeHTML(movie.genre)}</p>
        <button class="btn btn-watch mt-2" type="button"><i class="fa-solid fa-play"></i> Watch Now</button>
      </div>
    `;
    const modalEl = document.getElementById('movieModal');
    const modal = bootstrap.Modal.getOrCreateInstance(modalEl);
    modal.show();
  }

  /* ---------------- Genres grid ---------------- */
  function renderGenres() {
    const grid = document.getElementById('genreGrid');
    if (!grid) return;
    grid.innerHTML = '';
    GENRES.forEach(g => {
      const card = document.createElement('button');
      card.type = 'button';
      card.className = 'genre-card';
      card.innerHTML = `<span>${escapeHTML(g)}</span>`;
      card.addEventListener('click', () => {
        document.getElementById('searchInput').value = g;
        document.getElementById('searchInput').dispatchEvent(new Event('input'));
        document.getElementById('searchInput').scrollIntoView({ behavior: 'smooth', block: 'center' });
      });
      grid.appendChild(card);
    });
  }

  /* ---------------- Trending filter chips ---------------- */
  function initFilterChips() {
    document.querySelectorAll('.filter-chip[data-scope="trending"]').forEach(chip => {
      chip.addEventListener('click', () => {
        document.querySelectorAll('.filter-chip[data-scope="trending"]').forEach(c => c.classList.remove('active'));
        chip.classList.add('active');
        const filter = chip.dataset.filter;
        let list = MOVIES.filter(m => m.tags.includes('trending'));
        if (filter === 'genre') {
          list = list.filter(m => m.genre === chip.dataset.value);
        }
        renderRail('railTrending', uniqueByTitle(list));
      });
    });
  }

  /* ---------------- Toast ---------------- */
  let toastTimer = null;
  function showToast(message) {
    const toast = document.getElementById('velvetToast');
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('show'), 2400);
  }

  /* ---------------- Newsletter ---------------- */
  function initNewsletter() {
    const form = document.getElementById('newsletterForm');
    const status = document.getElementById('newsletterStatus');
    if (!form) return;
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const input = document.getElementById('newsletterEmail');
      const value = input.value.trim();
      const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
      if (!valid) {
        status.textContent = 'Please enter a valid email address.';
        status.classList.add('error');
        return;
      }
      status.classList.remove('error');
      status.textContent = `Thanks — we'll notify ${value} about new releases. (Demo only, nothing was sent.)`;
      form.reset();
    });
  }

  /* ---------------- Nav scroll state + scroll progress ---------------- */
  function initNavScroll() {
    const nav = document.getElementById('mainNav');
    const progress = document.getElementById('scrollProgress');
    let ticking = false;
    function update() {
      const scrollTop = window.scrollY;
      nav.classList.toggle('scrolled', scrollTop > 40);
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
      progress.style.width = pct + '%';
      ticking = false;
    }
    function onScroll() {
      if (!ticking) {
        requestAnimationFrame(update);
        ticking = true;
      }
    }
    document.addEventListener('scroll', onScroll, { passive: true });
    update();
  }

  /* ---------------- Reveal on scroll (IntersectionObserver) ---------------- */
  let revealObserver;
  function observeReveals(nodeList) {
    if (!('IntersectionObserver' in window)) {
      nodeList.forEach(n => n.classList.add('in-view'));
      return;
    }
    if (!revealObserver) {
      revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in-view');
            revealObserver.unobserve(entry.target);
          }
        });
      }, { threshold: 0.12 });
    }
    nodeList.forEach(n => revealObserver.observe(n));
  }

  /* ---------------- Button ripple (event delegation, no inline JS) ---------------- */
  function initRipple() {
    document.querySelectorAll('.btn-watch, .btn-velvet-outline, .btn-info-outline').forEach(btn => {
      btn.style.position = btn.style.position || 'relative';
      btn.style.overflow = 'hidden';
      btn.addEventListener('click', function (e) {
        const rect = btn.getBoundingClientRect();
        const ripple = document.createElement('span');
        const size = Math.max(rect.width, rect.height);
        ripple.className = 'ripple';
        ripple.style.width = ripple.style.height = size + 'px';
        ripple.style.left = (e.clientX - rect.left - size / 2) + 'px';
        ripple.style.top = (e.clientY - rect.top - size / 2) + 'px';
        btn.appendChild(ripple);
        setTimeout(() => ripple.remove(), 650);
      });
    });
  }

  /* ---------------- Init ---------------- */
  function init() {
    renderSkeletons('railFeatured', 6);
    renderSkeletons('railTrending', 6);
    renderSkeletons('railPopular', 6);
    renderSkeletons('railTopRated', 6);
    renderSkeletons('railContinue', 4);
    renderSkeletons('railRecent', 6);

    // Simulate a brief load for skeleton effect, then render real content
    setTimeout(() => {
      renderRail('railFeatured', uniqueByTitle(MOVIES.filter(m => m.tags.includes('featured'))));
      renderRail('railTrending', uniqueByTitle(MOVIES.filter(m => m.tags.includes('trending'))));
      renderRail('railPopular', uniqueByTitle(MOVIES.filter(m => m.tags.includes('popular'))));
      renderRail('railTopRated', uniqueByTitle(MOVIES.filter(m => m.tags.includes('topRated'))));
      renderRail('railContinue', MOVIES.filter(m => m.tags.includes('continue')));
      renderRail('railRecent', uniqueByTitle(MOVIES.filter(m => m.tags.includes('recent'))));
    }, 500);

    renderGenres();
    initFilterChips();
    initHeroFav();
    initNewsletter();
    initNavScroll();
    initRipple();

    // expose for search.js
    window.VELVET = { MOVIES, GENRES, posterURL, escapeHTML, openMovieModal, observeReveals };
  }

  document.addEventListener('DOMContentLoaded', init);

})();
