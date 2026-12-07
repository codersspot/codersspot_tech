import { getProjects } from '../content.js';
import { openModal } from '../modal.js';

const CATEGORIES = [
  'All',
  'Content Creation',
  'Web Development',
  'App Development',
  'Marketing Consultancy'
];

export async function renderProjects() {
  const projects = await getProjects();
  return `
    <div class="page-enter">
      <section class="section">
        <div class="container">
          <span class="eyebrow">01 / SELECTED PORTFOLIO</span>
          <h1 class="section-title" style="max-width:760px;">
            Proof in <span class="text-orange">pixels, motion</span> &amp; pipeline.
          </h1>
          <p class="section-lead" style="margin-bottom:40px;">
            Explore how our video editors, designers, engineers, and growth consultants ship measurable outcomes.
          </p>

          <!-- Clean typographic filter tabs (no pills, no badges, no borders) -->
          <div class="service-tabs" role="tablist" aria-label="Filter projects by discipline">
            ${CATEGORIES.map(
              (cat, idx) => `
              <button
                class="tab-btn ${idx === 0 ? 'active' : ''}"
                data-project-filter="${cat}"
                role="tab"
                aria-selected="${idx === 0 ? 'true' : 'false'}"
              >
                ${cat}
              </button>
            `
            ).join('')}
          </div>

          <div class="cards-grid-3" id="projects-grid">
            ${renderProjectCards(projects)}
          </div>
        </div>
      </section>

      <section class="section-tight">
        <div class="container">
          <div class="cta-band">
            <div>
              <h2>Have an ambitious launch coming up?</h2>
              <p>Let us turn your next product, campaign, or rebrand into our next flagship case study.</p>
            </div>
            <a href="#/contact" class="btn btn-white">Start Your Project &rarr;</a>
          </div>
        </div>
      </section>
    </div>
  `;
}

function renderProjectCards(list) {
  return list
    .map(
      (p) => `
    <article class="surface-card">
      <div>
        <div class="visual-thumb ${p.theme}">
          <span class="visual-thumb-label">${p.metric}</span>
        </div>
        <p class="card-index">${p.index}</p>
        <h3 class="card-title">${p.title}</h3>
        <p class="card-text">${p.summary}</p>
      </div>
      <button class="link-sky" data-project-detail="${p.id}" style="background:transparent; cursor:pointer; padding:0;">
        Read Case Study &rarr;
      </button>
    </article>
  `
    )
    .join('');
}

function attachProjectModalListeners(projects) {
  document.querySelectorAll('[data-project-detail]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const proj = projects.find((p) => p.id === btn.dataset.projectDetail);
      if (!proj) return;
      openModal(`
        <p class="card-index">${proj.index}</p>
        <h2 id="modal-title" style="font-size:2rem; margin-bottom:10px;">${proj.title}</h2>
        <p class="meta-line">Client: ${proj.client} &bull; Result: <strong class="text-orange">${proj.metric}</strong></p>
        <div class="visual-thumb ${proj.theme}" style="margin:24px 0;">
          <span class="visual-thumb-label">${proj.category}</span>
        </div>
        <div class="modal-article-body">
          <h4 style="margin-bottom:8px;">The Challenge</h4>
          <p>${proj.challenge}</p>
          <h4 style="margin-bottom:8px;">Our Solution</h4>
          <p>${proj.solution}</p>
        </div>
        <div style="margin-top:28px;">
          <a href="#/contact" class="btn btn-primary" onclick="document.getElementById('modal-close').click()">Build Something Similar &rarr;</a>
        </div>
      `);
    });
  });
}

export async function bindProjectsEvents() {
  const projects = await getProjects();
  const filters = document.querySelectorAll('[data-project-filter]');
  const grid = document.getElementById('projects-grid');
  if (!grid) return;

  attachProjectModalListeners(projects);

  filters.forEach((btn) => {
    btn.addEventListener('click', () => {
      const cat = btn.dataset.projectFilter;
      filters.forEach((f) => {
        f.classList.remove('active');
        f.setAttribute('aria-selected', 'false');
      });
      btn.classList.add('active');
      btn.setAttribute('aria-selected', 'true');

      const filtered = cat === 'All' ? projects : projects.filter((p) => p.category === cat);
      grid.innerHTML = renderProjectCards(filtered);
      attachProjectModalListeners(projects);
    });
  });
}
