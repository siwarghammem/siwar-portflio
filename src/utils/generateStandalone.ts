import type { PortfolioData } from '../data/portfolioData';

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function generateStandaloneHtml(data: PortfolioData): string {
  const techItems = data.skills.technical
    .map((s) => `<li class="skill-item">${escapeHtml(s)}</li>`)
    .join('\n            ');
  const softItems = data.skills.soft
    .map((s) => `<li class="skill-item">${escapeHtml(s)}</li>`)
    .join('\n            ');
  const interestItems = data.skills.interests
    .map((s) => `<li class="skill-item">${escapeHtml(s)}</li>`)
    .join('\n            ');

  const projectsHtml = data.projects
    .map(
      (p) => `
        <article class="card project-card">
          <div class="project-preview">
            ${
              p.screenshotUrl
                ? `<img src="${escapeHtml(p.screenshotUrl)}" alt="${escapeHtml(p.title)} screenshot" />`
                : `<div class="screenshot-placeholder">
                    <span>${escapeHtml(p.category)}</span>
                    <strong>${escapeHtml(p.title)}</strong>
                   </div>`
            }
          </div>
          <div class="project-body">
            <div class="meta-line">
              <span>${escapeHtml(p.year)}</span>
              <span aria-hidden="true">·</span>
              <span>${escapeHtml(p.technologies.join(' · '))}</span>
            </div>
            <h3>${escapeHtml(p.title)}</h3>
            <p>${escapeHtml(p.description)}</p>
            <div class="project-links">
              <a href="${escapeHtml(p.githubUrl)}" target="_blank" rel="noopener noreferrer" class="btn-outline">View on GitHub</a>
            </div>
          </div>
        </article>`
    )
    .join('\n');

  const educationHtml = data.education
    .map(
      (e) => `
        <div class="timeline-item">
          <div class="meta-line">
            <span>${escapeHtml(e.period)}</span>
            ${e.group ? `<span aria-hidden="true">·</span><span>${escapeHtml(e.group)}</span>` : ''}
          </div>
          <h3>${escapeHtml(e.degree)}</h3>
          <p class="institution">${escapeHtml(e.institution)}</p>
          <p>${escapeHtml(e.details)}</p>
        </div>`
    )
    .join('\n');

  const certHtml = data.certifications
    .map(
      (c) => `
        <div class="card">
          <div class="meta-line">
            <span>${escapeHtml(c.date)}</span>
            <span aria-hidden="true">·</span>
            <span>${escapeHtml(c.status)}</span>
          </div>
          <h3>${escapeHtml(c.title)}</h3>
          <p>${escapeHtml(c.issuer)}</p>
        </div>`
    )
    .join('\n');

  const leadershipHtml = data.leadership
    .map(
      (l) => `
        <div class="card">
          <div class="meta-line">
            <span>${escapeHtml(l.period)}</span>
            <span aria-hidden="true">·</span>
            <span>${escapeHtml(l.role)}</span>
          </div>
          <h3>${escapeHtml(l.organization)}</h3>
          <p>${escapeHtml(l.description)}</p>
        </div>`
    )
    .join('\n');

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${escapeHtml(data.home.name)} — Portfolio</title>
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500&family=Playfair+Display:ital,wght@0,500;1,500&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap" rel="stylesheet" />
  <link rel="stylesheet" href="style.css" />
</head>
<body>
  <header class="navbar" id="navbar">
    <div class="container nav-inner">
      <a href="#home" class="brand">${escapeHtml(data.home.name)}</a>
      <nav class="nav-links" id="navLinks">
        <a href="#about">About</a>
        <a href="#skills">Skills</a>
        <a href="#projects">Projects</a>
        <a href="#credentials">Credentials</a>
        <a href="#contact">Contact</a>
      </nav>
      <div class="nav-actions">
        <a href="#cv" class="btn-primary">Go to CV</a>
        <button class="menu-toggle" id="menuToggle" aria-label="Toggle Menu">Menu</button>
      </div>
    </div>
  </header>

  <main>
    <!-- 1. HOME -->
    <section id="home" class="hero">
      <div class="container hero-grid">
        <div class="hero-content">
          <p class="eyebrow">${escapeHtml(data.home.title)}</p>
          <h1>${escapeHtml(data.home.headline)}</h1>
          <p class="lead">${escapeHtml(data.home.intro)}</p>
          <div class="hero-actions">
            <a href="#projects" class="btn-primary">View Projects</a>
            <a href="#cv" class="btn-outline">Go to CV</a>
            <a href="#contact" class="btn-ghost">Contact Me</a>
          </div>
        </div>
        <aside class="hero-panel">
          <p class="panel-label">Profile Summary</p>
          <h2>${escapeHtml(data.home.name)}</h2>
          <p class="muted">${escapeHtml(data.home.location)}</p>
          <hr />
          <p class="small">${escapeHtml(data.home.availability)}</p>
        </aside>
      </div>
    </section>

    <!-- 2. ABOUT ME -->
    <section id="about" class="section">
      <div class="container">
        <span class="section-index">01. About Me</span>
        <h2 class="section-title">${escapeHtml(data.about.heading)}</h2>
        <div class="about-grid">
          <div>
            ${data.about.paragraphs.map((p) => `<p class="prose">${escapeHtml(p)}</p>`).join('\n            ')}
          </div>
          <div class="card">
            <h3>Languages</h3>
            <ul class="lang-list">
              ${data.about.languages.map((l) => `<li><span>${escapeHtml(l.name)}</span><span class="muted">${escapeHtml(l.level)}</span></li>`).join('\n              ')}
            </ul>
          </div>
        </div>
      </div>
    </section>

    <!-- 3. SKILLS -->
    <section id="skills" class="section">
      <div class="container">
        <span class="section-index">02. Skills &amp; Interests</span>
        <h2 class="section-title">Technical Toolkit &amp; Strengths</h2>
        <div class="skills-tabs" role="tablist">
          <button class="tab-btn active" data-tab="all">All</button>
          <button class="tab-btn" data-tab="technical">Technical</button>
          <button class="tab-btn" data-tab="soft">Soft Skills</button>
          <button class="tab-btn" data-tab="interests">Interests</button>
        </div>
        <div class="skills-grid">
          <div class="card skill-group" data-group="technical">
            <h3>Technical Skills</h3>
            <ul class="skill-list">
              ${techItems}
            </ul>
          </div>
          <div class="card skill-group" data-group="soft">
            <h3>Soft Skills</h3>
            <ul class="skill-list">
              ${softItems}
            </ul>
          </div>
          <div class="card skill-group" data-group="interests">
            <h3>Areas of Interest</h3>
            <ul class="skill-list">
              ${interestItems}
            </ul>
          </div>
        </div>
      </div>
    </section>

    <!-- 4. PROJECTS -->
    <section id="projects" class="section">
      <div class="container">
        <span class="section-index">03. Selected Projects</span>
        <h2 class="section-title">Featured Academic &amp; Web Work</h2>
        <div class="projects-grid">
          ${projectsHtml}
        </div>
      </div>
    </section>

    <!-- 5, 6, 7. EDUCATION, CERTIFICATIONS & LEADERSHIP -->
    <section id="credentials" class="section">
      <div class="container">
        <span class="section-index">04. Education &amp; Certifications</span>
        <h2 class="section-title">Academic Path &amp; Credentials</h2>
        <div class="two-col">
          <div>
            <h3 class="subhead">Education</h3>
            ${educationHtml}
          </div>
          <div>
            <h3 class="subhead">Certifications</h3>
            <div class="stack">
              ${certHtml}
            </div>
          </div>
        </div>

        <div class="leadership-block">
          <span class="section-index">05. Leadership &amp; Activities</span>
          <h2 class="section-title">Community &amp; International Engagement</h2>
          <div class="three-col">
            ${leadershipHtml}
          </div>
        </div>
      </div>
    </section>

    <!-- 8. CV -->
    <section id="cv" class="section">
      <div class="container">
        <div class="card cv-box">
          <div>
            <span class="section-index">06. Curriculum Vitae</span>
            <h2 class="section-title">${escapeHtml(data.cv.title)}</h2>
            <p class="prose">${escapeHtml(data.cv.subtitle)}</p>
          </div>
          <div class="cv-actions">
            <a href="${escapeHtml(data.cv.fileUrl)}" target="_blank" rel="noopener noreferrer" class="btn-outline">View PDF</a>
            <a href="${escapeHtml(data.cv.fileUrl)}" download="${escapeHtml(data.cv.fileName)}" class="btn-primary">Download CV (PDF)</a>
          </div>
        </div>
      </div>
    </section>

    <!-- 9. CONTACT -->
    <section id="contact" class="section">
      <div class="container">
        <span class="section-index">07. Contact</span>
        <h2 class="section-title">${escapeHtml(data.contact.heading)}</h2>
        <p class="prose">${escapeHtml(data.contact.subheading)}</p>
        <div class="contact-links">
          <a href="${escapeHtml(data.contact.linkedinUrl)}" target="_blank" rel="noopener noreferrer" class="btn-outline">LinkedIn</a>
          <a href="${escapeHtml(data.contact.githubUrl)}" target="_blank" rel="noopener noreferrer" class="btn-outline">GitHub</a>
          <a href="mailto:${escapeHtml(data.contact.email)}" class="btn-primary">Email Me</a>
        </div>
      </div>
    </section>
  </main>

  <footer class="footer">
    <div class="container footer-inner">
      <p>&copy; <span id="year"></span> ${escapeHtml(data.home.name)}. Built with HTML, CSS &amp; JavaScript.</p>
      <a href="#home">Back to top</a>
    </div>
  </footer>

  <script src="script.js"></script>
</body>
</html>
`;
}

export const STANDALONE_CSS = `/* =====================================================
   Siwar Ghammem — Portfolio Stylesheet (style.css)
   Dark Obsidian (#0C0B10) & Pink Accent (#F28AB9)
   ===================================================== */

:root {
  --bg: #0c0b10;
  --surface: #14121b;
  --surface-hover: #1b1825;
  --pink: #f28ab9;
  --pink-soft: #f9b8d5;
  --text: #f7f5f9;
  --text-muted: #b6afc5;
  --border: rgba(255, 255, 255, 0.08);
  --border-pink: rgba(242, 138, 185, 0.32);
  --font-sans: 'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, sans-serif;
  --font-mono: 'JetBrains Mono', monospace;
}

* {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

html {
  scroll-behavior: smooth;
}

body {
  background-color: var(--bg);
  color: var(--text);
  font-family: var(--font-sans);
  line-height: 1.65;
  -webkit-font-smoothing: antialiased;
}

.container {
  width: min(1160px, 92%);
  margin: 0 auto;
}

/* Navigation */
.navbar {
  position: sticky;
  top: 0;
  z-index: 50;
  background: rgba(12, 11, 16, 0.85);
  backdrop-filter: blur(12px);
  border-bottom: 1px solid var(--border);
}

.nav-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 2rem;
  height: 72px;
}

.brand {
  color: var(--text);
  font-weight: 700;
  font-size: 1.1rem;
  text-decoration: none;
  white-space: nowrap;
}

.nav-links {
  display: flex;
  gap: 1.75rem;
}

.nav-links a {
  color: var(--text-muted);
  text-decoration: none;
  font-size: 0.92rem;
  font-weight: 500;
  transition: color 0.2s ease;
}

.nav-links a:hover,
.nav-links a.active {
  color: var(--pink);
}

.nav-actions {
  display: flex;
  align-items: center;
  gap: 0.75rem;
}

.menu-toggle {
  display: none;
  background: transparent;
  border: 1px solid var(--border);
  color: var(--text);
  padding: 0.45rem 0.85rem;
  border-radius: 8px;
  cursor: pointer;
}

/* Buttons */
.btn-primary,
.btn-outline,
.btn-ghost {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 0.65rem 1.35rem;
  border-radius: 10px;
  font-size: 0.9rem;
  font-weight: 600;
  text-decoration: none;
  transition: transform 0.18s ease, box-shadow 0.18s ease, border-color 0.18s ease;
  white-space: nowrap;
}

.btn-primary {
  background: var(--pink);
  color: #0c0b10;
  box-shadow: 0 0 24px -6px rgba(242, 138, 185, 0.55);
}

.btn-primary:hover {
  transform: translateY(-1px);
  box-shadow: 0 0 32px -4px rgba(242, 138, 185, 0.75);
}

.btn-outline {
  border: 1px solid var(--border-pink);
  color: var(--text);
  background: rgba(242, 138, 185, 0.06);
}

.btn-outline:hover {
  border-color: var(--pink);
  background: rgba(242, 138, 185, 0.14);
}

.btn-ghost {
  color: var(--text-muted);
}

.btn-ghost:hover {
  color: var(--pink);
}

/* Hero */
.hero {
  padding: 6rem 0 4.5rem;
  background: radial-gradient(60% 50% at 50% 0%, rgba(242, 138, 185, 0.14), transparent 70%);
}

.hero-grid {
  display: grid;
  grid-template-columns: 1.4fr 0.9fr;
  gap: 2.5rem;
  align-items: center;
}

.eyebrow {
  color: var(--pink);
  font-weight: 500;
  margin-bottom: 1rem;
}

.hero h1 {
  font-size: clamp(2.4rem, 4.5vw, 3.8rem);
  line-height: 1.1;
  letter-spacing: -0.02em;
  margin-bottom: 1.25rem;
}

.lead {
  color: var(--text-muted);
  max-width: 60ch;
  margin-bottom: 2rem;
}

.hero-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.9rem;
}

