import { SERVICES } from '../data.js';
import { getProjects, getBlogs } from '../content.js';
import { openModal } from '../modal.js';

export async function renderHome() {
  const [projects, blogs] = await Promise.all([getProjects(), getBlogs()]);
  return `
    <div class="page-enter">
      <!-- Hero Section -->
      <section class="hero">
        <div class="container hero-grid">
          <div>
            <span class="eyebrow">00 / DIGITAL MARKETING &amp; PRODUCT STUDIO</span>
            <h1 class="hero-title">
              We craft <span class="text-orange">content, code</span> &amp; growth systems for the future.
            </h1>
            <p class="hero-subtitle">
              From viral video editing, graphic design, and iconic logos to custom web apps, mobile platforms, and marketing consultancy — everything your brand needs to dominate under one roof.
            </p>
            <div class="hero-actions">
              <a href="/contact" class="btn btn-primary">Launch Your Project &rarr;</a>
              <a href="/services" class="btn btn-secondary">Explore Capabilities</a>
            </div>
          </div>

          <aside class="hero-panel" aria-label="Studio Impact">
            <p class="hero-panel-kicker">Full-Stack Growth Architecture</p>
            <p class="hero-panel-stat">3.4&times;</p>
            <p class="hero-panel-desc">
              Average conversion lift when unified creative production, fast web engineering, and paid consultancy work together.
            </p>
            <ul class="hero-panel-list">
              <li>Video Editing, Graphic &amp; Logo Design</li>
              <li>Web &amp; Mobile App Development</li>
              <li>Data-Driven Marketing Consultancy</li>
            </ul>
          </aside>
        </div>
      </section>

      <!-- Metrics Strip -->
      <section class="metrics-band" aria-label="Key Metrics">
        <div class="container metrics-grid">
          <div>
            <p class="metric-value">140+</p>
            <p class="metric-label">Brands &amp; Digital Launches</p>
          </div>
          <div>
            <p class="metric-value">28M+</p>
            <p class="metric-label">Organic &amp; Paid Video Views</p>
          </div>
          <div>
            <p class="metric-value">99.2%</p>
            <p class="metric-label">Avg. Lighthouse Speed Score</p>
          </div>
          <div>
            <p class="metric-value">4.1&times;</p>
            <p class="metric-label">Median Client Campaign ROAS</p>
          </div>
        </div>
      </section>

      <!-- Core Services Overview -->
      <section class="section">
        <div class="container">
          <span class="eyebrow eyebrow-orange">01 / WHAT WE DO</span>
          <h2 class="section-title">Creative precision meets engineering velocity.</h2>
          <p class="section-lead" style="margin-bottom: 48px;">
            Stop splitting your brand across disconnected freelancers. We unite storytelling, software, and strategy into one cohesive growth engine.
          </p>

          <div class="cards-grid-2">
            ${SERVICES.map(
              (s) => `
              <article class="surface-card">
                <div>
                  <p class="card-index">${s.index}</p>
                  <h3 class="card-title">${s.title}</h3>
                  <p class="card-text">${s.shortDesc}</p>
                  <ul class="card-list">
                    ${s.deliverables.slice(0, 3).map((d) => `<li>${d}</li>`).join('')}
                  </ul>
                </div>
                <a href="/services" class="link-sky">Explore ${s.title.split('&')[0].trim()} &rarr;</a>
              </article>
            `
            ).join('')}
          </div>
        </div>
      </section>

      <!-- Selected Projects Preview -->
      <section class="section-tight">
        <div class="container">
          <div style="display:flex; justify-content:space-between; align-items:flex-end; flex-wrap:wrap; gap:20px; margin-bottom:44px;">
            <div>
              <span class="eyebrow">02 / SELECTED WORK</span>
              <h2 class="section-title" style="margin-bottom:0;">Engineered for measurable impact.</h2>
            </div>
            <a href="/projects" class="link-sky">View All Projects &rarr;</a>
          </div>

          <div class="cards-grid-3">
            ${projects.slice(0, 3)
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
                <button class="link-sky" data-open-project="${p.id}" style="background:transparent; cursor:pointer; padding:0;">
                  Read Case Study &rarr;
                </button>
              </article>
            `
              )
              .join('')}
          </div>
        </div>
      </section>

      <!-- Latest Insights Preview -->
      <section class="section">
        <div class="container">
          <div style="display:flex; justify-content:space-between; align-items:flex-end; flex-wrap:wrap; gap:20px; margin-bottom:44px;">
            <div>
              <span class="eyebrow eyebrow-orange">03 / STUDIO JOURNAL</span>
              <h2 class="section-title" style="margin-bottom:0;">Ideas on design, video &amp; growth.</h2>
            </div>
            <a href="/blogs" class="link-sky">Read All Articles &rarr;</a>
          </div>

          ${
            blogs.length
              ? `<div class="cards-grid-3">
            ${blogs
              .slice(0, 3)
              .map(
                (b) => `
              <article class="surface-card">
                <div>
                  <p class="card-index">${b.index}</p>
                  <p class="meta-line">${b.date} &bull; ${b.readTime}</p>
                  <h3 class="card-title">${b.title}</h3>
                  <p class="card-text">${b.excerpt}</p>
                </div>
                <button class="link-sky" data-open-blog="${b.id}" style="background:transparent; cursor:pointer; padding:0;">
                  Read Article &rarr;
                </button>
              </article>
            `
              )
              .join('')}
          </div>`
              : `<div class="surface-card" style="max-width:560px;">
                  <p class="card-index">03 / STUDIO JOURNAL</p>
                  <h3 class="card-title">Journal articles coming soon.</h3>
                  <p class="card-text" style="margin-bottom:0;">
                    Publish your first Markdown post from Pages CMS and it will appear here automatically.
                  </p>
                </div>`
          }
        </div>
      </section>

      <!-- Royal Orange CTA Band -->
      <section class="section-tight">
        <div class="container">
          <div class="cta-band">
            <div>
              <h2>Ready to scale your brand?</h2>
              <p>
                Whether you need a high-converting landing page, a full mobile app, scroll-stopping video edits, or a growth roadmap — let us build it together.
              </p>
            </div>
            <a href="/contact" class="btn btn-white">Start a Conversation &rarr;</a>
          </div>
        </div>
      </section>
    </div>
  `;
}

export async function bindHomeEvents() {
  const [projects, blogs] = await Promise.all([getProjects(), getBlogs()]);
  document.querySelectorAll('[data-open-project]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const proj = projects.find((p) => p.id === btn.dataset.openProject);
      if (!proj) return;
      openModal(`
        <p class="card-index">${proj.index}</p>
        <h2 id="modal-title" style="font-size:2rem; margin-bottom:10px;">${proj.title}</h2>
        <p class="meta-line">Client: ${proj.client} &bull; Outcome: <strong class="text-orange">${proj.metric}</strong></p>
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
          <a href="/contact" class="btn btn-primary" onclick="document.getElementById('modal-close').click()">Start a Similar Project &rarr;</a>
        </div>
      `);
    });
  });

  document.querySelectorAll('[data-open-blog]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const post = blogs.find((b) => b.id === btn.dataset.openBlog);
      if (!post) return;
      openModal(`
        <p class="card-index">${post.index}</p>
        <p class="meta-line">${post.date} &bull; ${post.readTime}</p>
        <h2 id="modal-title" style="font-size:2rem; margin-bottom:24px;">${post.title}</h2>
        <div class="modal-article-body">
          ${post.html}
        </div>
      `);
    });
  });
}
