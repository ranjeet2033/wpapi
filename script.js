// OpenWA Platform Landing Page — Interactive Scripts

document.addEventListener('DOMContentLoaded', () => {
  // 1. Mobile Navigation Toggle
  const menuBtn = document.getElementById('mobileMenuBtn');
  const navLinks = document.getElementById('navLinks');
  if (menuBtn && navLinks) {
    menuBtn.addEventListener('click', () => {
      navLinks.classList.toggle('open');
    });
    navLinks.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => navLinks.classList.remove('open'));
    });
  }

  // 2. FAQ Accordion
  const faqItems = document.querySelectorAll('.faq-item');
  faqItems.forEach(item => {
    const btn = item.querySelector('.faq-btn');
    btn.addEventListener('click', () => {
      const isOpen = item.classList.contains('open');
      faqItems.forEach(i => i.classList.remove('open'));
      if (!isOpen) item.classList.add('open');
    });
  });

  // 3. Pricing License Switcher
  const tierBtns = document.querySelectorAll('.pricing-toggle button');
  const priceEl = document.getElementById('pricingBig');
  const strikeEl = document.getElementById('pricingStrike');
  const tierNoteEl = document.getElementById('pricingTierNote');
  const buyBtn = document.getElementById('buyNowBtn');

  const tiers = {
    standard: {
      price: '₹4,999',
      strike: '₹19,999',
      note: 'Lifetime Full Source Code • Single Brand • Free Lifetime Updates',
      cta: 'Get Lifetime Source Code — ₹4,999'
    },
    saas: {
      price: '₹9,999',
      strike: '₹29,999',
      note: 'Unlimited SaaS & Reseller • Done-For-You VPS Setup • Priority Support',
      cta: 'Get SaaS Agency + Setup — ₹9,999'
    }
  };

  tierBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      tierBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const data = tiers[btn.dataset.tier];
      if (data && priceEl && strikeEl && tierNoteEl && buyBtn) {
        priceEl.textContent = data.price;
        strikeEl.textContent = data.strike;
        tierNoteEl.textContent = data.note;
        buyBtn.textContent = data.cta;
      }
    });
  });

  // 4. Demo / Purchase Modal
  const modal = document.getElementById('orderModal');
  const modalTitle = document.getElementById('modalTitle');
  const modalClose = document.getElementById('modalClose');
  const orderForm = document.getElementById('orderForm');
  const formSuccess = document.getElementById('formSuccess');

  document.querySelectorAll('[data-open-modal]').forEach(trigger => {
    trigger.addEventListener('click', (e) => {
      e.preventDefault();
      const mode = trigger.getAttribute('data-open-modal');
      if (modalTitle) {
        modalTitle.textContent = mode === 'demo'
          ? 'Request Live OpenWA Demo Access'
          : 'Get Instant Access to OpenWA Platform';
      }
      if (formSuccess) formSuccess.style.display = 'none';
      if (orderForm) orderForm.style.display = 'block';
      modal.classList.add('show');
    });
  });

  if (modalClose && modal) {
    modalClose.addEventListener('click', () => modal.classList.remove('show'));
    modal.addEventListener('click', (e) => {
      if (e.target === modal) modal.classList.remove('show');
    });
  }

  if (orderForm) {
    orderForm.addEventListener('submit', (e) => {
      e.preventDefault();
      orderForm.style.display = 'none';
      if (formSuccess) formSuccess.style.display = 'block';
    });
  }
});
