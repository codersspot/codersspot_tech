import { getBlogs } from '../content.js';

export async function renderBlogs() {
  const blogs = await getBlogs();
  return `
    <div class="page-enter">
      <section class="section">
        <div class="container">
          <span class="eyebrow eyebrow-orange">01 / STUDIO JOURNAL</span>
          <h1 class="section-title" style="max-width:760px;">
            Playbooks on <span class="text-orange">content, design</span> &amp; growth engineering.
          </h1>
          <p class="section-lead" style="margin-bottom:48px;">
            Field notes from our creative directors, frontend architects, and marketing strategists.
          </p>

          ${
            blogs.length
              ? `<div class="cards-grid-3">
            ${blogs
              .map(
                (b) => `
              <article class="surface-card">
                <div>
                  <div class="visual-thumb ${b.theme}">
                    <span class="visual-thumb-label">${b.category}</span>
                  </div>
                  <p class="card-index">${b.index}</p>
                  <p class="meta-line">${b.date} &bull; ${b.readTime}</p>
                  <h2 class="card-title" style="font-size:1.35rem;">${b.title}</h2>
                  <p class="card-text">${b.excerpt}</p>
                </div>
                <a href="/blogs/${b.id}" class="link-sky">
                  Read Full Article &rarr;
                </a>
              </article>
            `
              )
              .join('')}
          </div>`
              : `<div class="surface-card" style="max-width:560px;">
                  <p class="card-index">00 / STUDIO JOURNAL</p>
                  <h2 class="card-title">No articles published yet.</h2>
                  <p class="card-text" style="margin-bottom:0;">
                    New playbooks on design, video editing, web engineering, and growth are on the way.
                  </p>
                </div>`
          }
        </div>
      </section>
    </div>
  `;
}
