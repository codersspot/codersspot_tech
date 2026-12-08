import { renderHome } from './pages/home.js';
import { renderAbout } from './pages/about.js';
import { renderServices, bindServicesEvents } from './pages/services.js';
import { renderProjects, bindProjectsEvents } from './pages/projects.js';
import { renderProjectDetail } from './pages/project-detail.js';
import { renderBlogs } from './pages/blogs.js';
import { renderBlogDetail } from './pages/blog-detail.js';
import { renderContact, bindContactEvents } from './pages/contact.js';
import { initModal, closeModal } from './modal.js';
import { ALL_SERVICES } from './data.js';

const ROUTES = {
  home: {
    title: 'CodersSpot Tech — Digital Marketing, Content & Engineering Studio',
    render: renderHome
  },
  about: {
    title: 'About — CodersSpot Tech',
    render: renderAbout
  },
  services: {
    title: 'Services — CodersSpot Tech',
    render: renderServices,
    bind: bindServicesEvents
  },
  projects: {
    title: 'Projects — CodersSpot Tech',
    render: renderProjects,
    bind: bindProjectsEvents
  },
  blogs: {
    title: 'Blogs — CodersSpot Tech',
    render: renderBlogs
  },
  contact: {
    title: 'Contact — CodersSpot Tech',
    render: renderContact,
    bind: bindContactEvents
  }
};

function parsePath() {
  const clean = window.location.pathname.replace(/^\/+|\/+$/g, '');
  const parts = clean.split('/').filter(Boolean);
  const first = (parts[0] || '').toLowerCase();

  if (!first || first === 'home') {
    return { routeKey: 'home', navKey: 'home', param: null };
  }
  if (first === 'projects' && parts[1]) {
    return { routeKey: 'project-detail', navKey: 'projects', param: decodeURIComponent(parts[1]) };
  }
  if (first === 'blogs' && parts[1]) {
    return { routeKey: 'blog-detail', navKey: 'blogs', param: decodeURIComponent(parts[1]) };
  }
  if (ROUTES[first]) {
    return { routeKey: first, navKey: first, param: null };
  }
  return { routeKey: 'home', navKey: 'home', param: null };
}

function navigateTo(url) {
  history.pushState(null, '', url);
  renderRoute();
}

function updateActiveNav(route) {
  document.querySelectorAll('[data-route]').forEach((link) => {
    if (link.dataset.route === route) {
      link.classList.add('active');
      link.setAttribute('aria-current', 'page');
    } else {
      link.classList.remove('active');
      link.removeAttribute('aria-current');
    }
  });
}

function closeMobileMenu() {
  const toggle = document.getElementById('menu-toggle');
  const mobileNav = document.getElementById('nav-mobile');
  if (!toggle || !mobileNav) return;
  toggle.classList.remove('open');
  toggle.setAttribute('aria-expanded', 'false');
  mobileNav.classList.remove('open');
  mobileNav.setAttribute('aria-hidden', 'true');
}

function closeNavDropdown() {
  const btn = document.getElementById('nav-services-btn');
  const menu = document.getElementById('nav-services-menu');
  if (!btn || !menu) return;
  menu.classList.remove('open');
  btn.setAttribute('aria-expanded', 'false');
}

async function renderRoute() {
  const { routeKey, navKey, param } = parsePath();
  const app = document.getElementById('app');
  if (!app) return;

  closeModal();
  closeMobileMenu();
  closeNavDropdown();

  if (routeKey === 'project-detail') {
    app.innerHTML = await renderProjectDetail(param);
    updateActiveNav(navKey);
  } else if (routeKey === 'blog-detail') {
    app.innerHTML = await renderBlogDetail(param);
    updateActiveNav(navKey);
  } else {
    const route = ROUTES[routeKey];
    if (!route) return;
    document.title = route.title;
    app.innerHTML = await route.render();
    updateActiveNav(navKey);
    if (typeof route.bind === 'function') {
      route.bind();
    }
  }

  window.scrollTo({ top: 0, behavior: 'instant' });
}

function initNavServicesDropdown() {
  const wrap = document.getElementById('nav-services-dropdown');
  const btn = document.getElementById('nav-services-btn');
  const menu = document.getElementById('nav-services-menu');
  if (!wrap || !btn || !menu) return;

  menu.innerHTML =
    ALL_SERVICES.map(
      (s) => `
      <a href="/services?item=${s.id}" class="nav-dropdown-item" role="menuitem">
        <span class="nav-dropdown-item-cat">${s.index}</span>
        <span class="nav-dropdown-item-title">${s.title}</span>
      </a>
    `
    ).join('') +
    `<a href="/services" class="nav-dropdown-all" role="menuitem">View All Services &rarr;</a>`;

  btn.addEventListener('click', (e) => {
    e.stopPropagation();
    const isOpen = menu.classList.toggle('open');
    btn.setAttribute('aria-expanded', String(isOpen));
  });

  document.addEventListener('click', (e) => {
    if (!wrap.contains(e.target)) {
      closeNavDropdown();
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeNavDropdown();
    }
  });
}

function initHeaderAndMenu() {
  const header = document.getElementById('site-header');
  const toggle = document.getElementById('menu-toggle');
  const mobileNav = document.getElementById('nav-mobile');

  initNavServicesDropdown();

  window.addEventListener('scroll', () => {
    if (!header) return;
    header.classList.toggle('scrolled', window.scrollY > 12);
  });

  if (toggle && mobileNav) {
    toggle.addEventListener('click', () => {
      const isOpen = mobileNav.classList.toggle('open');
      toggle.classList.toggle('open', isOpen);
      toggle.setAttribute('aria-expanded', String(isOpen));
      mobileNav.setAttribute('aria-hidden', String(!isOpen));
    });
  }

  const yearEl = document.getElementById('footer-year');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
}

function initSpaLinks() {
  document.addEventListener('click', (e) => {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) {
      return;
    }
    const anchor = e.target.closest('a[href]');
    if (!anchor) return;
    if (anchor.target && anchor.target !== '_self') return;
    if (anchor.hasAttribute('download')) return;

    const href = anchor.getAttribute('href') || '';
    if (!href.startsWith('/') || href.startsWith('/admin')) return;

    e.preventDefault();
    if (href !== window.location.pathname + window.location.search) {
      navigateTo(href);
    } else {
      closeModal();
      closeMobileMenu();
      closeNavDropdown();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  });
}

document.addEventListener('DOMContentLoaded', () => {
  // Clean up any leftover hash routes from older cached visits
  if (window.location.hash && window.location.hash.startsWith('#/')) {
    history.replaceState(null, '', window.location.pathname + window.location.search);
  }

  initModal();
  initHeaderAndMenu();
  initSpaLinks();

  renderRoute();
  window.addEventListener('popstate', renderRoute);
});
