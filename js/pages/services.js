import { SERVICES, ALL_SERVICES } from '../data.js';

function getSelectedServiceFromHash() {
  const query = window.location.hash.split('?')[1] || '';
  const params = new URLSearchParams(query);
  const itemId = params.get('item');
  return ALL_SERVICES.find((s) => s.id === itemId) || ALL_SERVICES[0];
}

export function renderServices() {
  const active = getSelectedServiceFromHash();

  return `
    <div class="page-enter">
      <section class="section">
        <div class="container">
          <span class="eyebrow">01 / CAPABILITIES</span>
          <h1 class="section-title" style="max-width:780px;">
            Everything you need to <span class="text-orange">create, build</span> &amp; scale online.
          </h1>
          <p class="section-lead" style="margin-bottom:36px;">
            Choose any service from the dropdown below to inspect deliverables, or combine multiple disciplines into a full-stack growth retainer.
          </p>

          <!-- Borderless Dropdown Button for all services we offer -->
          <div class="service-dropdown-wrap" id="service-dropdown-wrap">
            <button
              type="button"
              class="service-dropdown-btn"
              id="service-dropdown-btn"
              aria-haspopup="listbox"
              aria-expanded="false"
            >
              <span id="service-dropdown-label">All Services: ${active.title}</span>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true">
                <polyline points="6 9 12 15 18 9"></polyline>
              </svg>
            </button>

            <div
              class="service-dropdown-menu"
              id="service-dropdown-menu"
              role="listbox"
              aria-label="All services we offer"
            >
              ${ALL_SERVICES.map(
                (s) => `
                <button
                  type="button"
                  class="service-dropdown-item ${s.id === active.id ? 'active' : ''}"
                  role="option"
                  aria-selected="${s.id === active.id ? 'true' : 'false'}"
                  data-service-option="${s.id}"
                >
                  <span class="service-dropdown-item-cat">${s.index}</span>
                  <span class="service-dropdown-item-title">${s.title}</span>
                </button>
              `
              ).join('')}
            </div>
          </div>

          <div class="service-spotlight" id="service-spotlight">
            ${renderSpotlightInner(active)}
          </div>
        </div>
      </section>

      <!-- Full Capability Grid -->
      <section class="section-tight">
        <div class="container">
          <span class="eyebrow eyebrow-orange">02 / FULL SPECTRUM</span>
          <h2 class="section-title" style="margin-bottom:40px;">Specialized pods for every stage of growth.</h2>

          <div class="cards-grid-2">
            ${SERVICES.map(
              (s) => `
              <article class="surface-card">
                <div>
                  <p class="card-index">${s.index}</p>
                  <h3 class="card-title">${s.title}</h3>
                  <p class="card-text">${s.fullDesc}</p>
                  <ul class="card-list">
                    ${s.deliverables.map((d) => `<li>${d}</li>`).join('')}
                  </ul>
                </div>
                <a href="#/contact" class="link-sky">Request a Proposal &rarr;</a>
              </article>
            `
            ).join('')}
          </div>
        </div>
      </section>
    </div>
  `;
}

function renderSpotlightInner(service) {
  return `
    <div>
      <p class="card-index">${service.index}</p>
      <h2 style="font-size:2.1rem; margin-bottom:16px;">${service.title}</h2>
      <p style="color:var(--text-secondary); font-size:1.05rem; margin-bottom:28px;">
        ${service.fullDesc}
      </p>
      <a href="#/contact" class="btn btn-primary">Book This Service &rarr;</a>
    </div>
    <div class="service-deliverables">
      <h4>Included Deliverables</h4>
      ${service.deliverables.map((item) => `<div class="deliverable-item">${item}</div>`).join('')}
    </div>
  `;
}

export function bindServicesEvents() {
  const wrap = document.getElementById('service-dropdown-wrap');
  const btn = document.getElementById('service-dropdown-btn');
  const menu = document.getElementById('service-dropdown-menu');
  const label = document.getElementById('service-dropdown-label');
  const spotlight = document.getElementById('service-spotlight');
  if (!wrap || !btn || !menu || !label || !spotlight) return;

  const closeMenu = () => {
    menu.classList.remove('open');
    btn.setAttribute('aria-expanded', 'false');
  };

  btn.addEventListener('click', (e) => {
    e.stopPropagation();
    const isOpen = menu.classList.toggle('open');
    btn.setAttribute('aria-expanded', String(isOpen));
  });

  const options = menu.querySelectorAll('[data-service-option]');
  options.forEach((opt) => {
    opt.addEventListener('click', () => {
      const target = ALL_SERVICES.find((s) => s.id === opt.dataset.serviceOption);
      if (!target) return;

      options.forEach((o) => {
        o.classList.remove('active');
        o.setAttribute('aria-selected', 'false');
      });
      opt.classList.add('active');
      opt.setAttribute('aria-selected', 'true');

      label.textContent = `All Services: ${target.title}`;
      spotlight.innerHTML = renderSpotlightInner(target);
      closeMenu();
    });
  });

  document.addEventListener('click', (e) => {
    if (!wrap.contains(e.target)) {
      closeMenu();
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeMenu();
    }
  });
}
