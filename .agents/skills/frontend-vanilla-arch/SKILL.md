---
name: frontend-vanilla-arch
description: Pure HTML5, CSS3, and Vanilla JavaScript (ES6+) architecture, modular file organization, responsive design, and 60fps performance without frameworks.
---

# Vanilla Frontend Architecture Skill

## Tech Constraints
- **Allowed:** Pure HTML5, modern CSS3 (Grid, Flexbox, Custom Properties, `clamp()`), Vanilla JS (ES6+ modules), and GSAP via CDN.
- **Forbidden:** React, Angular, Vue, Tailwind CDN, Bootstrap, jQuery, or build bundlers.

## Modular File Structure
- `index.html` — Semantic landmarks, SEO metadata, JSON-LD.
- `css/tokens.css` — Theme variables, typography, spacing, z-index.
- `css/style.css` — Layout, components, responsive breakpoints, reduced-motion rules.
- `js/data.js` — Single source of truth for Projects, Experience, Skills, and Education.
- `js/animations.js` — GSAP + ScrollTrigger choreography wrapped in `gsap.matchMedia()`.
- `js/main.js` — Theme toggle, mobile nav drawer, project category filter, Case Study modal, form validation, and one-click copy email/phone toast.

## Performance
- Animate only GPU-composited properties (`transform`, `opacity`, `clip-path`).
- Use `defer` on scripts, `preconnect` for fonts/CDNs, and call `ScrollTrigger.refresh()` after filter changes.