.hero-panel {
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: 16px;
  padding: 2rem;
}

.hero-panel hr {
  border: 0;
  border-top: 1px solid var(--border);
  margin: 1.2rem 0;
}

.panel-label {
  font-family: var(--font-mono);
  font-size: 0.78rem;
  color: var(--pink);
  margin-bottom: 0.5rem;
}

/* Sections */
.section {
  padding: 4.5rem 0;
  border-top: 1px solid var(--border);
}

.section-index {
  display: block;
  font-family: var(--font-mono);
  font-size: 0.85rem;
  color: var(--pink);
  margin-bottom: 0.65rem;
}

.section-title {
  font-size: clamp(1.65rem, 3vw, 2.3rem);
  margin-bottom: 2rem;
}

.prose {
  color: var(--text-muted);
  margin-bottom: 1rem;
  max-width: 68ch;
}

.card {
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: 16px;
  padding: 1.75rem;
  transition: border-color 0.2s ease, transform 0.2s ease;
}

.card:hover {
  border-color: var(--border-pink);
  transform: translateY(-2px);
}

.about-grid,
.two-col {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 2rem;
}

.lang-list {
  list-style: none;
  margin-top: 1rem;
}

.lang-list li {
  display: flex;
  justify-content: space-between;
  padding: 0.65rem 0;
  border-bottom: 1px solid var(--border);
}

