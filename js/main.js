import {
  PROFILE,
  SKILL_CARDS,
  TOOLS_AND_LANGUAGES,
  PERSONAL_PROJECTS,
  OFFICE_PROJECTS,
  EXPERIENCE,
  EDUCATION
} from "./data.js";
import {
  initAnimations,
  animateFilteredPersonalProjects,
  refreshScrollTriggers,
  scrollToTarget
} from "./animations.js";

const THEME_KEY = "mathan_portfolio_theme";
let activePersonalFilter = "All";
let toastTimer = null;

document.addEventListener("DOMContentLoaded", () => {
  initTheme();
  renderExperienceAndOfficeProjects();
  renderPersonalFilterBar();
  renderPersonalProjects(activePersonalFilter);
  renderSkills();
  renderEducation();

  bindNavigation();
  bindPersonalFilters();
  bindCopyButtons();
  bindContactForm();

  initAnimations();
});

/* ==========================================================================
   Theme Toggle
   ========================================================================== */
function initTheme() {
  const saved = localStorage.getItem(THEME_KEY);
  const theme = saved === "light" || saved === "dark" ? saved : "dark";
  applyTheme(theme);

  document.getElementById("theme-toggle")?.addEventListener("click", () => {
    const current = document.documentElement.getAttribute("data-theme") || "dark";
    const next = current === "dark" ? "light" : "dark";
    applyTheme(next);
    localStorage.setItem(THEME_KEY, next);
  });
}

function applyTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);
  const sun = document.getElementById("theme-icon-sun");
  const moon = document.getElementById("theme-icon-moon");
  const btn = document.getElementById("theme-toggle");

  if (theme === "light") {
    sun?.setAttribute("hidden", "");
    moon?.removeAttribute("hidden");
    btn?.setAttribute("aria-label", "Switch to dark theme");
  } else {
    moon?.setAttribute("hidden", "");
    sun?.removeAttribute("hidden");
    btn?.setAttribute("aria-label", "Switch to light theme");
  }
}

/* ==========================================================================
   Renderers
   ========================================================================== */
function renderExperienceAndOfficeProjects() {
  const timeline = document.getElementById("experience-timeline");
  if (!timeline) return;

  EXPERIENCE.forEach((exp) => {
    const group = document.createElement("div");
    group.className = "exp-group";

    const companyProjects = OFFICE_PROJECTS.filter((p) => p.company === exp.company);
    const cardsHtml = companyProjects
      .map((project) => {
        const bulletsHtml = (project.highlights || [])
          .map((item) => `<li>${escapeHtml(item)}</li>`)
          .join("");

        const stackHtml = (project.stack || [])
          .map((tech) => `<span class="tech-pill">${escapeHtml(tech)}</span>`)
          .join("");

        const validLinks = (project.links || []).filter(
          (l) => l.url && l.url.trim() !== "" && l.url.trim() !== "#"
        );

        const footerHtml = validLinks.length
          ? `<div class="office-card-footer">${validLinks
              .map(
                (l) =>
                  `<a href="${escapeHtml(l.url)}" target="_blank" rel="noopener noreferrer" class="btn-pill btn-pill--outline btn-pill--sm">${escapeHtml(l.label)} &#8599;</a>`
              )
              .join("")}</div>`
          : "";

        return `
          <article class="office-card">
            <div class="office-card-body">
              <span class="office-thumb-badge">${escapeHtml(project.category)}</span>
              <h4 class="office-card-title">${escapeHtml(project.title)}</h4>
              <ul class="office-bullets">${bulletsHtml}</ul>
              <div class="tools-pill-strip">${stackHtml}</div>
            </div>
            ${footerHtml}
          </article>
        `;
      })
      .join("");

    const hasUrl = exp.url && exp.url.trim() !== "" && exp.url.trim() !== "#";
    const companyHtml = hasUrl
      ? `<a href="${escapeHtml(exp.url)}" target="_blank" rel="noopener noreferrer" class="company-link">${escapeHtml(exp.company)} <span class="company-link-arrow" aria-hidden="true">&#8599;</span></a>`
      : escapeHtml(exp.company);

    group.innerHTML = `
      <div class="timeline-item">
        <span class="timeline-node" aria-hidden="true"></span>
        <div class="timeline-head">
          <h3 class="timeline-company">${companyHtml}</h3>
          <span class="timeline-period">${escapeHtml(exp.period)}</span>
        </div>
        <div class="timeline-role">${escapeHtml(exp.role)}</div>
        <div class="timeline-loc">${escapeHtml(exp.location)}</div>
      </div>
      <div class="office-grid">${cardsHtml}</div>
    `;

    timeline.appendChild(group);
  });
}

