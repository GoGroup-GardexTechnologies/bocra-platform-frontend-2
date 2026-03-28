
/* ══════════════════════════════════════════════════
   MEDIA PAGE – JS additions for main.js
   Append this block to the end of main.js
   ══════════════════════════════════════════════════ */

/**
 * Media / News & Events page interactions.
 * Guards against running on pages that don't have the media elements.
 */
(function () {
  'use strict';

  /* Only run on media.html */
  const articlesList = document.getElementById('mediaArticlesList');
  if (!articlesList) return;

  const catBtns       = document.querySelectorAll('.media-cat-btn');
  const yearSelect    = document.getElementById('mediaYearFilter');
  const resultsCount  = document.getElementById('mediaResultsCount');
  const noResults     = document.getElementById('mediaNoResults');
  const resetBtn      = document.getElementById('mediaResetFilters');
  const featuredCard  = document.querySelector('.media-featured-card');

  let activeCat  = 'all';
  let activeYear = 'all';

  /* ── Filter logic ── */
  function filterArticles() {
    const cards = articlesList.querySelectorAll('.media-article-card');
    let visible = 0;

    cards.forEach(function (card) {
      const matchCat  = activeCat  === 'all' || card.dataset.cat  === activeCat;
      const matchYear = activeYear === 'all' || card.dataset.year === activeYear;
      const show = matchCat && matchYear;
      card.hidden = !show;
      if (show) visible++;
    });

    /* Handle featured card visibility */
    if (featuredCard) {
      const fCat  = featuredCard.dataset.cat  || '';
      const fYear = featuredCard.dataset.year || '';
      const fShow = (activeCat  === 'all' || fCat  === activeCat) &&
                    (activeYear === 'all' || fYear === activeYear);
      featuredCard.hidden = !fShow;
      if (fShow) visible++;
    }

    /* Update count display */
    if (resultsCount) {
      const strongEl = resultsCount.querySelector('strong');
      if (strongEl) strongEl.textContent = visible;
    }

    /* No-results message */
    if (noResults) noResults.hidden = visible > 0;
  }

  /* ── Category button clicks ── */
  catBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      catBtns.forEach(function (b) {
        b.classList.remove('active');
        b.setAttribute('aria-pressed', 'false');
      });
      btn.classList.add('active');
      btn.setAttribute('aria-pressed', 'true');
      activeCat = btn.dataset.cat || 'all';
      filterArticles();
    });
  });

  /* ── Year select change ── */
  if (yearSelect) {
    yearSelect.addEventListener('change', function () {
      activeYear = yearSelect.value;
      filterArticles();
    });
  }

  /* ── Reset filters ── */
  function resetMediaFilters() {
    activeCat  = 'all';
    activeYear = 'all';
    if (yearSelect) yearSelect.value = 'all';
    catBtns.forEach(function (b) {
      b.classList.remove('active');
      b.setAttribute('aria-pressed', 'false');
    });
    const allBtn = document.querySelector('.media-cat-btn[data-cat="all"]');
    if (allBtn) {
      allBtn.classList.add('active');
      allBtn.setAttribute('aria-pressed', 'true');
    }
    filterArticles();
  }

  if (resetBtn) resetBtn.addEventListener('click', resetMediaFilters);

  /* ── License apply button ── */
  const licenseApplyBtn   = document.getElementById('licenseApplyBtn');
  const licenseTypeSelect = document.getElementById('licenseTypeSelect');

  if (licenseApplyBtn && licenseTypeSelect) {
    licenseApplyBtn.addEventListener('click', function () {
      if (!licenseTypeSelect.value) {
        licenseTypeSelect.focus();
        return;
      }
      /* In a real implementation this would navigate to the license application */
      /* For now, focus the select to prompt choice */
    });
  }

  /* ── Subscribe form ── */
  const subscribeForm = document.getElementById('mediaSubscribeForm');
  if (subscribeForm) {
    subscribeForm.addEventListener('submit', function (e) {
      e.preventDefault();
      const emailInput = subscribeForm.querySelector('input[type="email"]');
      if (!emailInput) return;
      const val = (emailInput.value || '').trim();
      if (!val || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)) {
        emailInput.focus();
        return;
      }
      /* Success feedback */
      const btn = subscribeForm.querySelector('button');
      if (btn) {
        const original = btn.textContent;
        btn.textContent = '✓ Subscribed!';
        btn.disabled = true;
        setTimeout(function () {
          btn.textContent = original;
          btn.disabled = false;
          emailInput.value = '';
        }, 3000);
      }
    });
  }

  /* ── Initial render ── */
  filterArticles();

})();
