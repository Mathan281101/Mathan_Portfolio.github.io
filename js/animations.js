/**
 * GSAP Motion Choreography
 * Follows gsap-core, gsap-timeline, gsap-scrolltrigger, gsap-plugins, and gsap-performance.
 * Triggers created in exact top-to-bottom page order:
 * Home -> About -> Experience -> Projects -> Skills -> Education -> Contact
 */

let mediaMatch = null;

function isReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function initAnimations() {
  if (typeof window.gsap === "undefined") return;

  const { gsap, ScrollTrigger, ScrollToPlugin } = window;
  if (ScrollTrigger && ScrollToPlugin) {
    gsap.registerPlugin(ScrollTrigger, ScrollToPlugin);
  } else if (ScrollTrigger) {
    gsap.registerPlugin(ScrollTrigger);
  }

  gsap.defaults({ duration: 0.65, ease: "power3.out" });

  if (mediaMatch) {
    mediaMatch.revert();
  }

  mediaMatch = gsap.matchMedia();

  mediaMatch.add(
    {
      isDesktop: "(min-width: 768px)",
      isMobile: "(max-width: 767px)",
      reduceMotion: "(prefers-reduced-motion: reduce)"
    },
    (context) => {
      const { reduceMotion } = context.conditions;

      if (reduceMotion) {
        gsap.set("[data-hero-stagger], [data-hero-blob], .hero-portrait-cutout", {
          clearProps: "all",
          autoAlpha: 1
        });
        document.querySelectorAll(".skill-bar-fill").forEach((bar) => {
          const level = Number(bar.getAttribute("data-level") || 0.85);
          gsap.set(bar, { scaleX: level });
        });
        gsap.set("#scroll-progress", { scaleX: 1 });
        gsap.set("#timeline-line", { scaleY: 1 });
        return;
      }

      // 1. Home (Hero) Entrance Timeline
      const heroTl = gsap.timeline({ defaults: { ease: "power3.out" } });
      heroTl
        .from("[data-hero-blob]", { scale: 0.72, autoAlpha: 0, duration: 0.85, ease: "back.out(1.4)" })
        .from(".hero-portrait-cutout", { y: 28, autoAlpha: 0, duration: 0.7 }, "<0.15")
        .from("[data-hero-stagger]", { y: 22, autoAlpha: 0, stagger: 0.1, duration: 0.6 }, 0.1);

      gsap.to("[data-floating-doodle]", {
        y: -7,
        rotation: "+=2",
        duration: 2.6,
        ease: "sine.inOut",
        yoyo: true,
        repeat: -1,
        stagger: 0.4
      });

      if (!ScrollTrigger) return;

      // Top Scroll Progress Bar
      gsap.to("#scroll-progress", {
        scaleX: 1,
        ease: "none",
        scrollTrigger: {
          trigger: document.documentElement,
          start: "top top",
          end: "bottom bottom",
          scrub: true
        }
      });

      // 2. About Section Reveal
      gsap.from(".about-blob-frame", {
        scale: 0.9,
        autoAlpha: 0,
        duration: 0.75,
        scrollTrigger: { trigger: "#about", start: "top 80%", once: true }
      });

      gsap.from(".about-stat-box", {
        y: 18,
        autoAlpha: 0,
        stagger: 0.12,
        duration: 0.5,
        scrollTrigger: { trigger: ".about-stats", start: "top 88%", once: true }
      });

      // 3. Experience & Office Projects Reveal
      gsap.from("#timeline-line", {
        scaleY: 0,
        ease: "none",
        scrollTrigger: {
          trigger: "#experience-timeline",
          start: "top 82%",
          end: "bottom 72%",
          scrub: 0.6
        }
      });

      const officeCards = gsap.utils.toArray(".office-card");
      if (officeCards.length) {
        gsap.set(officeCards, { autoAlpha: 0, y: 24 });
        ScrollTrigger.batch(officeCards, {
          start: "top 88%",
          once: true,
          onEnter: (batch) => {
            gsap.to(batch, {
              autoAlpha: 1,
              y: 0,
              stagger: 0.08,
              duration: 0.55,
              overwrite: true,
              clearProps: "transform"
            });
          }
        });
      }

      // 4. Personal Projects Grid Reveal
      const personalCards = gsap.utils.toArray(".personal-card");
      if (personalCards.length) {
        gsap.set(personalCards, { autoAlpha: 0, y: 24 });
        ScrollTrigger.batch(personalCards, {
          start: "top 88%",
          once: true,
          onEnter: (batch) => {
            gsap.to(batch, {
              autoAlpha: 1,
              y: 0,
              stagger: 0.1,
              duration: 0.55,
              overwrite: true,
              clearProps: "transform"
            });
          }
        });
      }

      // 5. Skills Cards + Animated Progress Bars + Seamless Tools Marquee
      const skillCards = gsap.utils.toArray(".skill-card");
      if (skillCards.length) {
        gsap.set(skillCards, { autoAlpha: 0, y: 24 });
        ScrollTrigger.batch(skillCards, {
          start: "top 86%",
          once: true,
          onEnter: (batch) => {
            gsap.to(batch, {
              autoAlpha: 1,
              y: 0,
              stagger: 0.1,
              duration: 0.55,
              overwrite: true,
              clearProps: "transform",
              onComplete: () => {
                batch.forEach((card) => {
                  const bar = card.querySelector(".skill-bar-fill");
                  if (bar) {
                    const level = Number(bar.getAttribute("data-level") || 0.85);
                    gsap.to(bar, { scaleX: level, duration: 0.85, ease: "power2.out" });
                  }
                });
              }
            });
          }
        });
      }

      const marqueeTrack = document.getElementById("tools-pill-strip");
      const marqueeViewport = marqueeTrack?.parentElement;
      if (marqueeTrack && marqueeViewport) {
        const marqueeTween = gsap.to(marqueeTrack, {
          xPercent: -50,
          duration: 30,
          ease: "none",
          repeat: -1
        });
        marqueeViewport.addEventListener("mouseenter", () => marqueeTween.pause());
        marqueeViewport.addEventListener("mouseleave", () => marqueeTween.resume());
      }

      // 6. Education Card Reveal
      gsap.from(".edu-card", {
        y: 22,
        autoAlpha: 0,
        duration: 0.6,
        scrollTrigger: { trigger: "#education", start: "top 86%", once: true }
      });

      // 7. Active Nav Link Highlighting on Scroll (Exact Section Order)
      const navLinks = document.querySelectorAll(".nav-link");
      ["#home", "#about", "#experience", "#projects", "#skills", "#education", "#contact"].forEach((id) => {
        const section = document.querySelector(id);
        if (!section) return;
        ScrollTrigger.create({
          trigger: section,
          start: "top 45%",
          end: "bottom 45%",
          onToggle: (self) => {
            if (!self.isActive) return;
            navLinks.forEach((link) => {
              link.classList.toggle("is-active", link.getAttribute("href") === id);
            });
          }
        });
      });

      ScrollTrigger.refresh();
    }
  );
}

export function animateFilteredPersonalProjects() {
  if (typeof window.gsap === "undefined" || isReducedMotion()) return;
  window.gsap.fromTo(
    ".personal-card",
    { autoAlpha: 0, y: 18 },
    { autoAlpha: 1, y: 0, stagger: 0.08, duration: 0.4, ease: "power2.out", clearProps: "transform" }
  );
}

export function refreshScrollTriggers() {
  if (window.ScrollTrigger) {
    window.ScrollTrigger.refresh();
  }
}

export function scrollToTarget(targetSelector) {
  const target = document.querySelector(targetSelector);
  if (!target) return;

  if (typeof window.gsap !== "undefined" && window.ScrollToPlugin && !isReducedMotion()) {
    window.gsap.to(window, {
      duration: 0.75,
      scrollTo: { y: target, offsetY: 76 },
      ease: "power3.inOut"
    });
  } else {
    target.scrollIntoView({ behavior: isReducedMotion() ? "auto" : "smooth" });
  }
}

