document.addEventListener("DOMContentLoaded", () => {
  const SERVICE_DESCRIPTIONS = {
    "Frameless Glass Installations":
      "Seamless toughened glass facades, balustrades, and architectural entrances engineered for clean sightlines.",
    "Luxury Shower Cubicles":
      "Custom hinged and sliding tempered glass shower enclosures with water-tight seals and refined hardware.",
    "Stainless Steel Rails & Gates":
      "Heavy-duty mirror and brushed stainless steel staircase rails, balcony guardrails, and custom gates.",
    "Office Demarcation Systems / Partitions":
      "Acoustic glass office partitions and modern workspace dividers balancing privacy with natural light.",
  };

  // Current year in footer
  const yearEl = document.getElementById("current-year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  // Mobile Sidebar Drawer
  const navToggle = document.querySelector(".nav-toggle");
  const mobileSidebar = document.getElementById("mobile-sidebar");
  const sidebarOverlay = document.getElementById("sidebar-overlay");
  const sidebarClose = document.getElementById("sidebar-close");

  const setSidebarOpen = (open) => {
    if (!mobileSidebar || !sidebarOverlay || !navToggle) return;
    mobileSidebar.classList.toggle("open", open);
    sidebarOverlay.classList.toggle("active", open);
    document.body.classList.toggle("sidebar-open", open);
    navToggle.setAttribute("aria-expanded", String(open));
    mobileSidebar.setAttribute("aria-hidden", String(!open));
    sidebarOverlay.setAttribute("aria-hidden", String(!open));
  };

  if (navToggle && mobileSidebar && sidebarOverlay) {
    navToggle.addEventListener("click", () => setSidebarOpen(true));
    sidebarOverlay.addEventListener("click", () => setSidebarOpen(false));

    if (sidebarClose) {
      sidebarClose.addEventListener("click", () => setSidebarOpen(false));
    }

    mobileSidebar.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => setSidebarOpen(false));
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && mobileSidebar.classList.contains("open")) {
        setSidebarOpen(false);
      }
    });
  }

  // Scroll-reveal animations with staggered timing
  const revealTargets = document.querySelectorAll(
    ".section-header, .service-card, .why-content, .promise-box, .process-step, .contact-info, .quote-form"
  );

  revealTargets.forEach((el, index) => {
    el.classList.add("reveal");
    const delay = (index % 4) * 90;
    el.style.setProperty("--reveal-delay", `${delay}ms`);
  });

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14, rootMargin: "0px 0px -30px 0px" }
    );

    revealTargets.forEach((el) => observer.observe(el));
  } else {
    revealTargets.forEach((el) => el.classList.add("is-visible"));
  }

  // Hero showcase service tabs with smooth fade
  const tabButtons = document.querySelectorAll(".tab-btn");
  const showcaseCaption = document.getElementById("showcase-caption");
  tabButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      tabButtons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      const service = btn.getAttribute("data-service");
      if (showcaseCaption && service && SERVICE_DESCRIPTIONS[service]) {
        showcaseCaption.classList.add("is-updating");
        window.setTimeout(() => {
          showcaseCaption.textContent = SERVICE_DESCRIPTIONS[service];
          showcaseCaption.classList.remove("is-updating");
        }, 160);
      }
    });
  });

  // Pre-select service when clicking "Request quote for ..."
  const serviceSelect = document.getElementById("service-type");
  document.querySelectorAll("[data-select-service]").forEach((link) => {
    link.addEventListener("click", () => {
      const selected = link.getAttribute("data-select-service");
      if (serviceSelect && selected) {
        serviceSelect.value = selected;
      }
    });
  });

  // Copy phone number buttons
  const copyFeedback = document.getElementById("copy-feedback");
  document.querySelectorAll(".copy-btn").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const number = btn.getAttribute("data-copy");
      if (!number) return;
      try {
        await navigator.clipboard.writeText(number);
        if (copyFeedback) {
          copyFeedback.textContent = `Copied ${number} to clipboard.`;
        }
      } catch {
        if (copyFeedback) {
          copyFeedback.textContent = `Call or WhatsApp: ${number}`;
        }
      }
    });
  });

  // WhatsApp quote submission
  const quoteForm = document.getElementById("quote-form");
  const formStatus = document.getElementById("form-status");

  if (quoteForm && formStatus) {
    quoteForm.addEventListener("submit", (event) => {
      event.preventDefault();

      const name = document.getElementById("client-name")?.value.trim() || "";
      const phone = document.getElementById("client-phone")?.value.trim() || "";
      const location = document.getElementById("client-location")?.value.trim() || "";
      const service = document.getElementById("service-type")?.value.trim() || "";
      const details = document.getElementById("project-details")?.value.trim() || "";

      if (!name || !phone || !location || !details) {
        formStatus.classList.add("error");
        formStatus.textContent = "Please fill in your name, phone number, location, and project details.";
        return;
      }

      formStatus.classList.remove("error");
      const message = [
        "Hello MECCON RESOURCES LTD, I would like to request a quote.",
        "",
        `Name: ${name}`,
        `Phone: ${phone}`,
        `Location: ${location}`,
        `Service: ${service}`,
        `Project Details: ${details}`,
      ].join("\n");

      const waUrl = `https://wa.me/2348038774133?text=${encodeURIComponent(message)}`;
      formStatus.textContent = "Opening WhatsApp with your project inquiry...";
      window.open(waUrl, "_blank", "noopener,noreferrer");
    });
  }
});
