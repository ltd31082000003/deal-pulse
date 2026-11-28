// DealPulse Client Application Router & Controller (Vanilla ES Modules / Zero Network)

import { deals, percentOff, savingsAmount } from './data.js';
import { summaryRibbon, dealList, dealDetail, dealCard, missing } from './views.js';

const app = document.getElementById('content');
const statsRibbon = document.getElementById('stats-ribbon');

// Reactive state
const state = {
  query: '',
  category: 'All Categories',
  store: 'All Stores',
  signal: 'All',
  sort: 'score', // 'score' | 'discount' | 'price-asc' | 'price-desc' | 'savings'
};

function getFilteredDeals() {
  const q = state.query.trim().toLowerCase();

  const filtered = deals.filter((d) => {
    // Search query
    if (q) {
      const match =
        d.title.toLowerCase().includes(q) ||
        d.brand.toLowerCase().includes(q) ||
        d.store.toLowerCase().includes(q) ||
        d.category.toLowerCase().includes(q) ||
        (d.verdict && d.verdict.toLowerCase().includes(q));
      if (!match) return false;
    }

    // Category
    if (state.category !== 'All Categories' && state.category !== 'All') {
      if (d.category !== state.category) return false;
    }

    // Store
    if (state.store !== 'All Stores' && state.store !== 'All') {
      if (d.store !== state.store) return false;
    }

    // Deal Signal
    if (state.signal !== 'All') {
      if (d.signal !== state.signal) return false;
    }

    return true;
  });

  // Sorting
  filtered.sort((a, b) => {
    if (state.sort === 'discount') {
      return percentOff(b) - percentOff(a);
    }
    if (state.sort === 'price-asc') {
      return a.price - b.price;
    }
    if (state.sort === 'price-desc') {
      return b.price - a.price;
    }
    if (state.sort === 'savings') {
      return savingsAmount(b) - savingsAmount(a);
    }
    // Default: deal score
    return (b.dealScore || 0) - (a.dealScore || 0);
  });

  return filtered;
}

function attachFilterListeners() {
  const searchInput = document.getElementById('deal-search');
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      state.query = e.target.value;
      renderListContentOnly();
    });
  }

  const catSelect = document.getElementById('cat-select');
  if (catSelect) {
    catSelect.addEventListener('change', (e) => {
      state.category = e.target.value;
      render();
    });
  }

  const storeSelect = document.getElementById('store-select');
  if (storeSelect) {
    storeSelect.addEventListener('change', (e) => {
      state.store = e.target.value;
      render();
    });
  }

  const signalSelect = document.getElementById('signal-select');
  if (signalSelect) {
    signalSelect.addEventListener('change', (e) => {
      state.signal = e.target.value;
      render();
    });
  }

  const sortSelect = document.getElementById('sort-select');
  if (sortSelect) {
    sortSelect.addEventListener('change', (e) => {
      state.sort = e.target.value;
      render();
    });
  }

  // Quick tab pills
  document.querySelectorAll('.tab-pill').forEach((btn) => {
    btn.addEventListener('click', () => {
      const cat = btn.getAttribute('data-cat');
      state.category = cat === 'All' ? 'All Categories' : cat;
      render();
    });
  });
}

function renderListContentOnly() {
  const filtered = getFilteredDeals();
  const grid = document.getElementById('deals-grid');
  const countMeta = document.querySelector('.results-meta');

  if (grid && countMeta) {
    countMeta.innerHTML = `
      <div>Showing <b>${filtered.length}</b> of ${deals.length} verified deals</div>
      <div>Real-time price audit active</div>
    `;
    grid.innerHTML =
      filtered.length > 0
        ? filtered.map(dealCard).join('')
        : `<div style="grid-column: 1/-1; padding: 48px 24px; text-align: center; background: var(--bg-card); border-radius: var(--radius-md);">
            <h3>No deals match your search criteria.</h3>
            <p style="color:var(--text-muted); margin-top:8px;">Try clearing filters or search terms.</p>
          </div>`;
  } else {
    render();
  }
}

function render() {
  window.__shotReady = false;

  if (statsRibbon) {
    statsRibbon.innerHTML = summaryRibbon(deals);
  }

  const match = location.hash.match(/^#\/deal\/([^/?]+)/);
  if (match) {
    const dealId = decodeURIComponent(match[1]);
    const found = deals.find((d) => d.id === dealId);
    document.title = found
      ? `${found.title} | DealPulse Black Friday Deals`
      : 'Deal Not Found | DealPulse';
    app.innerHTML = found ? dealDetail(found) : missing();
  } else {
    document.title = 'DealPulse: Real Black Friday & Cyber Week Deals';
    const filtered = getFilteredDeals();
    app.innerHTML = dealList(filtered, state, deals.length);
    attachFilterListeners();
  }

  window.scrollTo(0, 0);
  window.__shotReady = true;
}

window.addEventListener('hashchange', render);
render();
