/**
 * EliFort Engineering Limited — Site Runtime
 * Interior finishes · Material intelligence · Kampala
 * Refined interactions
 */
document.addEventListener("DOMContentLoaded", () => {
  "use strict";

  // Kampala clock
  const clocks = document.querySelectorAll(".status-clock");
  const tick = () => {
    if (!clocks.length) return;
    const t = new Intl.DateTimeFormat("en-GB", {
      timeZone: "Africa/Kampala",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: false,
    }).format(new Date());
    clocks.forEach((el) => (el.textContent = t + " EAT"));
  };
  tick();
  setInterval(tick, 1000);

  // Scroll progress + header elevation
  const header = document.querySelector(".site-header");
  window.addEventListener(
    "scroll",
    () => {
      const top = document.documentElement.scrollTop || document.body.scrollTop;
      const h =
        document.documentElement.scrollHeight -
        document.documentElement.clientHeight;
      const pct = h > 0 ? (top / h) * 100 : 0;
      document.documentElement.style.setProperty("--scroll-width", pct + "%");
      if (header) {
        header.classList.toggle("scrolled", top > 12);
      }
    },
    { passive: true }
  );

  // Mobile nav
  const toggle = document.querySelector(".menu-toggle");
  const links = document.querySelector(".nav-links");
  if (toggle && links) {
    toggle.addEventListener("click", () => {
      toggle.classList.toggle("open");
      links.classList.toggle("open");
      document.body.style.overflow = links.classList.contains("open")
        ? "hidden"
        : "";
    });
    links.querySelectorAll("a").forEach((a) => {
      a.addEventListener("click", () => {
        toggle.classList.remove("open");
        links.classList.remove("open");
        document.body.style.overflow = "";
      });
    });
  }

  // Project filters
  const filterBtns = document.querySelectorAll(".filter-btn");
  const cards = document.querySelectorAll(".project-card");
  if (filterBtns.length && cards.length) {
    filterBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        filterBtns.forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        const cat = btn.dataset.filter;
        cards.forEach((card) => {
          if (cat === "all" || card.dataset.category === cat) {
            card.classList.remove("hidden");
          } else {
            card.classList.add("hidden");
          }
        });
      });
    });
  }

  // Contact → WhatsApp
  const form = document.getElementById("contact-form");
  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = (form.querySelector('[name="name"]') || {}).value || "";
      const phone = (form.querySelector('[name="phone"]') || {}).value || "";
      const location =
        (form.querySelector('[name="location"]') || {}).value || "";
      const message =
        (form.querySelector('[name="message"]') || {}).value || "";
      const text = encodeURIComponent(
        `Hello EliFort Engineering,\n\nName: ${name}\nPhone: ${phone}\nLocation: ${location}\n\nProject details:\n${message}`
      );
      window.open(`https://wa.me/256755041880?text=${text}`, "_blank");
      setTimeout(() => {
        window.location.href = "thank-you.html";
      }, 400);
    });
  }

  // Reveal on scroll
  const reveals = document.querySelectorAll(".reveal");
  if (reveals.length && "IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    reveals.forEach((el) => io.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add("visible"));
  }

  // Floating WhatsApp button (site-wide, skip if already present)
  if (!document.querySelector(".wa-float")) {
    const wa = document.createElement("a");
    wa.href = "https://wa.me/256755041880";
    wa.target = "_blank";
    wa.rel = "noopener";
    wa.className = "wa-float";
    wa.setAttribute("aria-label", "Chat on WhatsApp");
    wa.title = "Chat on WhatsApp";
    wa.innerHTML = '<i class="fab fa-whatsapp"></i>';
    document.body.appendChild(wa);
  }
});
