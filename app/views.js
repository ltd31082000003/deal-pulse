// DealPulse View Templates (100% Offline ES Modules)

import { percentOff, savingsAmount, usd, day } from './data.js';

const escape = (s) =>
  String(s ?? '').replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

export function summaryRibbon(allDeals) {
  const count = allDeals.length;
  const avgDiscount = Math.round(
    allDeals.reduce((sum, d) => sum + percentOff(d), 0) / (count || 1),
  );
  const totalSavings = allDeals.reduce((sum, d) => sum + savingsAmount(d), 0);

  return `
    <div class="stat-chip">
      <span>Verified Deals</span>
      <b>${count} LIVE</b>
    </div>
    <div class="stat-chip">
      <span>Average Discount</span>
      <b style="color:var(--emerald);">${avgDiscount}% OFF</b>
    </div>
    <div class="stat-chip">
      <span>Total Catalog Savings</span>
      <b>${usd(totalSavings)}</b>
    </div>
    <div class="stat-chip">
      <span>Verification Status</span>
      <b style="color:var(--cyan);">90-Day MSRP Checked</b>
    </div>
  `;
}

export function filterBar(allDeals, state) {
  const categories = Array.from(new Set(allDeals.map((d) => d.category))).sort();
  const stores = Array.from(new Set(allDeals.map((d) => d.store))).sort();

  const catOptions = ['All Categories', ...categories]
    .map(
      (c) =>
        `<option value="${escape(c)}" ${state.category === c ? 'selected' : ''}>${escape(c)}</option>`,
    )
    .join('');

  const storeOptions = ['All Stores', ...stores]
    .map(
      (s) =>
        `<option value="${escape(s)}" ${state.store === s ? 'selected' : ''}>${escape(s)}</option>`,
    )
    .join('');

  const sortOptions = [
    { id: 'score', label: 'Highest Deal Score (Recommended)' },
    { id: 'discount', label: 'Highest Discount %' },
    { id: 'price-asc', label: 'Price: Low to High' },
    { id: 'price-desc', label: 'Price: High to Low' },
    { id: 'savings', label: 'Biggest Dollar Savings' },
  ]
    .map(
      (s) =>
        `<option value="${s.id}" ${state.sort === s.id ? 'selected' : ''}>${s.label}</option>`,
    )
    .join('');

  const quickPills = [
    'All',
    'Audio',
    'Laptops',
    'TVs & Home Theater',
    'Gaming',
    'Smart Home',
    'Home & Kitchen',
  ]
    .map((pill) => {
      const active =
        (pill === 'All' && state.category === 'All Categories') ||
        state.category === pill;
      return `<button type="button" class="tab-pill ${active ? 'active' : ''}" data-cat="${escape(pill)}">${escape(pill)}</button>`;
    })
    .join('');

  return `
    <section class="filter-bar" aria-label="Deal Search & Filters">
      <div class="search-row">
        <div class="search-wrap">
          <svg viewBox="0 0 20 20" fill="currentColor" width="16" height="16">
            <path fill-rule="evenodd" d="M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414l-4.816-4.816A6 6 0 012 8z" clip-rule="evenodd"></path>
          </svg>
          <input type="search" id="deal-search" placeholder="Search by brand, product model, or keyword..." value="${escape(state.query)}" autocomplete="off">
        </div>
      </div>

      <div class="filter-selects">
        <div class="select-wrap">
          <label for="cat-select">Category</label>
          <select id="cat-select">${catOptions}</select>
        </div>

        <div class="select-wrap">
          <label for="store-select">Retailer</label>
          <select id="store-select">${storeOptions}</select>
        </div>

        <div class="select-wrap">
          <label for="signal-select">Deal Signal</label>
          <select id="signal-select">
            <option value="All" ${state.signal === 'All' ? 'selected' : ''}>All Signals</option>
            <option value="All-Time Low" ${state.signal === 'All-Time Low' ? 'selected' : ''}>🔥 All-Time Low</option>
            <option value="Strong Deal" ${state.signal === 'Strong Deal' ? 'selected' : ''}>⭐ Strong Deal (&ge;30% off)</option>
          </select>
        </div>

        <div class="select-wrap">
          <label for="sort-select">Sort By</label>
          <select id="sort-select">${sortOptions}</select>
        </div>
      </div>

      <div class="quick-tabs" aria-label="Quick Category Filters">
        ${quickPills}
      </div>
    </section>
  `;
}

export function dealCard(d) {
  const off = percentOff(d);
  const save = savingsAmount(d);
  const signalClass = d.signal.toLowerCase().replace(/\s+/g, '-');

  const competitorsHtml = (d.competitorPrices || [])
    .map(
      (c) =>
        `<span class="comp-pill">${escape(c.store)}: <b>${usd(c.price)}</b></span>`,
    )
    .join('');

  return `
    <article class="deal-card" data-id="${escape(d.id)}">
      <div>
        <div class="card-top">
          <span class="store-badge">${escape(d.store)}</span>
          <span class="category-tag">${escape(d.category)}</span>
        </div>

        <div class="signal-pill ${signalClass}">
          ${d.signal === 'All-Time Low' ? '&#128293;' : '&#11088;'} ${escape(d.signal)}
        </div>

        <h2 class="deal-title">
          <a href="#/deal/${encodeURIComponent(d.id)}">${escape(d.title)}</a>
        </h2>

        <div class="price-row">
          <span class="price-now">${usd(d.price)}</span>
          <span class="price-was">${usd(d.was)}</span>
          <span class="discount-pill">${off}% OFF</span>
        </div>

        <div class="savings-label">You save ${usd(save)} on MSRP</div>

        <div class="verdict-box">
          ${escape(d.verdict)}
        </div>

        ${competitorsHtml ? `<div class="competitors-row">${competitorsHtml}</div>` : ''}
      </div>

      <div class="card-actions">
        <a href="#/deal/${encodeURIComponent(d.id)}" class="btn-detail">View Analysis</a>
        <a href="${escape(d.url)}" class="btn-store" target="_blank" rel="noopener">Go to Store &rarr;</a>
      </div>
    </article>
  `;
}

