import { getProjects } from '../content.js';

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
            <a href="/contact" class="btn btn-white">Start Your Project &rarr;</a>
          </div>
        </div>
      </section>
    </div>
  `;
}

function renderProjectCards(list) {
  if (!list.length) {
    return `
      <div class="surface-card" style="grid-column: 1 / -1; max-width: 560px;">
        <p class="card-index">00 / PORTFOLIO</p>
        <h2 class="card-title">No projects published yet.</h2>
        <p class="card-text" style="margin-bottom:0;">
          Add your first case study in Pages CMS and it will appear here automatically.
        </p>
      </div>
    `;
  }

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
      <a href="/projects/${p.id}" class="link-sky">
        Read Case Study &rarr;
      </a>
    </article>
  `
    )
    .join('');
}

export async function bindProjectsEvents() {
  const projects = await getProjects();
  const filters = document.querySelectorAll('[data-project-filter]');
  const grid = document.getElementById('projects-grid');
  if (!grid) return;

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
    });
  });
}
