(() => {
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];

  // Current year in the footer.
  $('#current-year').textContent = new Date().getFullYear();

  // Site-wide light/dark theme. The initial theme is applied in the document head
  // to avoid a flash of the wrong colour scheme while the page loads.
  const themeToggle = $('[data-theme-toggle]');
  const themeIcon = $('[data-theme-icon]');
  const themeMedia = window.matchMedia ? window.matchMedia('(prefers-color-scheme: dark)') : null;
  const getSavedTheme = () => {
    try { return localStorage.getItem('hms-theme'); } catch (_) { return null; }
  };
  function applyTheme(theme, save = false) {
    const resolved = theme === 'system' ? (themeMedia && themeMedia.matches ? 'dark' : 'light') : theme;
    document.documentElement.dataset.theme = resolved;
    if (themeIcon) themeIcon.textContent = resolved === 'dark' ? '☀' : '☾';
    if (themeToggle) {
      themeToggle.setAttribute('aria-label', resolved === 'dark' ? 'Switch to light mode' : 'Switch to dark mode');
      themeToggle.setAttribute('aria-pressed', String(resolved === 'dark'));
      themeToggle.title = resolved === 'dark' ? 'Switch to light mode' : 'Switch to dark mode';
    }
    if (save) {
      try { localStorage.setItem('hms-theme', resolved); } catch (_) { /* Theme still works for this visit. */ }
    }
  }
  applyTheme(getSavedTheme() || 'system');
  themeToggle?.addEventListener('click', () => {
    const nextTheme = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
    applyTheme(nextTheme, true);
  });
  if (themeMedia && !getSavedTheme()) {
    const syncSystemTheme = event => applyTheme(event.matches ? 'dark' : 'light');
    if (themeMedia.addEventListener) themeMedia.addEventListener('change', syncSystemTheme);
    else if (themeMedia.addListener) themeMedia.addListener(syncSystemTheme);
  }

  // Mobile navigation.
  const menuToggle = $('.menu-toggle');
  const mainNav = $('#main-nav');
  menuToggle.addEventListener('click', () => {
    const isOpen = mainNav.classList.toggle('open');
    menuToggle.setAttribute('aria-expanded', String(isOpen));
    menuToggle.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
  });
  $$('.main-nav .nav-link').forEach(link => link.addEventListener('click', () => {
    mainNav.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.setAttribute('aria-label', 'Open navigation');
  }));

  // Monthly / annual pricing switch. Annual price is the equivalent of 12 months less 20%.
  const billingButtons = $$('[data-billing]');
  function setBilling(period) {
    billingButtons.forEach(button => {
      const active = button.dataset.billing === period;
      button.classList.toggle('active', active);
      button.setAttribute('aria-pressed', String(active));
    });
    $$('[data-monthly][data-annual]').forEach(price => {
      const amount = period === 'annual' ? price.dataset.annual : price.dataset.monthly;
      price.textContent = `UGX ${amount}`;
    });
    $$('.period-label').forEach(label => { label.textContent = period === 'annual' ? 'year' : 'month'; });
  }
  billingButtons.forEach(button => button.addEventListener('click', () => setBilling(button.dataset.billing)));

  // Lead / subscription modal.
  const actionModal = $('#action-modal');
  const infoModal = $('#info-modal');
  const leadForm = $('#lead-form');
  const leadPlan = $('#lead-plan');
  const formSuccess = $('#form-success');
  const modalTitle = $('#action-modal-title');
  const modalIntro = $('#action-modal-intro');

  function openActionModal(plan = 'Professional', mode = 'trial') {
    leadForm.hidden = false;
    formSuccess.hidden = true;
    leadPlan.value = plan;
    modalTitle.textContent = mode === 'login' ? 'Welcome back.' : (plan === 'Enterprise' ? 'Talk to our sales team.' : 'Start managing smarter.');
    modalIntro.textContent = mode === 'login'
      ? 'The customer login portal should be connected to your application sign-in page.'
      : `Tell us a little about your business and our team will help you with the ${plan} plan.`;
    if (mode === 'login') {
      leadForm.hidden = true;
      formSuccess.hidden = false;
      formSuccess.querySelector('span').textContent = '↗';
      formSuccess.querySelector('h3').textContent = 'Connect your login page';
      formSuccess.querySelector('p').textContent = 'Replace this demo action with the URL of your secure application login portal.';
      formSuccess.querySelector('button').textContent = 'Close';
    } else {
      formSuccess.querySelector('span').textContent = '✓';
      formSuccess.querySelector('h3').textContent = 'Thanks for your interest!';
      formSuccess.querySelector('p').textContent = 'Your request has been validated in this demo. Connect the form to your backend to receive real enquiries.';
      formSuccess.querySelector('button').textContent = 'Close';
    }
    showModal(actionModal);
  }
  function showModal(modal) {
    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.classList.add('modal-open');
    const firstInput = $('input', modal);
    if (firstInput) setTimeout(() => firstInput.focus(), 50);
  }
  function closeModal(modal) {
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    if (!actionModal.classList.contains('is-open') && !infoModal.classList.contains('is-open')) {
      document.body.classList.remove('modal-open');
    }
  }
  $$('[data-open-trial]').forEach(button => button.addEventListener('click', () => openActionModal('Professional', 'trial')));
  $$('[data-plan]').forEach(button => button.addEventListener('click', () => openActionModal(button.dataset.plan, button.dataset.plan === 'Enterprise' ? 'sales' : 'trial')));
  $$('[data-open-login]').forEach(button => button.addEventListener('click', () => openActionModal('Professional', 'login')));
  $$('[data-close-modal]').forEach(button => button.addEventListener('click', () => closeModal(actionModal)));
  actionModal.addEventListener('click', event => { if (event.target === actionModal) closeModal(actionModal); });

  leadForm.addEventListener('submit', event => {
    event.preventDefault();
    if (!leadForm.reportValidity()) return;
    // Demo-only front-end response. Replace with fetch() to your real API endpoint.
    leadForm.hidden = true;
    formSuccess.hidden = false;
  });

  // Information modal content (FAQ, demo, policies).
  const infoTitle = $('#info-modal-title');
  const infoContent = $('#info-modal-content');
  function openInfo(title, html) {
    infoTitle.textContent = title;
    infoContent.innerHTML = `<div class="info-content">${html}</div>`;
    showModal(infoModal);
  }
  $$('[data-open-demo]').forEach(button => button.addEventListener('click', () => openInfo('See how the system works', `
    <p>Explore the main workflow of the Hardware Management System: record purchases, keep stock accurate, process sales, manage customer accounts and monitor business performance.</p>
    <img class="demo-modal-image" src="assets/hero-hardware-team.png" alt="Hardware shop demo preview">
    <p><strong>Suggested demo walkthrough</strong></p>
    <ol><li>Set up your products, units and opening stock.</li><li>Receive stock and manage supplier purchases.</li><li>Scan products and complete POS sales.</li><li>Review profit, expenses, debts and branch reports.</li></ol>
    <p>Replace this preview with your product demo video when it is ready.</p>
    <button class="btn btn-orange" type="button" data-modal-trial>Start a Free Trial →</button>
  `)));
  $$('[data-open-faq]').forEach(button => button.addEventListener('click', () => openInfo('Frequently asked questions', `
    <details open><summary>Is the system designed for hardware shops?</summary><p>Yes. The feature set is designed around hardware and building-material retailers, wholesalers and distributors, including unit conversions, stock control, credit sales and supplier purchasing.</p></details>
    <details><summary>Can I manage more than one branch?</summary><p>Multi-branch and warehouse management is included in the Business plan and can be tailored for Enterprise customers.</p></details>
    <details><summary>Can customers buy on credit?</summary><p>Credit accounts, customer balances, partial payments and statements are included in the Professional plan and above.</p></details>
    <details><summary>Does it support eFRIS?</summary><p>The website can describe eFRIS integration once the integration is configured and verified with the relevant URA requirements. Confirm the scope before promising availability.</p></details>
    <details><summary>Can I use it on my phone?</summary><p>The marketing site is responsive. The application should be tested on supported mobile browsers and devices before launch.</p></details>
    <details><summary>Can I get help setting up my business?</summary><p>Onboarding, data migration, staff training and dedicated support can be offered as paid or plan-specific services.</p></details>
  `)));
  $$('[data-open-terms]').forEach(button => button.addEventListener('click', event => { event.preventDefault(); openInfo('Terms of Service', '<p>Add your approved subscription terms, billing rules, acceptable-use policy, cancellation terms and customer responsibilities here before publishing.</p>'); }));
  $$('[data-open-privacy]').forEach(button => button.addEventListener('click', event => { event.preventDefault(); openInfo('Privacy Policy', '<p>Add your approved privacy policy describing what customer and business data is collected, how it is used, where it is stored, retention periods and the contact for privacy enquiries.</p>'); }));
  $$('[data-close-info]').forEach(button => button.addEventListener('click', () => closeModal(infoModal)));
  infoModal.addEventListener('click', event => { if (event.target === infoModal) closeModal(infoModal); });
  infoContent.addEventListener('click', event => {
    if (event.target.closest('[data-modal-trial]')) {
      closeModal(infoModal);
      openActionModal('Professional', 'trial');
    }
  });

  // Customer testimonials can be added here when verified customer permissions and quotes are available.

  // Escape closes the open modal and mobile menu.
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape') {
      closeModal(actionModal);
      closeModal(infoModal);
      mainNav.classList.remove('open');
      menuToggle.setAttribute('aria-expanded', 'false');
    }
  });
})();
