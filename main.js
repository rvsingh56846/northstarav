(() => {
  const menuButton = document.querySelector('.menu-toggle');
  const navigation = document.querySelector('.nav-links');

  if (menuButton && navigation) {
    menuButton.addEventListener('click', () => {
      const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
      menuButton.setAttribute('aria-expanded', String(!isOpen));
      navigation.classList.toggle('is-open', !isOpen);
    });

    navigation.addEventListener('click', (event) => {
      if (event.target.closest('a')) {
        menuButton.setAttribute('aria-expanded', 'false');
        navigation.classList.remove('is-open');
      }
    });
  }

  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a').forEach((link) => {
    if (link.getAttribute('href') === currentPage) {
      link.setAttribute('aria-current', 'page');
    }
  });

  document.querySelectorAll('[data-year]').forEach((element) => {
    element.textContent = String(new Date().getFullYear());
  });

  const pricingToggle = document.querySelector('[data-billing-toggle]');
  if (pricingToggle) {
    const priceElements = document.querySelectorAll('[data-annual][data-monthly]');
    pricingToggle.addEventListener('click', (event) => {
      const button = event.target.closest('button[data-billing]');
      if (!button) return;

      const billing = button.dataset.billing;
      pricingToggle.querySelectorAll('button[data-billing]').forEach((option) => {
        option.setAttribute('aria-pressed', String(option === button));
      });

      priceElements.forEach((element) => {
        element.textContent = element.dataset[billing];
      });
      document.querySelectorAll('[data-price-period]').forEach((element) => {
        element.textContent = billing === 'monthly' ? 'month' : 'year';
      });
    });
  }

  const reviewSearch = document.querySelector('[data-review-search]');
  const reviewCards = [...document.querySelectorAll('[data-review-card]')];
  const reviewFilters = document.querySelectorAll('[data-review-filter]');

  if (reviewSearch && reviewCards.length) {
    let activeFilter = 'all';
    const emptyState = document.querySelector('[data-empty-state]');

    const updateReviews = () => {
      const query = reviewSearch.value.trim().toLowerCase();
      let visibleCount = 0;

      reviewCards.forEach((card) => {
        const matchesText = card.textContent.toLowerCase().includes(query);
        const rating = Number(card.dataset.rating);
        const matchesFilter = activeFilter === 'all' || (activeFilter === 'top' && rating >= 4);
        const isVisible = matchesText && matchesFilter;
        card.hidden = !isVisible;
        if (isVisible) visibleCount += 1;
      });

      if (emptyState) emptyState.classList.toggle('is-visible', visibleCount === 0);
    };

    reviewSearch.addEventListener('input', updateReviews);
    reviewFilters.forEach((button) => {
      button.addEventListener('click', () => {
        activeFilter = button.dataset.reviewFilter;
        reviewFilters.forEach((filter) => {
          filter.setAttribute('aria-pressed', String(filter === button));
        });
        updateReviews();
      });
    });
  }

  document.querySelectorAll('[data-plan]').forEach((button) => {
    button.addEventListener('click', () => {
      const selectedBilling = document.querySelector('[data-billing-toggle] button[aria-pressed="true"]');
      const contactParams = new URLSearchParams({
        plan: button.dataset.plan,
        billing: selectedBilling ? selectedBilling.dataset.billing : 'annual'
      });
      window.location.href = `contact.html?${contactParams.toString()}#contact-form`;
    });
  });

  const contactForm = document.querySelector('[data-contact-form]');
  if (contactForm) {
    const params = new URLSearchParams(window.location.search);
    const plan = params.get('plan');
    const billing = params.get('billing');
    const validPlans = ['Basic', 'Standard', 'Premium'];
    const planField = contactForm.elements.namedItem('plan');
    const billingField = contactForm.elements.namedItem('billing');

    if (validPlans.includes(plan)) planField.value = plan;
    if (billing === 'monthly') billingField.value = 'monthly';

    contactForm.addEventListener('submit', (event) => {
      event.preventDefault();
      const status = document.querySelector('[data-form-status]');
      status.textContent = 'Thanks for submitting the form. We will contact you shortly.';
      status.classList.add('is-visible');
    });
  }
})();
