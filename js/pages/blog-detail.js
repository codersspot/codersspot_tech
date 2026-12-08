import { getBlogs } from '../content.js';

export async function renderBlogDetail(id) {
  const blogs = await getBlogs();
  const post = blogs.find((b) => b.id === id);

  if (!post) {
    return `
      <div class="page-enter">
        <section class="section">
          <div class="container">
            <a href="/blogs" class="link-sky" style="margin-bottom:28px;">&larr; Back to All Articles</a>
            <h1 class="section-title">Article not found.</h1>
            <p class="section-lead">This post may have been moved or is not published yet.</p>
          </div>
        </section>
      </div>
    `;
  }

  document.title = `${post.title} — CodersSpot Tech`;

  return `
    <div class="page-enter">
      <section class="section">
        <div class="container" style="max-width:860px;">
          <a href="/blogs" class="link-sky" style="margin-bottom:28px;">&larr; Back to All Articles</a>

          <p class="eyebrow eyebrow-orange">${post.index}</p>
          <p class="meta-line" style="font-size:0.95rem; margin-bottom:14px;">
            ${post.category} &bull; ${post.date} &bull; ${post.readTime}
          </p>
          <h1 class="section-title">${post.title}</h1>
          ${post.excerpt ? `<p class="section-lead" style="margin-bottom:36px;">${post.excerpt}</p>` : ''}

          <div class="visual-thumb ${post.theme}" style="height:240px; margin-bottom:44px;">
            <span class="visual-thumb-label">${post.category}</span>
          </div>

          <article class="surface-card" style="padding:48px;">
            <div class="modal-article-body">
              ${post.html}
            </div>
          </article>

          <div class="cta-band" style="margin-top:48px;">
            <div>
              <h2>Need help applying this?</h2>
              <p>Our creative, engineering, and marketing consultancy pods are ready to help.</p>
            </div>
            <a href="/contact" class="btn btn-white">Talk to Our Team &rarr;</a>
          </div>
        </div>
      </section>
    </div>
  `;
}
