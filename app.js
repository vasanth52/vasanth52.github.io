(() => {
  'use strict';

  const FALLBACK_DATA = {
    profile: {
      name: 'Vasanth E',
      fullName: 'Vasanth Elayaraja',
      brandName: 'Vasanth',
      title: 'Flutter Developer | Mobile Application Engineer',
      tagline: 'Healthcare RTLS · IoT & BLE · Enterprise Mobile Architecture',
      phone: '+91 7397631232',
      email: 'vasanthelayaraja25@gmail.com',
      location: 'Tamil Nadu, India (Open to Relocation / Remote)',
      githubUrl: 'https://github.com/vasanth52',
      githubHandle: 'vasanth52.github.io',
      linkedinUrl: 'https://www.linkedin.com/in/vasanth-elayaraja-6155803a7',
      linkedinLabel: 'Vasanth Elayaraja',
      socialLinks: [
        { platform: 'github', label: 'GitHub', url: 'https://github.com/vasanth52' },
        { platform: 'linkedin', label: 'LinkedIn', url: 'https://www.linkedin.com/in/vasanth-elayaraja-6155803a7' },
        { platform: 'twitter', label: 'Twitter / X', url: 'https://twitter.com/Vasanth2523?t=0dfrMhB_dpwnB9I-D7HwXQ&s=35' },
        { platform: 'instagram', label: 'Instagram', url: 'https://www.instagram.com/vsnth.aura' }
      ]
    },
    summary:
      'Results-driven Flutter Developer with nearly 3 years of experience architecting and deploying cross-platform Android, iOS, and desktop applications across Healthcare RTLS, IoT, Enterprise CRM, and Smart Signage. Specialized in Clean Architecture, offline-first SQLite/Hive synchronization, low-latency MQTT telemetry, persistent BLE foreground services, and indoor wayfinding. Proven track record in native platform integration (Kotlin MethodChannel/EventChannel, iOS PushKit/CallKit, Zebra DataWedge, Agora RTC), unit and widget testing, and production releases across Google Play Store, Apple App Store, and TestFlight.',
    metrics: [
      { value: '~3 Yrs', label: 'Years Experience', detail: 'Cross-Platform Android, iOS & Desktop' },
      { value: '30+', label: 'Flutter Applications', detail: 'Healthcare RTLS, IoT, CRM & Signage' },
      { value: '15+', label: 'Store Deployments', detail: 'Google Play, App Store & TestFlight' },
      { value: '60%', label: 'Payload Size Cut', detail: 'Client-Side Media Compression Pipeline' }
    ],
    skills: [],
    experience: [],
    keyProjects: [],
    otherProjects: [],
    education: []
  };

  const ICONS = {
    github:
      '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56 0-.28-.01-1.02-.02-2-3.2.69-3.88-1.54-3.88-1.54-.52-1.33-1.28-1.68-1.28-1.68-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.71 1.26 3.37.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11.1 11.1 0 0 1 5.8 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.84 1.19 3.1 0 4.42-2.69 5.4-5.26 5.68.41.36.78 1.07.78 2.15 0 1.55-.01 2.8-.01 3.18 0 .31.21.68.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z"/></svg>',
    linkedin:
      '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z"/></svg>',
    twitter:
      '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>',
    instagram:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>',
    code:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="16 18 22 12 16 6"></polyline><polyline points="8 6 2 12 8 18"></polyline></svg>',
    layers:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="12 2 2 7 12 12 22 7 12 2"></polygon><polyline points="2 17 12 22 22 17"></polyline><polyline points="2 12 12 17 22 12"></polyline></svg>',
    cpu:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="4" width="16" height="16" rx="2" ry="2"></rect><rect x="9" y="9" width="6" height="6"></rect><line x1="9" y1="1" x2="9" y2="4"></line><line x1="15" y1="1" x2="15" y2="4"></line><line x1="9" y1="20" x2="9" y2="23"></line><line x1="15" y1="20" x2="15" y2="23"></line><line x1="20" y1="9" x2="23" y2="9"></line><line x1="20" y1="14" x2="23" y2="14"></line><line x1="1" y1="9" x2="4" y2="9"></line><line x1="1" y1="14" x2="4" y2="14"></line></svg>',
    smartphone:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="5" y="2" width="14" height="20" rx="2" ry="2"></rect><line x1="12" y1="18" x2="12.01" y2="18"></line></svg>',
    map:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="1 6 1 22 8 18 16 22 23 18 23 2 16 6 8 2 1 6"></polygon><line x1="8" y1="2" x2="8" y2="18"></line><line x1="16" y1="6" x2="16" y2="22"></line></svg>',
    database:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><ellipse cx="12" cy="5" rx="9" ry="3"></ellipse><path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"></path><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"></path></svg>',
    terminal:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="4 17 10 11 4 5"></polyline><line x1="12" y1="19" x2="20" y2="19"></line></svg>',
    chevronRight:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="9 18 15 12 9 6"></polyline></svg>',
    apple:
      '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 6.33c.68-.83 1.14-1.98 1.01-3.13-.98.04-2.17.65-2.87 1.48-.63.72-1.18 1.89-1.03 3.01 1.1.08 2.21-.53 2.89-1.36Z"/></svg>',
    playStore:
      '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M3.61 1.814L13.793 12 3.61 22.186a1.75 1.75 0 0 1-.61-1.344V3.158c0-.517.224-.993.61-1.344zm11.243 11.244l2.743 2.743-9.956 5.662 7.213-8.405zm3.76-2.14l2.536 1.442c.782.445.782 1.565 0 2.01l-2.536 1.442-3.046-3.046 3.046-1.848zM7.64 2.537l9.956 5.662-2.743 2.743L7.64 2.537z"/></svg>',
    building:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="2" width="16" height="20" rx="2" ry="2"></rect><path d="M9 22v-4h6v4"></path><path d="M8 6h.01M16 6h.01M12 6h.01M12 10h.01M12 14h.01M16 10h.01M16 14h.01M8 10h.01M8 14h.01"></path></svg>'
  };

  function escapeHtml(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  let portfolioData = FALLBACK_DATA;
  let activeSkillFilter = 'all';
  let activeProjectFilter = 'all';
  let toastTimer = null;

  function showToast(message) {
    const toast = document.getElementById('toast');
    if (!toast) return;
    toast.textContent = message;
    toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.hidden = true;
    }, 2400);
  }

  function renderHeroAndAbout(data) {
    const { profile, summary, metrics } = data;
    const taglineEl = document.getElementById('heroTagline');
    const summaryEl = document.getElementById('aboutFullSummary');
    const socialsEl = document.getElementById('heroSocials');
    const metricsEl = document.getElementById('metricsGrid');

    if (taglineEl && profile?.tagline) taglineEl.textContent = profile.tagline;
    if (summaryEl && summary) summaryEl.textContent = summary;

    if (socialsEl && Array.isArray(profile?.socialLinks)) {
      socialsEl.innerHTML = profile.socialLinks
        .map((item) => {
          const icon = ICONS[item.platform] || ICONS.code;
          return `<a class="social-btn" href="${escapeHtml(item.url)}" target="_blank" rel="noopener noreferrer" aria-label="${escapeHtml(item.label)}" title="${escapeHtml(item.label)}">${icon}</a>`;
        })
        .join('');
    }

    if (metricsEl && Array.isArray(metrics)) {
      metricsEl.innerHTML = metrics
        .map(
          (m) => `
          <article class="card metric-card">
            <div class="metric-value">${escapeHtml(m.value)}</div>
            <div class="metric-label">${escapeHtml(m.label)}</div>
            <div class="metric-detail">${escapeHtml(m.detail)}</div>
          </article>`
        )
        .join('');
    }
  }

  function renderSkills(data) {
    const filtersEl = document.getElementById('skillFilters');
    const gridEl = document.getElementById('skillsGrid');
    const skills = data.skills || [];

    if (filtersEl) {
      const buttons = [{ id: 'all', label: 'All' }].concat(
        skills.map((s) => ({
          id: s.id,
          label: s.category.split('&')[0].trim()
        }))
      );
      filtersEl.innerHTML = buttons
        .map(
          (btn) =>
            `<button type="button" class="filter-pill ${activeSkillFilter === btn.id ? 'active' : ''}" data-skill-filter="${escapeHtml(btn.id)}" role="tab" aria-selected="${activeSkillFilter === btn.id}">${escapeHtml(btn.label)}</button>`
        )
        .join('');
    }

    if (gridEl) {
      const visible =
        activeSkillFilter === 'all' ? skills : skills.filter((s) => s.id === activeSkillFilter);

      gridEl.innerHTML = visible
        .map(
          (group) => `
          <article class="card skill-card">
            <div class="skill-card-head">
              <span class="skill-icon">${ICONS[group.icon] || ICONS.code}</span>
              <h3>${escapeHtml(group.category)}</h3>
            </div>
            <div class="skill-tags">
              ${group.items.map((item) => `<span class="skill-tag">${escapeHtml(item)}</span>`).join('')}
            </div>
          </article>`
        )
        .join('');
    }
  }

  function renderExperience(data) {
    const timelineEl = document.getElementById('experienceTimeline');
    if (!timelineEl) return;

    timelineEl.innerHTML = (data.experience || [])
      .map(
        (exp) => `
        <article class="card timeline-item">
          <span class="timeline-dot" aria-hidden="true"></span>
          <div class="timeline-head">
            <div>
              <h3 class="timeline-company">${escapeHtml(exp.company)}</h3>
              <p class="timeline-role">${escapeHtml(exp.role)}</p>
            </div>
            <span class="period-badge ${exp.current ? 'current' : ''}">${escapeHtml(exp.period)}</span>
          </div>
          <p class="timeline-summary">${escapeHtml(exp.summary)}</p>
          <ul class="timeline-bullets">
            ${exp.highlights
              .map(
                (h) =>
                  `<li>${h.label ? `<strong>${escapeHtml(h.label)}:</strong> ` : ''}${escapeHtml(h.text)}</li>`
              )
              .join('')}
          </ul>
          ${
            Array.isArray(exp.projects) && exp.projects.length
              ? `<div class="timeline-projects">
                  <span class="timeline-projects-label">Key Projects:</span>
                  ${exp.projects.map((proj) => `<span class="timeline-project-chip">${escapeHtml(proj)}</span>`).join('')}
                </div>`
              : ''
          }
        </article>`
      )
      .join('');
  }

  function renderStoreLinks(links, compact = false) {
    if (!links || (!links.appStore && !links.playStore)) return '';
    const cls = compact ? 'other-store-badge' : 'store-link-btn';
    const items = [];
    if (links.appStore) {
      items.push(
        `<a class="${cls}" href="${escapeHtml(links.appStore)}" target="_blank" rel="noopener noreferrer">${ICONS.apple}<span>App Store</span></a>`
      );
    }
    if (links.playStore) {
      items.push(
        `<a class="${cls}" href="${escapeHtml(links.playStore)}" target="_blank" rel="noopener noreferrer">${ICONS.playStore}<span>Google Play</span></a>`
      );
    }
    return compact ? items.join('') : `<div class="store-links-row">${items.join('')}</div>`;
  }

  function renderProjects(data) {
    const filtersEl = document.getElementById('projectFilters');
    const gridEl = document.getElementById('projectsGrid');
    const projects = data.keyProjects || [];

    if (filtersEl) {
      const categories = [
        { id: 'all', label: `All (${projects.length})` },
        { id: 'healthcare', label: 'Healthcare & RTLS' },
        { id: 'iot', label: 'IoT & BLE' },
        { id: 'signage', label: 'Cross-Platform Signage' },
        { id: 'crm', label: 'CRM & Loyalty' }
      ];
      filtersEl.innerHTML = categories
        .map(
          (c) =>
            `<button type="button" class="filter-pill ${activeProjectFilter === c.id ? 'active' : ''}" data-project-filter="${escapeHtml(c.id)}" role="tab" aria-selected="${activeProjectFilter === c.id}">${escapeHtml(c.label)}</button>`
        )
        .join('');
    }

    if (gridEl) {
      const visible =
        activeProjectFilter === 'all'
          ? projects
          : projects.filter((p) => p.category === activeProjectFilter);

      gridEl.innerHTML = visible
        .map(
          (p) => `
          <article class="card project-card">
            <div class="project-top">
              ${
                p.banner
                  ? `<button type="button" class="project-banner-btn" data-project-id="${escapeHtml(p.id)}" aria-label="View ${escapeHtml(p.title)} architecture and screenshots">
                      <img src="${escapeHtml(p.banner)}" alt="${escapeHtml(p.title)} banner" loading="lazy">
                    </button>`
                  : ''
              }
              <div class="project-meta-top">
                <span class="category-badge">${escapeHtml(p.categoryLabel)}</span>
                <div class="platform-list">
                  ${p.platforms.map((plat) => `<span class="platform-pill">${escapeHtml(plat)}</span>`).join('')}
                </div>
              </div>
              <h3 class="project-title">${escapeHtml(p.title)}</h3>
              ${
                p.company
                  ? `<p class="project-company">${ICONS.building}<span>${escapeHtml(p.company)}</span></p>`
                  : ''
              }
              <p class="project-tagline">${escapeHtml(p.tagline)}</p>
              <ul class="project-highlights-preview">
                ${p.highlights
                  .slice(0, 2)
                  .map(
                    (h) =>
                      `<li>${h.label ? `<strong>${escapeHtml(h.label)}:</strong> ` : ''}${escapeHtml(h.text)}</li>`
                  )
                  .join('')}
              </ul>
            </div>

            <div class="project-bottom">
              <div class="project-tags">
                ${p.tags.slice(0, 5).map((t) => `<span class="project-tag">${escapeHtml(t)}</span>`).join('')}
              </div>
              ${renderStoreLinks(p.links)}
              <button type="button" class="project-detail-btn" data-project-id="${escapeHtml(p.id)}">
                <span>Architecture &amp; Details</span>
                ${ICONS.chevronRight}
              </button>
            </div>
          </article>`
        )
        .join('');
    }
  }

  function renderOtherProjects(data, query = '') {
    const listEl = document.getElementById('otherProjectsList');
    const countEl = document.getElementById('otherProjectsCount');
    if (!listEl) return;

    const all = data.otherProjects || [];
    const q = query.trim().toLowerCase();
    const getName = (item) => (typeof item === 'string' ? item : item.name || '');
    const filtered = q ? all.filter((item) => getName(item).toLowerCase().includes(q)) : all;

    if (countEl) countEl.textContent = String(filtered.length);

    if (filtered.length === 0) {
      listEl.innerHTML = `<span class="other-app-chip">No matching projects for "${escapeHtml(query)}"</span>`;
      return;
    }

    listEl.innerHTML = filtered
      .map((item) => {
        if (typeof item === 'string') {
          return `<span class="other-app-chip">${escapeHtml(item)}</span>`;
        }
        return `<span class="other-app-chip other-app-chip-linked"><span>${escapeHtml(item.name)}</span>${
          item.company ? `<span class="other-company-tag">${escapeHtml(item.company)}</span>` : ''
        }${renderStoreLinks(item.links, true)}</span>`;
      })
      .join('');
  }

  function renderEducation(data) {
    const eduEl = document.getElementById('educationGrid');
    if (!eduEl) return;

    eduEl.innerHTML = (data.education || [])
      .map(
        (ed) => `
        <article class="card edu-card">
          <div class="edu-top">
            <span class="edu-type">${escapeHtml(ed.type)}</span>
            <span class="edu-period">${escapeHtml(ed.period)}</span>
          </div>
          <h3 class="edu-degree">${escapeHtml(ed.degree)}</h3>
          <p class="edu-institution">${escapeHtml(ed.institution)}</p>
          ${
            Array.isArray(ed.highlights) && ed.highlights.length
              ? `<ul class="edu-highlights">
                  ${ed.highlights.map((item) => `<li>${escapeHtml(item)}</li>`).join('')}
                </ul>`
              : ''
          }
          <div class="edu-footer">
            <span class="edu-score">${escapeHtml(ed.score)}</span>
            <span class="edu-affiliation">${escapeHtml(ed.affiliation)}</span>
          </div>
        </article>`
      )
      .join('');
  }

  function openProjectModal(projectId) {
    const project = (portfolioData.keyProjects || []).find((p) => p.id === projectId);
    const modal = document.getElementById('projectModal');
    const titleEl = document.getElementById('modalTitle');
    const catEl = document.getElementById('modalCategory');
    const bodyEl = document.getElementById('modalBody');
    if (!project || !modal || !titleEl || !catEl || !bodyEl) return;

    catEl.textContent = `${project.company ? `${project.company} · ` : ''}${project.categoryLabel} · ${project.platforms.join(', ')}`;
    titleEl.textContent = project.title;
    bodyEl.innerHTML = `
      <p class="project-tagline">${escapeHtml(project.tagline)}</p>
      ${renderStoreLinks(project.links)}
      ${
        Array.isArray(project.screenshots) && project.screenshots.length
          ? `<div class="modal-gallery ${project.screenshotLayout === 'landscape' ? 'modal-gallery-landscape' : ''}">
              ${project.screenshots
                .map(
                  (shot) => `
                  <figure class="modal-shot">
                    <img src="${escapeHtml(shot.src)}" alt="${escapeHtml(shot.caption || project.title)}">
                    ${shot.caption ? `<figcaption>${escapeHtml(shot.caption)}</figcaption>` : ''}
                  </figure>`
                )
                .join('')}
            </div>`
          : ''
      }
      <ul class="modal-bullets">
        ${project.highlights
          .map(
            (h) =>
              `<li>${h.label ? `<strong>${escapeHtml(h.label)}:</strong> ` : ''}${escapeHtml(h.text)}</li>`
          )
          .join('')}
      </ul>
      <div class="project-tags">
        ${project.tags.map((t) => `<span class="project-tag">${escapeHtml(t)}</span>`).join('')}
      </div>
    `;
    modal.hidden = false;
    document.body.style.overflow = 'hidden';
  }

  function closeProjectModal() {
    const modal = document.getElementById('projectModal');
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    document.body.style.overflow = '';
  }

  function setupInteractions() {
    // Theme toggle
    const themeToggle = document.getElementById('themeToggle');
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (themeToggle) {
      themeToggle.addEventListener('click', () => {
        const current = document.documentElement.getAttribute('data-theme') || 'dark';
        const next = current === 'dark' ? 'light' : 'dark';
        document.documentElement.setAttribute('data-theme', next);
        if (metaTheme) metaTheme.setAttribute('content', next === 'dark' ? '#090d16' : '#f8fafc');
        try {
          localStorage.setItem('portfolio-theme', next);
        } catch (_) {}
      });
    }

    // Mobile drawer toggle
    const menuToggle = document.getElementById('menuToggle');
    const mobileDrawer = document.getElementById('mobileDrawer');
    if (menuToggle && mobileDrawer) {
      const setMenuOpen = (open) => {
        menuToggle.setAttribute('aria-expanded', String(open));
        mobileDrawer.hidden = !open;
      };
      menuToggle.addEventListener('click', () => {
        const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
        setMenuOpen(!isOpen);
      });
      mobileDrawer.addEventListener('click', (e) => {
        if (e.target.closest('a')) setMenuOpen(false);
      });
    }

    // Skill & project filters + project details modal (event delegation)
    document.addEventListener('click', (e) => {
      const skillBtn = e.target.closest('[data-skill-filter]');
      if (skillBtn) {
        activeSkillFilter = skillBtn.getAttribute('data-skill-filter') || 'all';
        renderSkills(portfolioData);
        return;
      }

      const projectBtn = e.target.closest('[data-project-filter]');
      if (projectBtn) {
        activeProjectFilter = projectBtn.getAttribute('data-project-filter') || 'all';
        renderProjects(portfolioData);
        return;
      }

      const detailBtn = e.target.closest('[data-project-id]');
      if (detailBtn) {
        openProjectModal(detailBtn.getAttribute('data-project-id'));
        return;
      }

      const copyBtn = e.target.closest('.copy-trigger');
      if (copyBtn) {
        const val = copyBtn.getAttribute('data-copy') || '';
        const label = copyBtn.getAttribute('data-label') || 'Text';
        if (navigator.clipboard && val) {
          navigator.clipboard
            .writeText(val)
            .then(() => showToast(`${label} copied: ${val}`))
            .catch(() => showToast(val));
        } else if (val) {
          showToast(val);
        }
      }
    });

    // Other projects search
    const searchInput = document.getElementById('otherProjectsSearch');
    if (searchInput) {
      searchInput.addEventListener('input', (e) => {
        renderOtherProjects(portfolioData, e.target.value);
      });
    }

    // Modal close handlers
    const modal = document.getElementById('projectModal');
    const modalClose = document.getElementById('modalClose');
    if (modalClose) modalClose.addEventListener('click', closeProjectModal);
    if (modal) {
      modal.addEventListener('click', (e) => {
        if (e.target === modal) closeProjectModal();
      });
    }
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        closeProjectModal();
        if (menuToggle && mobileDrawer && menuToggle.getAttribute('aria-expanded') === 'true') {
          menuToggle.setAttribute('aria-expanded', 'false');
          mobileDrawer.hidden = true;
        }
      }
    });

    // Scroll spy & Back to Top
    const backToTop = document.getElementById('backToTop');
    const navLinks = Array.from(document.querySelectorAll('.desktop-nav .nav-link'));
    const sections = navLinks
      .map((link) => document.getElementById(link.getAttribute('data-section')))
      .filter(Boolean);

    const onScroll = () => {
      if (backToTop) {
        backToTop.hidden = window.scrollY < 420;
      }
      const scrollPos = window.scrollY + 130;
      let activeId = '';
      for (const sec of sections) {
        if (sec.offsetTop <= scrollPos) activeId = sec.id;
      }
      navLinks.forEach((link) => {
        link.classList.toggle('active', link.getAttribute('data-section') === activeId);
      });
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    if (backToTop) {
      backToTop.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    }

    const yearEl = document.getElementById('currentYear');
    if (yearEl) yearEl.textContent = String(new Date().getFullYear());
  }

  async function init() {
    setupInteractions();
    try {
      const response = await fetch('assets/data.json', { cache: 'no-cache' });
      if (response.ok) {
        portfolioData = await response.json();
      }
    } catch (_) {
      // Retain fallback data if fetch fails
    }

    renderHeroAndAbout(portfolioData);
    renderSkills(portfolioData);
    renderExperience(portfolioData);
    renderProjects(portfolioData);
    renderOtherProjects(portfolioData);
    renderEducation(portfolioData);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
