const backdrop = () => document.getElementById('modal-backdrop');
const body = () => document.getElementById('modal-body');

export function openModal(htmlContent) {
  const el = backdrop();
  const content = body();
  if (!el || !content) return;

  content.innerHTML = htmlContent;
  el.classList.add('open');
  el.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}

export function closeModal() {
  const el = backdrop();
  if (!el) return;

  el.classList.remove('open');
  el.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}

export function initModal() {
  const el = backdrop();
  const closeBtn = document.getElementById('modal-close');
  if (!el || !closeBtn) return;

  closeBtn.addEventListener('click', closeModal);
  el.addEventListener('click', (e) => {
    if (e.target === el) closeModal();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && el.classList.contains('open')) {
      closeModal();
    }
  });
}
