// Replace with your free Access Key from https://web3forms.com
const WEB3FORMS_ACCESS_KEY = 'YOUR_WEB3FORMS_ACCESS_KEY';

const SERVICE_OPTIONS = [
  'Content Creation (Video, Graphic, Logo)',
  'Web Development & Landing Page',
  'Mobile App Development',
  'Marketing Consultancy & Growth',
  'Full-Stack Retainer (All Services)'
];

const BUDGET_OPTIONS = [
  'Under $3,000',
  '$3,000 – $10,000',
  '$10,000 – $25,000',
  '$25,000+'
];

function renderThemeSelect({ id, name, placeholder, defaultValue = '', options }) {
  const displayLabel = defaultValue || placeholder;
  const isPlaceholder = !defaultValue;

  return `
    <div class="theme-select" data-theme-select="${id}" data-placeholder="${placeholder}" data-default="${defaultValue}">
      <input type="hidden" id="${id}" name="${name}" value="${defaultValue}" />
      <button
        type="button"
        class="theme-select-trigger ${isPlaceholder ? 'placeholder' : ''}"
        aria-haspopup="listbox"
        aria-expanded="false"
      >
        <span class="theme-select-label">${displayLabel}</span>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true">
          <polyline points="6 9 12 15 18 9"></polyline>
        </svg>
      </button>
      <div class="theme-select-menu" role="listbox">
        ${options
          .map(
            (opt) => `
          <button
            type="button"
            class="theme-select-option ${opt === defaultValue ? 'selected' : ''}"
            role="option"
            aria-selected="${opt === defaultValue ? 'true' : 'false'}"
            data-value="${opt}"
          >
            ${opt}
          </button>
        `
          )
          .join('')}
      </div>
    </div>
  `;
}

export function renderContact() {
  return `
    <div class="page-enter">
      <section class="section">
        <div class="container">
          <span class="eyebrow">01 / START A PROJECT</span>
          <h1 class="section-title" style="max-width:760px;">
            Let us build your next <span class="text-orange">breakthrough</span>.
          </h1>
          <p class="section-lead" style="margin-bottom:48px;">
            Tell us about your goals in video, design, web, mobile, or marketing consultancy. We respond within one business day.
          </p>

          <div class="contact-grid">
            <aside class="contact-info-panel">
              <p class="hero-panel-kicker">Direct Studio Access</p>
              <h3>CodersSpot Tech</h3>
              <p>
                Whether you need a single high-impact landing page or an ongoing creative &amp; engineering pod, we are ready to ship.
              </p>

              <div class="contact-detail">
                <p class="contact-detail-label">Email</p>
                <p class="contact-detail-val">support@codersspot.com</p>
              </div>
              <div class="contact-detail">
                <p class="contact-detail-label">Address</p>
                <p class="contact-detail-val">Mani Cassadona, Kolkata, India</p>
              </div>
              <div class="contact-detail">
                <p class="contact-detail-label">Capabilities</p>
                <p class="contact-detail-val">Content, Video, Logo, Web, Apps &amp; Growth</p>
              </div>
              <div class="contact-detail" style="margin-bottom:0;">
                <p class="contact-detail-label">Availability</p>
                <p class="contact-detail-val">Accepting Q1 / Q2 Partnerships</p>
              </div>
            </aside>

            <div class="contact-form-card">
              <form id="web3forms-contact" novalidate>
                <!-- Web3Forms configuration -->
                <input type="hidden" name="access_key" value="${WEB3FORMS_ACCESS_KEY}" />
                <input type="hidden" name="subject" value="New Project Inquiry — CodersSpot Tech" />
                <input type="hidden" name="from_name" value="CodersSpot Tech SPA" />
                <input type="checkbox" name="botcheck" style="display:none;" tabindex="-1" autocomplete="off" />

                <div class="form-grid">
                  <div class="form-group">
                    <label class="form-label" for="contact-name">Full Name</label>
                    <input
                      class="form-control"
                      id="contact-name"
                      name="name"
                      type="text"
                      placeholder="Alex Rivera"
                      required
                    />
                  </div>

                  <div class="form-group">
                    <label class="form-label" for="contact-email">Work Email</label>
                    <input
                      class="form-control"
                      id="contact-email"
                      name="email"
                      type="email"
                      placeholder="alex@company.com"
                      required
                    />
                  </div>

                  <div class="form-group">
                    <label class="form-label" id="label-contact-service">Primary Service</label>
                    ${renderThemeSelect({
                      id: 'contact-service',
                      name: 'service',
                      placeholder: 'Select a discipline',
                      options: SERVICE_OPTIONS
                    })}
                  </div>

                  <div class="form-group">
                    <label class="form-label" id="label-contact-budget">Estimated Budget</label>
                    ${renderThemeSelect({
                      id: 'contact-budget',
                      name: 'budget',
                      placeholder: 'Select budget range',
                      defaultValue: '$3,000 – $10,000',
                      options: BUDGET_OPTIONS
                    })}
                  </div>

                  <div class="form-group full">
                    <label class="form-label" for="contact-message">Project Brief</label>
                    <textarea
                      class="form-control"
                      id="contact-message"
                      name="message"
                      placeholder="Tell us about your timeline, goals, and what you want to launch..."
                      required
                    ></textarea>
                  </div>
                </div>

                <button type="submit" class="btn btn-primary" id="contact-submit" style="width:100%;">
                  Send Inquiry via Web3Forms &rarr;
                </button>

                <div class="form-status" id="contact-status" role="status" aria-live="polite"></div>
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  `;
}

