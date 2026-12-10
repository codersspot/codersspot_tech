import { parseFrontmatter, markdownToHtml } from './markdown.js';

let projectsCache = null;
let blogsCache = null;

async function fetchJsonItems(url) {
  const res = await fetch(url, { cache: 'no-cache' });
  if (!res.ok) {
    throw new Error(`Failed to load ${url} (${res.status})`);
  }
  const data = await res.json();
  return Array.isArray(data.items) ? data.items : [];
}

export function normalizeId(val) {
  return String(val || '')
    .trim()
    .toLowerCase()
    .replace(/\s+/g, '-');
}

export async function getProjects() {
  if (!projectsCache) {
    try {
      const rawItems = await fetchJsonItems('/data/projects.json');
      projectsCache = rawItems.map((item) => ({
        ...item,
        id: normalizeId(item.id || item.title)
      }));
    } catch (err) {
      console.error(err);
      return [];
    }
  }
  return projectsCache;
}

export async function getBlogs() {
  if (!blogsCache) {
    try {
      const filenames = await fetchJsonItems('/data/blogs.json');
      const posts = await Promise.all(
        filenames.map(async (file) => {
          try {
            const res = await fetch(`/content/blogs/${file}`, { cache: 'no-cache' });
            if (!res.ok) return null;
            const raw = await res.text();
            const { meta, body } = parseFrontmatter(raw);
            return {
              id: normalizeId(meta.id || file.replace(/\.md$/i, '')),
              category: meta.category || 'Insights',
              date: meta.date || '',
              readTime: meta.readTime || '4 min read',
              banner: meta.banner || '',
              theme: meta.theme || 'theme-orange',
              index: meta.index || '01 / JOURNAL',
              title: meta.title || file,
              excerpt: meta.excerpt || '',
              html: markdownToHtml(body)
            };
          } catch {
            return null;
          }
        })
      );
      blogsCache = posts.filter(Boolean);
    } catch (err) {
      console.error(err);
      return [];
    }
  }
  return blogsCache;
}

export function renderBannerThumb(item, label, styleAttr = '') {
  const safeStyle = styleAttr ? ` style="${styleAttr}"` : '';
  if (item && item.banner) {
    const safeSrc = item.banner.replace(/"/g, '&quot;');
    const safeAlt = (item.title || label || 'Banner').replace(/"/g, '&quot;');
    return `
      <div class="visual-thumb has-banner"${safeStyle}>
        <img src="${safeSrc}" alt="${safeAlt}" class="visual-thumb-img" loading="lazy" />
        <span class="visual-thumb-label">${label}</span>
      </div>
    `;
  }

  const fallbackTheme = (item && item.theme) || 'theme-orange';
  return `
    <div class="visual-thumb ${fallbackTheme}"${safeStyle}>
      <span class="visual-thumb-label">${label}</span>
    </div>
  `;
}
