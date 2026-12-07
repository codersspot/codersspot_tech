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

export async function getProjects() {
  if (!projectsCache) {
    projectsCache = await fetchJsonItems('./data/projects.json');
  }
  return projectsCache;
}

export async function getBlogs() {
  if (!blogsCache) {
    const filenames = await fetchJsonItems('./data/blogs.json');
    const posts = await Promise.all(
      filenames.map(async (file) => {
        const res = await fetch(`./content/blogs/${file}`, { cache: 'no-cache' });
        if (!res.ok) {
          throw new Error(`Failed to load blog ${file} (${res.status})`);
        }
        const raw = await res.text();
        const { meta, body } = parseFrontmatter(raw);
        return {
          id: meta.id || file.replace(/\.md$/i, ''),
          category: meta.category || 'Insights',
          date: meta.date || '',
          readTime: meta.readTime || '4 min read',
          theme: meta.theme || 'theme-orange',
          index: meta.index || '01 / JOURNAL',
          title: meta.title || file,
          excerpt: meta.excerpt || '',
          html: markdownToHtml(body)
        };
      })
    );
    blogsCache = posts;
  }
  return blogsCache;
}