export function dealList(deals, state, totalCount) {
  const cardsHtml =
    deals.length > 0
      ? deals.map(dealCard).join('')
      : `<div style="grid-column: 1/-1; padding: 48px 24px; text-align: center; background: var(--bg-card); border-radius: var(--radius-md);">
          <h3>No deals match your search criteria.</h3>
          <p style="color:var(--text-muted); margin-top:8px;">Try clearing filters or search terms.</p>
        </div>`;

  return `
    ${filterBar(deals, state)}

    <div class="results-meta">
      <div>Showing <b>${deals.length}</b> of ${totalCount} verified deals</div>
      <div>Real-time price audit active</div>
    </div>

    <div class="deals-grid" id="deals-grid">
      ${cardsHtml}
    </div>
  `;
}

export function dealDetail(d) {
  const off = percentOff(d);
  const save = savingsAmount(d);
  const signalClass = d.signal.toLowerCase().replace(/\s+/g, '-');

  const competitorsRows = (d.competitorPrices || [])
    .map(
      (c) => `
      <div class="proof-item">
        <span>${escape(c.store)}</span>
        <strong>${usd(c.price)}</strong>
      </div>
    `,
    )
    .join('');

  return `
    <div class="detail-view">
      <a href="#/" class="back-link">&larr; Back to all Black Friday deals</a>

      <header class="detail-header">
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:12px;">
          <span class="store-badge">${escape(d.store)}</span>
          <span class="signal-pill ${signalClass}">${escape(d.signal)}</span>
        </div>

        <h1 class="detail-title">${escape(d.title)}</h1>

        <div style="color:var(--text-muted); font-size:13px;">
          Category: <strong>${escape(d.category)}</strong> &bull; Brand: <strong>${escape(d.brand)}</strong> &bull; Deal Score: <strong style="color:var(--emerald);">${d.dealScore}/100</strong>
        </div>
      </header>

      <div class="detail-pricing-grid">
        <div class="metric-panel">
          <div class="label">Black Friday Sale Price</div>
          <div class="val" style="color:var(--emerald);">${usd(d.price)}</div>
        </div>
        <div class="metric-panel">
          <div class="label">Verified Usual Street Price</div>
          <div class="val" style="text-decoration:line-through; color:var(--text-dim);">${usd(d.was)}</div>
        </div>
        <div class="metric-panel">
          <div class="label">Instant Savings</div>
          <div class="val" style="color:var(--rose);">${off}% OFF (${usd(save)})</div>
        </div>
        <div class="metric-panel">
          <div class="label">Deal Authenticity Rating</div>
          <div class="val" style="color:var(--cyan);">${escape(d.signal)}</div>
        </div>
      </div>

      <section class="detail-section">
        <h2>Deal Integrity & Historical Price Analysis</h2>
        <div class="verdict-box" style="font-size:14px; padding:16px;">
          <p>${escape(d.verdict)}</p>
        </div>
      </section>

      ${
        d.coupon
          ? `
        <div class="coupon-box">
          <span style="font-size:20px;">&#127873;</span>
          <div>
            <strong>Promotion Condition:</strong> ${escape(d.coupon)}
          </div>
        </div>
      `
          : ''
      }

      <section class="detail-section">
        <h2>Retailer Price Comparison</h2>
        <div class="proof-list">
          <div class="proof-item" style="border-color:var(--emerald);">
            <span>${escape(d.store)} (Current Deal)</span>
            <strong style="color:var(--emerald);">${usd(d.price)} (Lowest)</strong>
          </div>
          ${competitorsRows}
        </div>
      </section>

      <section class="detail-section">
        <h2>Verification Audit Trail</h2>
        <div class="proof-list">
          <div class="proof-item">
            <span>Last Timestamp Checked</span>
            <strong>${day(d.checked)}</strong>
          </div>
          <div class="proof-item">
            <span>Primary Verification Source</span>
            <strong>${escape(d.source)}</strong>
          </div>
          <div class="proof-item">
            <span>Direct Product Store URL</span>
            <strong style="word-break:break-all; font-size:12px;"><a href="${escape(d.url)}" target="_blank" rel="noopener" style="color:var(--cyan);">${escape(d.url)}</a></strong>
          </div>
        </div>
      </section>

      <div class="store-cta-wrap">
        <a href="${escape(d.url)}" class="btn-buy-primary" target="_blank" rel="noopener">
          Claim Deal at ${escape(d.store)} for ${usd(d.price)} &rarr;
        </a>
        <a href="#/" class="btn-detail">Browse More Deals</a>
      </div>
    </div>
  `;
}

export function missing() {
  return `
    <div style="text-align:center; padding:64px 20px; background:var(--bg-card); border-radius:var(--radius-lg);">
      <h1>Deal Not Found</h1>
      <p style="color:var(--text-muted); margin: 12px 0 24px;">The requested product deal may have expired or changed address.</p>
      <a href="#/" class="btn-detail" style="display:inline-block; padding:10px 20px;">&larr; Return to All Deals</a>
    </div>
  `;
}