/* Skills */
.skills-tabs {
  display: inline-flex;
  gap: 0.5rem;
  padding: 0.35rem;
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: 12px;
  margin-bottom: 1.75rem;
}

.tab-btn {
  background: transparent;
  border: none;
  color: var(--text-muted);
  padding: 0.45rem 0.95rem;
  border-radius: 8px;
  cursor: pointer;
  font-weight: 500;
}

.tab-btn.active {
  background: var(--pink);
  color: #0c0b10;
}

.skills-grid,
.projects-grid,
.three-col {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 1.5rem;
}

.skill-list {
  list-style: none;
  margin-top: 1rem;
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 0.65rem 1rem;
}

.skill-item {
  color: var(--text-muted);
  font-size: 0.92rem;
  padding-bottom: 0.35rem;
  border-bottom: 1px solid var(--border);
}

/* Projects */
.project-card {
  padding: 0;
  overflow: hidden;
  display: flex;
  flex-direction: column;
}

.project-preview {
  height: 190px;
  background: #1a1724;
  border-bottom: 1px solid var(--border);
  display: flex;
  align-items: center;
  justify-content: center;
}

.project-preview img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.screenshot-placeholder {
  text-align: center;
  padding: 1.5rem;
}

.screenshot-placeholder span {
  display: block;
  font-family: var(--font-mono);
  font-size: 0.78rem;
  color: var(--pink);
  margin-bottom: 0.35rem;
}

