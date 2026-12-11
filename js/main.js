(function () {
  const DEFAULT_LANG = localStorage.getItem('lang') || 'en';
  let currentLang = DEFAULT_LANG === 'zh' ? 'zh' : 'en';

  const els = {
    brand: document.getElementById('nav-brand'),
    navLinks: document.getElementById('nav-links'),
    navCv: document.getElementById('nav-cv'),
    langToggle: document.getElementById('lang-toggle'),
    langLabel: document.getElementById('lang-label'),
    themeToggle: document.getElementById('theme-toggle'),
    mobileMenuBtn: document.getElementById('mobile-menu-btn'),

    heroBadge: document.getElementById('hero-badge'),
    heroName: document.getElementById('hero-name'),
    heroAffiliation: document.getElementById('hero-affiliation'),
    heroBio: document.getElementById('hero-bio'),
    heroInterests: document.getElementById('hero-interests'),
    btnExploreResearch: document.getElementById('btn-explore-research'),
    btnCvDriveLabel: document.getElementById('btn-cv-drive-label'),
    skillsStrip: document.getElementById('skills-strip'),

    researchHeading: document.getElementById('research-heading'),
    researchSubtitle: document.getElementById('research-subtitle'),
    researchList: document.getElementById('research-list'),

    publicationsHeading: document.getElementById('publications-heading'),
    publicationsSubtitle: document.getElementById('publications-subtitle'),
    pubList: document.getElementById('pub-list'),

    awardsHeading: document.getElementById('awards-heading'),
    awardsSubtitle: document.getElementById('awards-subtitle'),
    awardsGrid: document.getElementById('awards-grid'),

    contactHeading: document.getElementById('contact-heading'),
    contactSubtitle: document.getElementById('contact-subtitle'),
    contactGrid: document.getElementById('contact-grid'),

    footerCopy: document.getElementById('footer-copy'),
    backToTop: document.getElementById('back-to-top')
  };

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function highlightSelfAuthor(authors) {
    return escapeHtml(authors)
      .replace(/Sun, Y\.H\./g, '<strong>Sun, Y.H.</strong>')
      .replace(/孫育弘/g, '<strong>孫育弘</strong>');
  }

  function render(lang) {
    const data = window.SITE_DATA[lang] || window.SITE_DATA.en;
    document.documentElement.lang = lang === 'zh' ? 'zh-Hant' : 'en';

    // Navbar
    els.brand.textContent = data.brand;
    els.langLabel.textContent = data.nav.langLabel;

    document.querySelectorAll('.nav-link[data-section]').forEach((link) => {
      const key = link.getAttribute('data-section');
      if (data.nav[key]) link.textContent = data.nav[key];
    });
    if (els.navCv.firstChild) {
      els.navCv.firstChild.textContent = data.nav.cv + ' ';
    }

    // Hero
    els.heroBadge.textContent = data.hero.badge;
    els.heroName.textContent = data.hero.name;
    els.heroAffiliation.textContent = data.hero.affiliation;
    els.heroBio.textContent = data.hero.bio;
    els.btnExploreResearch.textContent = data.hero.exploreResearch;
    els.btnCvDriveLabel.textContent = data.hero.cvDrive;

    els.heroInterests.innerHTML = data.hero.interests
      .map((item) => `<span class="interest-pill">${escapeHtml(item)}</span>`)
      .join('');

    // Skills
    els.skillsStrip.innerHTML = data.skills
      .map(
        (group) => `
      <div class="skill-group">
        <div class="skill-group-title">${escapeHtml(group.title)}</div>
        <div class="skill-tags">
          ${group.items.map((tag) => `<span class="skill-tag">${escapeHtml(tag)}</span>`).join('')}
        </div>
      </div>`
      )
      .join('');

    // Research
    els.researchHeading.textContent = data.sections.research.title;
    els.researchSubtitle.textContent = data.sections.research.subtitle;
    els.researchList.innerHTML = data.researchItems
      .map(
        (item) => `
      <article class="research-card">
        <div class="research-meta">
          <span class="research-role">${escapeHtml(item.role)}</span>
          <span class="research-period">${escapeHtml(item.period)}</span>
        </div>
        <h3 class="research-title">${escapeHtml(item.title)}</h3>
        <p class="research-summary">${escapeHtml(item.summary)}</p>
        ${
          item.bullets && item.bullets.length
            ? `<ul class="research-bullets">${item.bullets
                .map((b) => `<li>${escapeHtml(b)}</li>`)
                .join('')}</ul>`
            : ''
        }
        <div class="research-footer">
          <div class="tech-tags">
            ${item.tech.map((t) => `<span class="tech-tag">${escapeHtml(t)}</span>`).join('')}
          </div>
          ${item.note ? `<div class="research-note">${escapeHtml(item.note)}</div>` : ''}
        </div>
      </article>`
      )
      .join('');

    // Publications
    els.publicationsHeading.textContent = data.sections.publications.title;
    els.publicationsSubtitle.textContent = data.sections.publications.subtitle;
    els.pubList.innerHTML = data.publications
      .map(
        (pub) => `
      <article class="pub-item">
        <div class="pub-year">${escapeHtml(pub.year)}</div>
        <div class="pub-body">
          <p class="pub-citation">
            ${highlightSelfAuthor(pub.authors)} (${escapeHtml(pub.year)}).
            <strong class="pub-title">${escapeHtml(pub.title)}</strong>
          </p>
          <div class="pub-venue">
            <span>${escapeHtml(pub.venue)}</span>
            <span class="pub-lang-badge">${escapeHtml(pub.lang)}</span>
          </div>
        </div>
      </article>`
      )
      .join('');

    // Awards
    els.awardsHeading.textContent = data.sections.awards.title;
    els.awardsSubtitle.textContent = data.sections.awards.subtitle;
    els.awardsGrid.innerHTML = data.awards
      .map(
        (award) => `
      <article class="award-card">
        <h3 class="award-title">${escapeHtml(award.title)}</h3>
        <div class="award-org">${escapeHtml(award.org)}</div>
        <p class="award-desc">${escapeHtml(award.desc)}</p>
      </article>`
      )
      .join('');

    // Contact
    els.contactHeading.textContent = data.sections.contact.title;
    els.contactSubtitle.textContent = data.sections.contact.subtitle;
    els.contactGrid.innerHTML = `
      <div class="contact-card">
        <div class="contact-label">${escapeHtml(data.contact.emailTitle)}</div>
        ${data.contact.emails
          .map(
            (email) => `
          <div class="email-row">
            <a href="mailto:${escapeHtml(email)}" class="email-link">${escapeHtml(email)}</a>
            <button type="button" class="copy-btn" data-email="${escapeHtml(email)}">${escapeHtml(data.contact.copy)}</button>
          </div>`
          )
          .join('')}
      </div>
      <div class="contact-card">
        <div class="contact-label">${escapeHtml(data.contact.addressTitle)}</div>
        <p class="contact-value">${escapeHtml(data.contact.addressValue)}</p>
      </div>
    `;

    // Attach copy handlers
    els.contactGrid.querySelectorAll('.copy-btn').forEach((btn) => {
      btn.addEventListener('click', async () => {
        const email = btn.getAttribute('data-email');
        try {
          await navigator.clipboard.writeText(email);
          btn.textContent = data.contact.copied;
          btn.classList.add('copied');
          setTimeout(() => {
            btn.textContent = data.contact.copy;
            btn.classList.remove('copied');
          }, 1800);
        } catch {
          window.location.href = `mailto:${email}`;
        }
      });
    });

    // Footer
    els.footerCopy.textContent = data.footer.copy;
    els.backToTop.textContent = data.footer.top;
  }

  // Language Toggle
  els.langToggle.addEventListener('click', () => {
    currentLang = currentLang === 'en' ? 'zh' : 'en';
    localStorage.setItem('lang', currentLang);
    render(currentLang);
  });

  // Theme Toggle
  els.themeToggle.addEventListener('click', () => {
    const current = document.documentElement.getAttribute('data-theme');
    const next = current === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    localStorage.setItem('theme', next);
  });

  // Mobile Menu
  els.mobileMenuBtn.addEventListener('click', () => {
    const isOpen = els.navLinks.classList.toggle('open');
    els.mobileMenuBtn.setAttribute('aria-expanded', String(isOpen));
  });

  els.navLinks.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      els.navLinks.classList.remove('open');
      els.mobileMenuBtn.setAttribute('aria-expanded', 'false');
    });
  });

  // Scroll Spy for active nav link
  const sections = document.querySelectorAll('main section[id]');
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute('id');
          document.querySelectorAll('.nav-link[data-section]').forEach((link) => {
            link.classList.toggle('active', link.getAttribute('data-section') === id);
          });
        }
      });
    },
    { rootMargin: '-30% 0px -60% 0px' }
  );

  sections.forEach((sec) => observer.observe(sec));

  // Initial render
  render(currentLang);
})();