function renderPersonalFilterBar() {
  const bar = document.getElementById("personal-filter-bar");
  if (!bar) return;

  const categories = ["All", ...new Set(PERSONAL_PROJECTS.map((p) => p.category))];
  bar.innerHTML = categories
    .map(
      (cat) => `
      <button
        type="button"
        class="filter-tab"
        data-personal-filter="${escapeHtml(cat)}"
        aria-pressed="${cat === activePersonalFilter ? "true" : "false"}"
      >${escapeHtml(cat)}</button>
    `
    )
    .join("");
}

function renderPersonalProjects(filter) {
  const grid = document.getElementById("personal-projects-grid");
  if (!grid) return;

  const items =
    filter === "All"
      ? PERSONAL_PROJECTS
      : PERSONAL_PROJECTS.filter((p) => p.category === filter);

  grid.innerHTML = items
    .map((project) => {
      const stackHtml = (project.stack || [])
        .map((s) => `<span class="tech-pill">${escapeHtml(s)}</span>`)
        .join("");

      const actionsHtml = (project.actions || [])
        .filter((a) => a.url && a.url.trim() !== "" && a.url.trim() !== "#")
        .map((btn) => {
          const variantClass =
            btn.variant === "yellow"
              ? "btn-pill--yellow"
              : btn.variant === "purple"
                ? "btn-pill--purple"
                : "btn-pill--outline";

          if (btn.download) {
            return `<a href="${escapeHtml(btn.url)}" download class="btn-pill btn-pill--sm ${variantClass}">${escapeHtml(btn.label)} &#8595;</a>`;
          }
          return `<a href="${escapeHtml(btn.url)}" target="_blank" rel="noopener noreferrer" class="btn-pill btn-pill--sm ${variantClass}">${escapeHtml(btn.label)} &#8599;</a>`;
        })
        .join("");

      const imgClass =
        project.category === "Mobile"
          ? "personal-card-img is-mobile-preview"
          : "personal-card-img";

      return `
        <article class="personal-card">
          <div class="personal-card-top">
            <div class="personal-card-media">
              <img
                src="${escapeHtml(project.image)}"
                alt="${escapeHtml(project.title)}"
                class="${imgClass}"
                loading="lazy"
              >
              <span class="personal-card-badge">${escapeHtml(project.category)}</span>
            </div>
            <div class="personal-card-body">
              <h3 class="personal-card-title">${escapeHtml(project.title)}</h3>
              <p class="personal-card-desc">${escapeHtml(project.summary)}</p>
              <div class="tools-pill-strip">${stackHtml}</div>
            </div>
          </div>
          ${actionsHtml ? `<div class="personal-card-actions">${actionsHtml}</div>` : ""}
        </article>
      `;
    })
    .join("");
}

function bindPersonalFilters() {
  const bar = document.getElementById("personal-filter-bar");
  if (!bar) return;

  bar.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-personal-filter]");
    if (!btn) return;

    const next = btn.getAttribute("data-personal-filter") || "All";
    if (next === activePersonalFilter) return;

    activePersonalFilter = next;
    bar.querySelectorAll("[data-personal-filter]").forEach((b) => {
      b.setAttribute("aria-pressed", b === btn ? "true" : "false");
    });

    renderPersonalProjects(activePersonalFilter);
    animateFilteredPersonalProjects();
    refreshScrollTriggers();
  });
}

function getSkillIconSvg(type) {
  const icons = {
    react: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="12" r="2.5"/><ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(30 12 12)"/><ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(90 12 12)"/><ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(150 12 12)"/></svg>`,
    angular: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M12 2L3 5.5L4.5 17.5L12 22L19.5 17.5L21 5.5L12 2Z"/><path d="M8.5 15L12 7L15.5 15M9.5 12.5H14.5"/></svg>`,
    mobile: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect width="12" height="20" x="6" y="2" rx="2"/><line x1="12" x2="12.01" y1="18" y2="18"/></svg>`,
    backend: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/><path d="M3 12c0 1.66 4 3 9 3s9-1.34 9-3"/></svg>`
  };
  return icons[type] || icons.react;
}

function renderSkills() {
  const grid = document.getElementById("skills-cards-grid");
  const track = document.getElementById("tools-pill-strip");
  if (!grid || !track) return;

  grid.innerHTML = SKILL_CARDS.map(
    (skill) => `
      <article class="skill-card skill-card--${skill.accent}">
        <div class="skill-card-head">
          <div class="skill-icon-box skill-icon-box--${skill.accent}">${getSkillIconSvg(skill.icon)}</div>
          <div>
            <h3 class="skill-card-title">${escapeHtml(skill.title)}</h3>
            <p class="skill-card-sub">${escapeHtml(skill.subtitle)}</p>
          </div>
        </div>
        <div class="skill-progress-row">
          <div class="skill-bar-track" aria-hidden="true">
            <div class="skill-bar-fill skill-bar-fill--${skill.accent}" data-level="${skill.level}"></div>
          </div>
          <span class="skill-percent">${escapeHtml(skill.percent)}</span>
        </div>
      </article>
    `
  ).join("");

  const pillsMarkup = TOOLS_AND_LANGUAGES.map(
    (tool) => `<span class="tech-pill">${escapeHtml(tool)}</span>`
  ).join("");

  track.innerHTML = `
    <div class="skills-marquee-group">${pillsMarkup}</div>
    <div class="skills-marquee-group" aria-hidden="true">${pillsMarkup}</div>
  `;
}

