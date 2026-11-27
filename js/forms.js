(() => {
  const status = (form, message, type) => {
    let node = form.querySelector(".form-feedback");
    if (!node) {
      node = document.createElement("p");
      node.className = "form-feedback";
      node.setAttribute("role", "status");
      form.append(node);
    }
    node.className = `form-feedback ${type}`;
    node.textContent = message;
  };

  const registration = document.querySelector("[data-registration-form]");
  if (registration) {
    const params = new URLSearchParams(location.search);
    const requestedPlan = (params.get("plan") || "professional").toLowerCase();
    const planSelect = registration.elements.namedItem("plan");
    if ([...planSelect.options].some(option => option.value === requestedPlan)) planSelect.value = requestedPlan;
    registration.addEventListener("submit", event => {
      event.preventDefault();
      const password = registration.elements.namedItem("password");
      const confirmation = registration.elements.namedItem("confirm_password");
      if (password.value !== confirmation.value) {
        confirmation.setCustomValidity("Passwords must match.");
        confirmation.reportValidity();
        confirmation.setCustomValidity("");
        return;
      }
      if (!registration.reportValidity()) return;
      status(registration, "Your details passed browser validation. No account was created; connect this form to the subscription and authentication backend before launch.", "success");
    });
  }

  const contact = document.querySelector("[data-contact-form]");
  if (contact) {
    contact.addEventListener("submit", event => {
      event.preventDefault();
      if (!contact.reportValidity()) return;
      status(contact, "Your message passed browser validation, but was not sent. Connect this form to a secure server endpoint to receive enquiries.", "success");
      contact.reset();
    });
  }

  const login = document.querySelector("[data-login-form]");
  if (login) {
    login.addEventListener("submit", event => {
      event.preventDefault();
      if (!login.reportValidity()) return;
      status(login, "Sign-in is not connected because this project contains no authentication service. No login attempt was made.", "error");
    });
  }
})();
