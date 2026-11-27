(() => {
  const plans = {
    starter: { monthly: 99000, annual: 950400 },
    professional: { monthly: 199000, annual: 1910400 },
    business: { monthly: 299000, annual: 2870400 },
    enterprise: { monthly: null, annual: null }
  };
  const format = amount => `UGX ${amount.toLocaleString("en-UG")}`;
  const billingButtons = document.querySelectorAll("[data-billing]");
  const prices = document.querySelectorAll("[data-price-plan]");

  function setBilling(period) {
    billingButtons.forEach(button => {
      const active = button.dataset.billing === period;
      button.setAttribute("aria-pressed", String(active));
    });
    prices.forEach(price => {
      const plan = plans[price.dataset.pricePlan];
      const amount = plan && plan[period];
      const value = price.querySelector("[data-price-value]");
      const suffix = price.querySelector("[data-price-period]");
      if (!value || !plan) return;
      value.textContent = amount ? format(amount) : "Custom pricing";
      if (suffix) suffix.textContent = amount ? ` / ${period === "annual" ? "year" : "month"}` : "";
    });
  }

  billingButtons.forEach(button => button.addEventListener("click", () => setBilling(button.dataset.billing)));
  if (billingButtons.length) setBilling("monthly");
})();
