/* =====================================================
   JMD TUITION — SCRIPT.JS
   Handles: dark mode, mobile menu, scroll reveal,
   animated counters, back-to-top, contact form
   ===================================================== */

document.addEventListener("DOMContentLoaded", () => {
  /* ---------------------------------------------------
     1. LIGHT / DARK MODE TOGGLE (with localStorage)
  --------------------------------------------------- */
  const themeToggle = document.getElementById("themeToggle");
  const root = document.documentElement;

  // Load saved theme, or fall back to the user's system preference
  const savedTheme = localStorage.getItem("jmd-theme");
  const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;

  if (savedTheme) {
    root.setAttribute("data-theme", savedTheme);
  } else if (prefersDark) {
    root.setAttribute("data-theme", "dark");
  }

  themeToggle.addEventListener("click", () => {
    const current =
      root.getAttribute("data-theme") === "dark" ? "dark" : "light";
    const next = current === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", next);
    localStorage.setItem("jmd-theme", next);
  });

  /* ---------------------------------------------------
     2. MOBILE HAMBURGER MENU
  --------------------------------------------------- */
  const hamburger = document.getElementById("hamburger");
  const navLinks = document.getElementById("navLinks");

  hamburger.addEventListener("click", () => {
    hamburger.classList.toggle("active");
    navLinks.classList.toggle("open");
  });

  // Close the mobile menu whenever a nav link is clicked
  navLinks.querySelectorAll(".nav-link").forEach((link) => {
    link.addEventListener("click", () => {
      hamburger.classList.remove("active");
      navLinks.classList.remove("open");
    });
  });

  /* ---------------------------------------------------
     3. STICKY NAVBAR SHADOW ON SCROLL
  --------------------------------------------------- */
  const navbar = document.getElementById("navbar");
  window.addEventListener("scroll", () => {
    if (window.scrollY > 20) {
      navbar.style.boxShadow = "0 6px 24px rgba(0,0,0,0.08)";
    } else {
      navbar.style.boxShadow = "none";
    }
  });

  /* ---------------------------------------------------
     4. SCROLL REVEAL ANIMATIONS (fade-in on scroll)
  --------------------------------------------------- */
  const revealEls = document.querySelectorAll(".reveal");

  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          revealObserver.unobserve(entry.target); // animate once
        }
      });
    },
    { threshold: 0.15 },
  );

  revealEls.forEach((el) => revealObserver.observe(el));

  /* ---------------------------------------------------
     5. ANIMATED STAT COUNTERS
  --------------------------------------------------- */
  function animateCounter(el, target, duration = 1800) {
    let startTime = null;

    function step(timestamp) {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      // ease-out for a natural "settling" feel
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.floor(eased * target);

      if (progress < 1) {
        requestAnimationFrame(step);
      } else {
        el.textContent = target;
      }
    }
    requestAnimationFrame(step);
  }

  const counters = document.querySelectorAll("[data-target], [data-count]");

  const counterObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const el = entry.target;
          const target = parseInt(el.dataset.target || el.dataset.count, 10);
          animateCounter(el, target);
          counterObserver.unobserve(el);
        }
      });
    },
    { threshold: 0.5 },
  );

  counters.forEach((el) => counterObserver.observe(el));

  /* ---------------------------------------------------
     6. BACK TO TOP BUTTON
  --------------------------------------------------- */
  const backToTop = document.getElementById("backToTop");

  window.addEventListener("scroll", () => {
    if (window.scrollY > 500) {
      backToTop.classList.add("show");
    } else {
      backToTop.classList.remove("show");
    }
  });

  backToTop.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  /* ---------------------------------------------------
     7. CONTACT FORM SUBMISSION (front-end only)
  --------------------------------------------------- */
  const contactForm = document.getElementById("contactForm");
  const formSuccess = document.getElementById("formSuccess");

  contactForm.addEventListener("submit", (e) => {
    e.preventDefault();

    // In a real project this would send data to a server.
    // Here we simply confirm receipt and reset the form.
    formSuccess.classList.add("show");
    contactForm.reset();

    setTimeout(() => {
      formSuccess.classList.remove("show");
    }, 5000);
  });

  /* ---------------------------------------------------
     8. FOOTER YEAR (auto-updates)
  --------------------------------------------------- */
  document.getElementById("year").textContent = new Date().getFullYear();
});
