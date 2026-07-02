  // ---------- DATA ----------
  const services = [
    { name:"B-Guide", desc:"Trouvez facilement les lieux importants de Bukavu.",
      icon:'<path d="M20.94 11A9 9 0 1 1 13 3.06"/><circle cx="12" cy="12" r="3"/>' },
    { name:"B-Alert", desc:"Recevez des alertes et informations importantes.",
      icon:'<path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/>' },
    { name:"B-News", desc:"Suivez toutes les actualités de Bukavu et du Sud-Kivu.",
      icon:'<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 9h18M8 4v5"/>' },
    { name:"B-Boutique", desc:"Achetez, vendez et découvrez les commerces locaux.",
      icon:'<path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><path d="M3 6h18M16 10a4 4 0 0 1-8 0"/>' },
    { name:"B-Pub", desc:"Promouvez vos produits et services.",
      icon:'<path d="M3 11l18-5v12L3 14v-3z"/><path d="M11.6 16.8a2 2 0 1 1-3.2 2.4"/>' },
    { name:"B-Forum", desc:"Échangez, proposez et débattez pour améliorer notre ville.",
      icon:'<path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/>' },
    { name:"B-Urgence", desc:"Contacts et services d'urgence à portée de main.",
      icon:'<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.68 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.32 1.85.55 2.81.68A2 2 0 0 1 22 16.92z"/>' },
    { name:"B-Emploi", desc:"Trouvez des offres d'emploi et de stage.",
      icon:'<rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/>' },
    { name:"B-Talent", desc:"Valorisez vos talents et la culture de Bukavu.",
      icon:'<polygon points="12 2 15 9 22 9.5 17 14.5 18.5 22 12 18 5.5 22 7 14.5 2 9.5 9 9 12 2"/>' },
  ];

  const grid = document.getElementById('servicesGrid');
  grid.innerHTML = services.map(s => `
    <div class="service-card" tabindex="0">
      <span class="service-ic">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${s.icon}</svg>
      </span>
      <p class="service-name">${s.name}</p>
      <p class="service-desc">${s.desc}</p>
    </div>
  `).join('');

  // ---------- SERVICES DROPDOWN ----------
  const dropdownWrap = document.getElementById('servicesDropdown');
  const servicesToggle = document.getElementById('servicesToggle');
  servicesToggle.addEventListener('click', (e) => {
    e.preventDefault();
    dropdownWrap.classList.toggle('open');
  });
  document.addEventListener('click', (e) => {
    if (!dropdownWrap.contains(e.target)) dropdownWrap.classList.remove('open');
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') dropdownWrap.classList.remove('open');
  });

  // ---------- ANIMATED STAT COUNTERS ----------
  const statNums = document.querySelectorAll('.stat-num');
  const animateCount = (el) => {
    const target = parseInt(el.dataset.target, 10);
    const duration = 1200;
    const start = performance.now();
    const step = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const value = Math.floor(eased * target);
      el.textContent = '+' + value.toLocaleString('fr-FR') + (target >= 1000 ? '' : 'K').replace('K','K');
      if (progress < 1) requestAnimationFrame(step);
      else el.textContent = '+' + (target === 50 ? '50K' : target.toLocaleString('fr-FR'));
    };
    requestAnimationFrame(step);
  };

  const statsSection = document.getElementById('statsSection');
  let animated = false;
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !animated) {
        animated = true;
        statNums.forEach(animateCount);
      }
    });
  }, { threshold: 0.4 });
  observer.observe(statsSection);