function initThemeSelects() {
  const selects = document.querySelectorAll('[data-theme-select]');

  const closeAll = (except = null) => {
    selects.forEach((sel) => {
      if (sel === except) return;
      const menu = sel.querySelector('.theme-select-menu');
      const trigger = sel.querySelector('.theme-select-trigger');
      if (menu) menu.classList.remove('open');
      if (trigger) trigger.setAttribute('aria-expanded', 'false');
    });
  };

  selects.forEach((sel) => {
    const input = sel.querySelector('input[type="hidden"]');
    const trigger = sel.querySelector('.theme-select-trigger');
    const label = sel.querySelector('.theme-select-label');
    const menu = sel.querySelector('.theme-select-menu');
    const options = sel.querySelectorAll('.theme-select-option');
    if (!input || !trigger || !label || !menu) return;

    trigger.addEventListener('click', (e) => {
      e.stopPropagation();
      const willOpen = !menu.classList.contains('open');
      closeAll(sel);
      menu.classList.toggle('open', willOpen);
      trigger.setAttribute('aria-expanded', String(willOpen));
    });

    options.forEach((opt) => {
      opt.addEventListener('click', () => {
        const val = opt.dataset.value || '';
        input.value = val;
        label.textContent = val;
        trigger.classList.remove('placeholder');

        options.forEach((o) => {
          o.classList.remove('selected');
          o.setAttribute('aria-selected', 'false');
        });
        opt.classList.add('selected');
        opt.setAttribute('aria-selected', 'true');

        menu.classList.remove('open');
        trigger.setAttribute('aria-expanded', 'false');
      });
    });
  });

  document.addEventListener('click', () => closeAll());
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeAll();
  });
}

function resetThemeSelects() {
  document.querySelectorAll('[data-theme-select]').forEach((sel) => {
    const input = sel.querySelector('input[type="hidden"]');
    const trigger = sel.querySelector('.theme-select-trigger');
    const label = sel.querySelector('.theme-select-label');
    const options = sel.querySelectorAll('.theme-select-option');
    const defVal = sel.dataset.default || '';
    const placeholder = sel.dataset.placeholder || '';

    if (input) input.value = defVal;
    if (label) label.textContent = defVal || placeholder;
    if (trigger) trigger.classList.toggle('placeholder', !defVal);

    options.forEach((o) => {
      const isSelected = o.dataset.value === defVal;
      o.classList.toggle('selected', isSelected);
      o.setAttribute('aria-selected', String(isSelected));
    });
  });
}

export function bindContactEvents() {
  initThemeSelects();

  const form = document.getElementById('web3forms-contact');
  const statusEl = document.getElementById('contact-status');
  const submitBtn = document.getElementById('contact-submit');
  if (!form || !statusEl || !submitBtn) return;

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    statusEl.className = 'form-status';
    statusEl.textContent = '';

    const serviceInput = document.getElementById('contact-service');
    if (serviceInput && !serviceInput.value) {
      statusEl.className = 'form-status error';
      statusEl.textContent = 'Please select a primary service before submitting.';
      const serviceTrigger = document.querySelector('[data-theme-select="contact-service"] .theme-select-trigger');
      if (serviceTrigger) serviceTrigger.focus();
      return;
    }

    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }

    const formData = new FormData(form);
    const payload = Object.fromEntries(formData.entries());

    if (!payload.access_key || payload.access_key === 'YOUR_WEB3FORMS_ACCESS_KEY') {
      statusEl.className = 'form-status error';
      statusEl.textContent =
        'Web3Forms is ready! Replace YOUR_WEB3FORMS_ACCESS_KEY in js/pages/contact.js with your access key from web3forms.com to enable live email delivery.';
      return;
    }

    submitBtn.disabled = true;
    submitBtn.textContent = 'Transmitting...';

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json'
        },
        body: JSON.stringify(payload)
      });

      const result = await response.json();

      if (response.ok && result.success) {
        statusEl.className = 'form-status success';
        statusEl.textContent =
          'Message received. Our team will review your brief and respond within 24 hours.';
        form.reset();
        resetThemeSelects();
      } else {
        statusEl.className = 'form-status error';
        statusEl.textContent =
          result.message || 'Submission failed. Please verify your Web3Forms access key and try again.';
      }
    } catch {
      statusEl.className = 'form-status error';
      statusEl.textContent = 'Network error while sending your message. Please try again shortly.';
    } finally {
      submitBtn.disabled = false;
      submitBtn.innerHTML = 'Send Inquiry via Web3Forms &rarr;';
    }
  });
}