.project-body {
  padding: 1.5rem;
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  flex: 1;
}

.project-body p {
  color: var(--text-muted);
  font-size: 0.93rem;
}

.project-links {
  margin-top: auto;
  padding-top: 0.5rem;
}

.meta-line {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  font-family: var(--font-mono);
  font-size: 0.78rem;
  color: var(--pink);
  margin-bottom: 0.4rem;
}

.stack {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.timeline-item {
  padding: 1.25rem 0;
  border-bottom: 1px solid var(--border);
}

.institution {
  color: var(--pink-soft);
  font-size: 0.92rem;
  margin: 0.25rem 0 0.5rem;
}

.subhead {
  margin-bottom: 1rem;
}

.leadership-block {
  margin-top: 4rem;
}

/* CV & Contact */
.cv-box {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 2rem;
}

.cv-actions,
.contact-links {
  display: flex;
  flex-wrap: wrap;
  gap: 0.9rem;
}

/* Footer */
.footer {
  border-top: 1px solid var(--border);
  padding: 2rem 0;
}

.footer-inner {
  display: flex;
  justify-content: space-between;
  color: var(--text-muted);
  font-size: 0.88rem;
}

.footer-inner a {
  color: var(--pink);
  text-decoration: none;
}

.muted {
  color: var(--text-muted);
}

/* Responsive */
@media (max-width: 960px) {
  .hero-grid,
  .about-grid,
  .two-col,
  .skills-grid,
  .projects-grid,
  .three-col {
    grid-template-columns: 1fr;
  }

  .cv-box {
    flex-direction: column;
    align-items: flex-start;
  }
}

@media (max-width: 720px) {
  .nav-links {
    display: none;
    position: absolute;
    top: 72px;
    left: 0;
    right: 0;
    background: var(--surface);
    border-bottom: 1px solid var(--border);
    flex-direction: column;
    padding: 1.25rem 5%;
    gap: 1rem;
  }

  .nav-links.open {
    display: flex;
  }

  .menu-toggle {
    display: inline-block;
  }
}
`;

export const STANDALONE_JS = `/* =====================================================
   Siwar Ghammem — Portfolio Interactions (script.js)
   ===================================================== */

document.addEventListener('DOMContentLoaded', () => {
  // 1. Dynamic footer year
  const yearEl = document.getElementById('year');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  // 2. Mobile navigation menu toggle
  const menuToggle = document.getElementById('menuToggle');
  const navLinks = document.getElementById('navLinks');

  if (menuToggle && navLinks) {
    menuToggle.addEventListener('click', () => {
      navLinks.classList.toggle('open');
    });

    navLinks.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('open');
      });
    });
  }

  // 3. Interactive Skills Filter Tabs
  const tabButtons = document.querySelectorAll('.tab-btn');
  const skillGroups = document.querySelectorAll('.skill-group');

  tabButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = btn.getAttribute('data-tab');

      tabButtons.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');

      skillGroups.forEach((group) => {
        const groupName = group.getAttribute('data-group');
        if (target === 'all' || target === groupName) {
          group.style.display = 'block';
        } else {
          group.style.display = 'none';
        }
      });
    });
  });

  // 4. Active navigation link highlight on scroll
  const sections = document.querySelectorAll('main section[id]');
  const navAnchors = document.querySelectorAll('.nav-links a');

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute('id');
          navAnchors.forEach((a) => {
            a.classList.toggle('active', a.getAttribute('href') === '#' + id);
          });
        }
      });
    },
    { rootMargin: '-40% 0px -50% 0px' }
  );

  sections.forEach((sec) => observer.observe(sec));
});
`;
