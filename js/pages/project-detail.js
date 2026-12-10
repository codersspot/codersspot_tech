import { getProjects, renderBannerThumb, normalizeId } from '../content.js';

export async function renderProjectDetail(id) {
  const projects = await getProjects();
  const targetId = normalizeId(id);
  const proj = projects.find((p) => p.id === targetId);

  if (!proj) {
    return `
      <div class="page-enter">
        <section class="section">
          <div class="container">
            <a href="/projects" class="link-sky" style="margin-bottom:28px;">&larr; Back to All Projects</a>
            <h1 class="section-title">Project not found.</h1>
            <p class="section-lead">The case study you requested may have been moved or removed.</p>
          </div>
        </section>
      </div>
    `;
  }

  document.title = `${proj.title} — CodersSpot Tech`;

  return `
    <div class="page-enter">
      <section class="section">
        <div class="container">
          <a href="/projects" class="link-sky" style="margin-bottom:28px;">&larr; Back to All Projects</a>

          <p class="eyebrow">${proj.index}</p>
          <h1 class="section-title" style="max-width:860px;">${proj.title}</h1>
          <p class="meta-line" style="font-size:1rem; margin-bottom:36px;">
            Client: <strong style="color:var(--text-main);">${proj.client || 'CodersSpot'}</strong> &bull;
            Discipline: ${proj.category || 'Digital'}
            ${proj.metric ? `&bull; Outcome: <strong class="text-orange">${proj.metric}</strong>` : ''}
          </p>

          ${renderBannerThumb(proj, proj.metric || proj.category || '', 'height:280px; margin-bottom:48px;')}

          <div class="split-layout">
            <div class="surface-card">
              <div>
                <p class="card-index">01 / THE CHALLENGE</p>
                <h2 class="card-title">Where the brand started</h2>
                <p class="card-text" style="margin-bottom:0;">${proj.challenge}</p>
              </div>
            </div>

            <div class="surface-card">
              <div>
                <p class="card-index">02 / OUR SOLUTION</p>
                <h2 class="card-title">How we engineered growth</h2>
                <p class="card-text" style="margin-bottom:0;">${proj.solution}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section class="section-tight">
        <div class="container">
          <div class="cta-band">
            <div>
              <h2>Want similar results for your brand?</h2>
              <p>Tell us about your upcoming launch and we will map out the creative, web, or growth system.</p>
            </div>
            <a href="/contact" class="btn btn-white">Start a Similar Project &rarr;</a>
          </div>
        </div>
      </section>
    </div>
  `;
}
