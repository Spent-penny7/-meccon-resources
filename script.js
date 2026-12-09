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
    ".section-header, .service-card, .why-content, .promise-box, .process-step, .gallery-item, .contact-info, .quote-form"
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

  // Email quote submission (to ezecelestin42@gmail.com)
  const quoteForm = document.getElementById("quote-form");
  const formStatus = document.getElementById("form-status");

  if (quoteForm && formStatus) {
    quoteForm.addEventListener("submit", async (event) => {
      event.preventDefault();

      const name = document.getElementById("client-name")?.value.trim() || "";
      const phone = document.getElementById("client-phone")?.value.trim() || "";
      const location = document.getElementById("client-location")?.value.trim() || "";
      const service = document.getElementById("service-type")?.value.trim() || "";
      const details = document.getElementById("project-details")?.value.trim() || "";

      if (!name || !phone || !location || !details) {
        formStatus.classList.remove("success");
        formStatus.classList.add("error");
        formStatus.textContent = "Please fill in your name, phone number, location, and project details.";
        return;
      }

      formStatus.classList.remove("error", "success");
      formStatus.textContent = "Sending your message to ezecelestin42@gmail.com...";

      try {
        const response = await fetch("https://formsubmit.co/ajax/ezecelestin42@gmail.com", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "Accept": "application/json",
          },
          body: JSON.stringify({
            _subject: `New Quote Inquiry from ${name} - MECCON RESOURCES LTD`,
            _template: "table",
            "Client Name": name,
            "Phone / WhatsApp": phone,
            "Project Location": location,
            "Service Requested": service,
            "Project Details": details,
          }),
        });

        if (response.ok) {
          formStatus.classList.add("success");
          formStatus.textContent = "Thank you! Your message has been sent directly to ezecelestin42@gmail.com. We will get back to you shortly.";
          quoteForm.reset();
        } else {
          throw new Error("Form submission error");
        }
      } catch (err) {
        console.error("Email send error:", err);
        formStatus.classList.add("error");
        formStatus.textContent = "Unable to send email automatically. Please call or WhatsApp us at 0803 877 4133.";
      }
    });
  }

  // --- Photo & Video Gallery Filtering ---
  const filterBtns = document.querySelectorAll(".gallery-filters .filter-btn");
  const categoryGroups = Array.from(document.querySelectorAll(".gallery-category-group"));
  const galleryItems = Array.from(document.querySelectorAll(".gallery-item"));

  const getVisibleItems = () => galleryItems.filter((item) => {
    const parentGroup = item.closest(".gallery-category-group");
    const groupVisible = !parentGroup || !parentGroup.classList.contains("is-filtered-out");
    const itemVisible = !item.classList.contains("is-filtered-out");
    return groupVisible && itemVisible;
  });

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.getAttribute("data-filter");

      filterBtns.forEach((b) => {
        b.classList.remove("active");
        b.setAttribute("aria-selected", "false");
      });
      btn.classList.add("active");
      btn.setAttribute("aria-selected", "true");

      categoryGroups.forEach((group) => {
        const groupCat = group.getAttribute("data-category-group");
        if (filter === "all" || filter === "video" || groupCat === filter) {
          group.classList.remove("is-filtered-out");
        } else {
          group.classList.add("is-filtered-out");
        }
      });

      galleryItems.forEach((item) => {
        const categories = (item.getAttribute("data-category") || "").split(" ");
        if (filter === "all") {
          item.classList.remove("is-filtered-out");
        } else if (filter === "video") {
          if (categories.includes("video")) {
            item.classList.remove("is-filtered-out");
          } else {
            item.classList.add("is-filtered-out");
          }
        } else {
          if (categories.includes(filter)) {
            item.classList.remove("is-filtered-out");
          } else {
            item.classList.add("is-filtered-out");
          }
        }
      });
    });
  });

  // --- Gallery Lightbox Modal ---
  const lightboxModal = document.getElementById("lightbox-modal");
  const lightboxBackdrop = document.getElementById("lightbox-backdrop");
  const lightboxClose = document.getElementById("lightbox-close");
  const lightboxPrev = document.getElementById("lightbox-prev");
  const lightboxNext = document.getElementById("lightbox-next");
  const mediaContainer = document.getElementById("lightbox-media-container");
  const lightboxCategory = document.getElementById("lightbox-category");
  const lightboxTitle = document.getElementById("lightbox-title");
  const lightboxLocation = document.getElementById("lightbox-location");
  const lightboxDesc = document.getElementById("lightbox-desc");
  const lightboxQuoteBtn = document.getElementById("lightbox-quote-btn");

  let currentIndex = 0;

  const renderLightboxItem = (item) => {
    if (!item) return;
    const type = item.getAttribute("data-type");
    const title = item.getAttribute("data-title") || "";
    const location = item.getAttribute("data-location") || "";
    const desc = item.getAttribute("data-desc") || "";
    const category = item.querySelector(".gallery-badge")?.textContent || "";
    const videoSrc = item.getAttribute("data-video-src");

    if (lightboxTitle) lightboxTitle.textContent = title;
    if (lightboxLocation) lightboxLocation.textContent = location;
    if (lightboxDesc) lightboxDesc.textContent = desc;
    if (lightboxCategory) lightboxCategory.textContent = category;

    if (lightboxQuoteBtn) {
      lightboxQuoteBtn.addEventListener("click", () => {
        closeLightbox();
        const serviceSelect = document.getElementById("service-type");
        if (serviceSelect && category) {
          const matchOption = Array.from(serviceSelect.options).find(
            (opt) => opt.value.toLowerCase().includes(category.toLowerCase().split(" ")[0])
          );
          if (matchOption) serviceSelect.value = matchOption.value;
        }
      });
    }

    if (!mediaContainer) return;
    mediaContainer.innerHTML = "";

    if (type === "video" && videoSrc) {
      const videoEl = document.createElement("video");
      videoEl.src = videoSrc;
      videoEl.controls = true;
      videoEl.autoplay = true;
      videoEl.playsInline = true;
      videoEl.className = "lightbox-video-player";
      mediaContainer.appendChild(videoEl);

      const playPromise = videoEl.play();
      if (playPromise !== undefined) {
        playPromise.catch((err) => {
          // Fallback if browser blocks unmuted autoplay
          console.warn("Autoplay fallback:", err);
          videoEl.muted = true;
          videoEl.play().catch(() => {});
        });
      }
    } else {
      const thumbArt = item.querySelector(".thumb-art");
      if (thumbArt) {
        const clonedArt = thumbArt.cloneNode(true);
        clonedArt.classList.add("lightbox-cloned-art");
        mediaContainer.appendChild(clonedArt);
      }
    }
  };

  const openLightbox = (item) => {
    const visible = getVisibleItems();
    currentIndex = visible.indexOf(item);
    if (currentIndex === -1) currentIndex = 0;

    renderLightboxItem(visible[currentIndex]);
    if (lightboxModal) {
      lightboxModal.classList.add("active");
      lightboxModal.setAttribute("aria-hidden", "false");
      document.body.classList.add("lightbox-open");
    }
  };

  const closeLightbox = () => {
    if (!lightboxModal) return;
    lightboxModal.classList.remove("active");
    lightboxModal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("lightbox-open");
    if (mediaContainer) {
      const video = mediaContainer.querySelector("video");
      if (video) video.pause();
      mediaContainer.innerHTML = "";
    }
  };

  const navigateLightbox = (direction) => {
    const visible = getVisibleItems();
    if (visible.length === 0) return;

    if (direction === "next") {
      currentIndex = (currentIndex + 1) % visible.length;
    } else {
      currentIndex = (currentIndex - 1 + visible.length) % visible.length;
    }
    renderLightboxItem(visible[currentIndex]);
  };

  // Attach click events to gallery items
  galleryItems.forEach((item) => {
    const viewBtn = item.querySelector(".view-btn");
    const playTrigger = item.querySelector(".play-trigger");
    const thumb = item.querySelector(".gallery-thumb");

    [viewBtn, playTrigger, thumb].forEach((el) => {
      if (el) {
        el.addEventListener("click", (e) => {
          e.stopPropagation();
          openLightbox(item);
        });
      }
    });
  });

  if (lightboxClose) lightboxClose.addEventListener("click", closeLightbox);
  if (lightboxBackdrop) lightboxBackdrop.addEventListener("click", closeLightbox);
  if (lightboxNext) lightboxNext.addEventListener("click", () => navigateLightbox("next"));
  if (lightboxPrev) lightboxPrev.addEventListener("click", () => navigateLightbox("prev"));

  document.addEventListener("keydown", (e) => {
    if (!lightboxModal || !lightboxModal.classList.contains("active")) return;
    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowRight") navigateLightbox("next");
    if (e.key === "ArrowLeft") navigateLightbox("prev");
  });
});

