import { getBlogs } from '../content.js';
import { openModal } from '../modal.js';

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
                <button class="link-sky" data-blog-read="${b.id}" style="background:transparent; cursor:pointer; padding:0;">
                  Read Full Article &rarr;
                </button>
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

export async function bindBlogsEvents() {
  const blogs = await getBlogs();
  document.querySelectorAll('[data-blog-read]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const post = blogs.find((b) => b.id === btn.dataset.blogRead);
      if (!post) return;
      openModal(`
        <p class="card-index">${post.index}</p>
        <p class="meta-line">${post.date} &bull; ${post.readTime}</p>
        <h2 id="modal-title" style="font-size:2rem; margin-bottom:24px;">${post.title}</h2>
        <div class="modal-article-body">
          ${post.html}
        </div>
        <div style="margin-top:32px; padding-top:24px; background:var(--bg-muted); padding:24px;">
          <p style="font-weight:600; margin-bottom:8px;">Need help applying this to your brand?</p>
          <a href="/contact" class="link-sky" onclick="document.getElementById('modal-close').click()">Talk to Our Team &rarr;</a>
        </div>
      `);
    });
  });
}
