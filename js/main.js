(() => {
  const icon = '<svg viewBox="0 0 54 46" aria-hidden="true"><path d="M5 21 25 4l9 7 7-5 8 8-7 6v19H13V24" fill="none" stroke="#ffb000" stroke-width="5" stroke-linejoin="round"/><path d="M14 24 27 14l13 10v15H14z" fill="#0866ef"/><path d="m24 28 13-14 5 5-13 14-7 2z" fill="#ffb000"/><path d="m35 12 5-5 7 7-5 5" fill="none" stroke="#1591ff" stroke-width="4" stroke-linecap="round"/></svg>';
  const brand = `<a class="brand" href="index.html" aria-label="Hardware Management System home"><span class="brand-mark">${icon}</span><span class="brand-copy"><strong>Hardware</strong><small>Management System</small></span></a>`;
  const navigation = [
    ["Home", "index.html"],
    ["Features", "features.html"],
    ["Pricing", "pricing.html"],
    ["Testimonials", "testimonials.html"],
    ["FAQs", "faqs.html"],
    ["Contact Us", "contact.html"]
  ];
  const currentPage = location.pathname.split("/").pop() || "index.html";
  const header = document.querySelector("[data-site-header]");
  const footer = document.querySelector("[data-site-footer]");

  if (header) {
    header.className = "site-header";
    header.innerHTML = `<div class="container header-inner">${brand}
      <button class="menu-toggle" type="button" aria-label="Open navigation" aria-expanded="false" aria-controls="main-nav"><span></span><span></span><span></span></button>
      <nav class="main-nav" id="main-nav" aria-label="Main navigation">${navigation.map(([label, href]) => `<a class="nav-link" href="${href}"${currentPage === href ? ' aria-current="page"' : ""}>${label}</a>`).join("")}</nav>
      <div class="header-actions"><a class="btn btn-outline-light btn-small" href="login.html">Login</a><a class="btn btn-orange btn-small" href="register.html?plan=professional">Get Started Free</a></div>
    </div>`;
  }

  if (footer) {
    footer.className = "site-footer";
    footer.innerHTML = `<div class="container footer-main">
      <div class="footer-brand-col">${brand}<p>One platform to help hardware and building-material businesses bring everyday operations into clearer view.</p><div class="social-placeholders" aria-label="Social profiles to be added"><span aria-label="Facebook profile to be added">f</span><span aria-label="X profile to be added">X</span><span aria-label="YouTube channel to be added">▶</span><span aria-label="LinkedIn profile to be added">in</span></div><small class="image-note">Social profiles to be added</small></div>
      <div class="footer-col"><h2>Quick links</h2><a href="index.html">Home</a><a href="about.html">About Us</a><a href="features.html">Features</a><a href="pricing.html">Pricing</a><a href="testimonials.html">Testimonials</a></div>
      <div class="footer-col"><h2>Resources</h2><a href="faqs.html">FAQs</a><a href="support.html">Help Centre</a><a href="contact.html">Contact Support</a><a href="support.html#guides">Getting Started</a></div>
      <div class="footer-col"><h2>Contact us</h2><span>Phone: [Add verified phone number]</span><span>Email: [Add verified email address]</span><span>WhatsApp: [Add verified WhatsApp contact]</span><span>Address: [Add business address]</span><a href="contact.html">Contact details</a></div>
      <div class="footer-col"><h2>Legal</h2><a href="privacy-policy.html">Privacy Policy</a><a href="terms-of-service.html">Terms of Service</a><a href="contact.html#contact-form">Ask a question</a></div>
    </div><div class="footer-bottom"><div class="container footer-bottom-inner"><span>© <span data-current-year></span> Hardware Management System. All rights reserved.</span><div class="footer-legal"><a href="privacy-policy.html">Privacy Policy</a><a href="terms-of-service.html">Terms of Service</a></div></div></div>`;
  }

  document.querySelectorAll("[data-current-year]").forEach(node => { node.textContent = String(new Date().getFullYear()); });

  const toggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".main-nav");
  if (toggle && nav) {
    const closeMenu = () => {
      nav.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
      toggle.setAttribute("aria-label", "Open navigation");
    };
    toggle.addEventListener("click", () => {
      const open = toggle.getAttribute("aria-expanded") !== "true";
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
      nav.classList.toggle("open", open);
    });
    nav.querySelectorAll("a").forEach(link => link.addEventListener("click", closeMenu));
    document.addEventListener("keydown", event => { if (event.key === "Escape") closeMenu(); });
  }

  document.querySelectorAll(".accordion").forEach(group => {
    group.addEventListener("toggle", event => {
      if (event.target.tagName !== "DETAILS" || !event.target.open) return;
      group.querySelectorAll("details[open]").forEach(item => { if (item !== event.target) item.open = false; });
    }, true);
  });

  document.querySelectorAll("[data-password-toggle]").forEach(button => {
    button.addEventListener("click", () => {
      const input = document.getElementById(button.getAttribute("aria-controls"));
      if (!input) return;
      const reveal = input.type === "password";
      input.type = reveal ? "text" : "password";
      button.textContent = reveal ? "Hide" : "Show";
      button.setAttribute("aria-label", reveal ? "Hide password" : "Show password");
    });
  });

  const backToTop = document.querySelector(".back-to-top");
  if (backToTop) {
    const updateButton = () => backToTop.classList.toggle("visible", window.scrollY > 520);
    window.addEventListener("scroll", updateButton, { passive: true });
    updateButton();
    backToTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
  }

  const modal = document.querySelector("[data-demo-modal]");
  if (modal) {
    const closeButtons = modal.querySelectorAll("[data-modal-close]");
    document.querySelectorAll("[data-demo-open]").forEach(button => button.addEventListener("click", () => {
      modal.hidden = false;
      modal.querySelector("[data-modal-dialog]").focus();
      document.body.style.overflow = "hidden";
    }));
    const close = () => { modal.hidden = true; document.body.style.overflow = ""; };
    closeButtons.forEach(button => button.addEventListener("click", close));
    modal.addEventListener("click", event => { if (event.target === modal) close(); });
    document.addEventListener("keydown", event => { if (event.key === "Escape" && !modal.hidden) close(); });
  }
})();
