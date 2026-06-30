/* =====================================================
   VELVET — search.js
   Live search. The raw query is NEVER inserted into the DOM;
   it is only used to filter the trusted internal MOVIES array.
   ===================================================== */
'use strict';

(function () {

  function debounce(fn, delay) {
    let timer = null;
    return function (...args) {
      clearTimeout(timer);
      timer = setTimeout(() => fn.apply(this, args), delay);
    };
  }

  function renderResults(matches) {
    const box = document.getElementById('searchResults');
    if (!box) return;
    box.innerHTML = '';

    if (!matches.length) {
      const empty = document.createElement('div');
      empty.className = 'search-empty';
      empty.textContent = 'No titles match your search.';
      box.appendChild(empty);
      box.classList.add('show');
      return;
    }

    const { posterURL, escapeHTML, openMovieModal } = window.VELVET;

    matches.slice(0, 8).forEach(movie => {
      const item = document.createElement('div');
      item.className = 'search-result-item';
      item.setAttribute('role', 'option');
      item.tabIndex = 0;
      item.innerHTML = `
        <img src="${posterURL(movie.seed, 72, 100)}" alt="" loading="lazy" />
        <div>
          <div class="card-title" style="margin-bottom:2px;">${escapeHTML(movie.title)}</div>
          <div class="search-result-meta">${escapeHTML(movie.genre)} · ${movie.year}</div>
        </div>
      `;
      const select = () => {
        openMovieModal(movie);
        box.classList.remove('show');
        document.getElementById('searchInput').value = '';
      };
      item.addEventListener('click', select);
      item.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); select(); }
      });
      box.appendChild(item);
    });

    box.classList.add('show');
  }

  function runSearch(query) {
    const box = document.getElementById('searchResults');
    const trimmed = query.trim().toLowerCase();
    if (!trimmed) {
      box.classList.remove('show');
      box.innerHTML = '';
      return;
    }
    const { MOVIES } = window.VELVET;
    const matches = MOVIES.filter(m =>
      m.title.toLowerCase().includes(trimmed) ||
      m.genre.toLowerCase().includes(trimmed)
    );
    // de-dupe by title for cleaner results
    const seen = new Set();
    const unique = matches.filter(m => {
      if (seen.has(m.title)) return false;
      seen.add(m.title);
      return true;
    });
    renderResults(unique);
  }

  function init() {
    const input = document.getElementById('searchInput');
    const box = document.getElementById('searchResults');
    if (!input || !box) return;

    const debouncedSearch = debounce((val) => runSearch(val), 220);

    input.addEventListener('input', (e) => {
      debouncedSearch(e.target.value);
    });

    input.addEventListener('focus', () => {
      if (input.value.trim()) box.classList.add('show');
    });

    document.addEventListener('click', (e) => {
      if (!e.target.closest('.search-form')) {
        box.classList.remove('show');
      }
    });

    input.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        box.classList.remove('show');
        input.blur();
      }
    });
  }

  // search.js depends on window.VELVET set up in app.js's DOMContentLoaded.
  // Since script load order guarantees app.js runs first and both listen on
  // DOMContentLoaded, app.js's listener (registered first) fires first.
  document.addEventListener('DOMContentLoaded', init);

})();