function renderEducation() {
  const container = document.getElementById("education-card");
  if (!container) return;

  container.innerHTML = `
    <article class="edu-card">
      <div>
        <h3 class="edu-degree">${escapeHtml(EDUCATION.degree)}</h3>
        <p class="edu-school">${escapeHtml(EDUCATION.institution)}</p>
      </div>
      <div class="tools-pill-strip">
        <span class="tech-pill">${escapeHtml(EDUCATION.period)}</span>
        <span class="tech-pill">CGPA: ${escapeHtml(EDUCATION.cgpa)}</span>
      </div>
    </article>
  `;
}

/* ==========================================================================
   Navigation
   ========================================================================== */
function bindNavigation() {
  const menuBtn = document.getElementById("mobile-menu-btn");
  const drawer = document.getElementById("mobile-drawer");

  const closeDrawer = () => {
    drawer?.classList.remove("is-open");
    drawer?.setAttribute("aria-hidden", "true");
    menuBtn?.setAttribute("aria-expanded", "false");
  };

  menuBtn?.addEventListener("click", () => {
    const open = drawer?.classList.toggle("is-open");
    drawer?.setAttribute("aria-hidden", open ? "false" : "true");
    menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
  });

  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", (e) => {
      const href = anchor.getAttribute("href");
      if (!href || href === "#") return;
      e.preventDefault();
      closeDrawer();
      scrollToTarget(href);

      if (anchor.hasAttribute("data-scroll-contact")) {
        setTimeout(() => {
          document.getElementById("contact-name")?.focus({ preventScroll: true });
        }, 550);
      }
    });
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && drawer?.classList.contains("is-open")) {
      closeDrawer();
      menuBtn?.focus();
    }
  });
}

/* ==========================================================================
   Copy Email / Phone + Toast
   ========================================================================== */
function bindCopyButtons() {
  document.querySelectorAll("[data-copy]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const value = btn.getAttribute("data-copy");
      const label = btn.getAttribute("data-copy-label") || "Value";
      if (!value) return;

      try {
        await navigator.clipboard.writeText(value);
      } catch {
        const input = document.createElement("input");
        input.value = value;
        document.body.appendChild(input);
        input.select();
        document.execCommand("copy");
        document.body.removeChild(input);
      }
      showToast(`${label} copied: ${value}`);
    });
  });
}

function showToast(message) {
  const toast = document.getElementById("toast");
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add("is-visible");
  if (toastTimer) clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("is-visible"), 3000);
}

/* ==========================================================================
   Contact Form Validation
   ========================================================================== */
function bindContactForm() {
  const form = document.getElementById("contact-form");
  if (!form) return;

  const nameInput = document.getElementById("contact-name");
  const emailInput = document.getElementById("contact-email");
  const phoneInput = document.getElementById("contact-phone");
  const msgInput = document.getElementById("contact-message");

  const setErr = (input, id, msg) => {
    const el = document.getElementById(id);
    if (el) el.textContent = msg;
    input.setAttribute("aria-invalid", msg ? "true" : "false");
  };

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    let valid = true;

    const name = nameInput.value.trim();
    const email = emailInput.value.trim();
    const phone = phoneInput.value.trim();
    const msg = msgInput.value.trim();

    if (name.length < 2) {
      setErr(nameInput, "error-name", "Enter at least 2 characters.");
      valid = false;
    } else setErr(nameInput, "error-name", "");

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setErr(emailInput, "error-email", "Enter a valid email address.");
      valid = false;
    } else setErr(emailInput, "error-email", "");

    if (phone && !/^[+\d\s()-]{7,20}$/.test(phone)) {
      setErr(phoneInput, "error-phone", "Enter a valid phone number.");
      valid = false;
    } else setErr(phoneInput, "error-phone", "");

    if (msg.length < 10) {
      setErr(msgInput, "error-message", "Enter at least 10 characters.");
      valid = false;
    } else setErr(msgInput, "error-message", "");

    if (!valid) return;

    const subject = encodeURIComponent(`Portfolio Inquiry from ${name}`);
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\nPhone: ${phone || "N/A"}\n\n${msg}`);
    showToast("Opening your email client...");
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
    form.reset();
  });
}

function escapeHtml(str) {
  return String(str)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}
