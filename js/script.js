/**
 * EliFort Engineering Limited — Hardened Enterprise Runtime (2026)
 * Interior Architecture · Precision Finishes · Civil Engineering
 */
document.addEventListener("DOMContentLoaded", () => {
  "use strict";

  // 1. Kampala EAT Live Clock
  const clocks = document.querySelectorAll(".status-clock");
  const updateClock = () => {
    if (!clocks.length) return;
    try {
      const timeStr = new Intl.DateTimeFormat("en-GB", {
        timeZone: "Africa/Kampala",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: false,
      }).format(new Date());
      clocks.forEach((el) => {
        el.textContent = `${timeStr} EAT`;
      });
    } catch {
      clocks.forEach((el) => {
        el.textContent = "EAT";
      });
    }
  };
  updateClock();
  setInterval(updateClock, 1000);

  // 2. Scroll Progress & Sticky Header Elevation (rAF Throttled for 60fps)
  const header = document.querySelector(".site-header");
  let ticking = false;
  window.addEventListener(
    "scroll",
    () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const top = document.documentElement.scrollTop || document.body.scrollTop;
          const height =
            document.documentElement.scrollHeight -
            document.documentElement.clientHeight;
          const pct = height > 0 ? Math.min(100, Math.max(0, (top / height) * 100)) : 0;
          document.documentElement.style.setProperty("--scroll-width", `${pct}%`);
          if (header) {
            header.classList.toggle("scrolled", top > 12);
          }
          ticking = false;
        });
        ticking = true;
      }
    },
    { passive: true }
  );

  // 3. Mobile Navigation Drawer + Escape Key Accessibility
  const toggle = document.querySelector(".menu-toggle");
  const links = document.querySelector(".nav-links");
  if (toggle && links) {
    const closeMenu = () => {
      toggle.classList.remove("open");
      links.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
      document.body.style.overflow = "";
    };

    toggle.addEventListener("click", () => {
      const isOpen = toggle.classList.toggle("open");
      links.classList.toggle("open", isOpen);
      toggle.setAttribute("aria-expanded", String(isOpen));
      document.body.style.overflow = isOpen ? "hidden" : "";
    });

    links.querySelectorAll("a").forEach((anchor) => {
      anchor.addEventListener("click", closeMenu);
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && links.classList.contains("open")) {
        closeMenu();
        toggle.focus();
      }
    });
  }

  // 4. Interactive 3D Tilt on Spec Cube & Practice Cards (Desktop Pointer Devices)
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!prefersReducedMotion && window.matchMedia("(pointer: fine)").matches) {
    const tiltTargets = document.querySelectorAll(".spec-cube-card, .card, .project-card");
    tiltTargets.forEach((el) => {
      el.addEventListener("mousemove", (e) => {
        const rect = el.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;
        const maxTilt = el.classList.contains("spec-cube-card") ? 8 : 4;
        el.style.transform = `perspective(900px) rotateX(${(-y * maxTilt).toFixed(2)}deg) rotateY(${(x * maxTilt).toFixed(2)}deg) translateY(-4px)`;
      });
      el.addEventListener("mouseleave", () => {
        el.style.transform = "";
      });
    });
  }

  // 5. Portfolio Category Filtering
  const filterBtns = document.querySelectorAll(".filter-btn");
  const cards = document.querySelectorAll(".project-card");
  if (filterBtns.length && cards.length) {
    filterBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        filterBtns.forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        const category = btn.dataset.filter;
        cards.forEach((card) => {
          const match = category === "all" || card.dataset.category === category;
          card.classList.toggle("hidden", !match);
        });
      });
    });
  }

  // 6. Strict Input Sanitizer (XSS & Control-Character Hardening)
  const sanitizeInput = (str, maxLen = 500) => {
    if (typeof str !== "string") return "";
    return str
      .replace(/[<>]/g, "")
      .replace(/[\u0000-\u001F\u007F]/g, " ")
      .trim()
      .slice(0, maxLen);
  };

  // 7. Hardened Contact Form -> WhatsApp Routing
  const form = document.getElementById("contact-form");
  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();

      // Anti-bot honeypot check
      const honeypot = form.querySelector('[name="website_url"]');
      if (honeypot && honeypot.value.trim() !== "") {
        return;
      }

      const name = sanitizeInput((form.querySelector('[name="name"]') || {}).value, 80);
      const phone = sanitizeInput((form.querySelector('[name="phone"]') || {}).value, 25);
      const service = sanitizeInput((form.querySelector('[name="service"]') || {}).value, 80);
      const location = sanitizeInput((form.querySelector('[name="location"]') || {}).value, 80);
      const message = sanitizeInput((form.querySelector('[name="message"]') || {}).value, 1000);

      const digitsOnly = phone.replace(/\D/g, "");
      if (digitsOnly.length < 9) {
        alert("Please enter a valid phone or WhatsApp number (at least 9 digits).");
        return;
      }

      const payloadLines = [
        "Hello EliFort Engineering Limited,",
        "",
        `Name: ${name}`,
        `Phone: ${phone}`,
        service ? `Service Requested: ${service}` : null,
        `Site Location: ${location}`,
        "",
        "Project Brief:",
        message,
      ].filter(Boolean);

      const encodedText = encodeURIComponent(payloadLines.join("\n"));
      const waUrl = `https://wa.me/256755041880?text=${encodedText}`;

      window.open(waUrl, "_blank", "noopener,noreferrer");
      setTimeout(() => {
        window.location.href = "thank-you.html";
      }, 450);
    });
  }

  // 8. Scroll Reveal Observer
  const reveals = document.querySelectorAll(".reveal");
  if (reveals.length && "IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -24px 0px" }
    );
    reveals.forEach((el) => observer.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add("visible"));
  }

  // 9. Site-Wide Floating WhatsApp Button
  if (!document.querySelector(".wa-float")) {
    const waBtn = document.createElement("a");
    waBtn.href = "https://wa.me/256755041880";
    waBtn.target = "_blank";
    waBtn.rel = "noopener noreferrer";
    waBtn.className = "wa-float";
    waBtn.setAttribute("aria-label", "Chat with EliFort Engineering on WhatsApp");
    waBtn.title = "Chat on WhatsApp";

    const icon = document.createElement("i");
    icon.className = "fab fa-whatsapp";
    waBtn.appendChild(icon);

    document.body.appendChild(waBtn);
  }
});
