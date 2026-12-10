/* ==========================================================================
   Naveen Kumar S — Portfolio Interactions (Vanilla JS)
   ========================================================================== */

(function () {
  "use strict";

  const PROJECTS = {
    attendance: {
      code: "PROJECT 01",
      subtitle: "Role-Based Workforce Attendance",
      title: "Attendance Management System",
      description:
        "An attendance management application with employee, manager and admin dashboards.",
      features: [
        "Employee check-in and check-out.",
        "Attendance time recording.",
        "Leave request submission.",
        "Manager leave approval and rejection.",
        "Employee monthly attendance dashboard.",
        "Admin employee and manager management."
      ],
      specs: [
        ["User Roles", "Employee, Manager, Admin"],
        ["Backend", "Python & Django"],
        ["Database", "MySQL"],
        ["Frontend", "HTML, CSS, JavaScript"]
      ],
      stack: ["HTML", "CSS", "JavaScript", "Python", "Django", "MySQL"],
      github: "https://github.com/nxveenkumxr/naveen-attendance-management-system",
      live: null
    },
    "service-booking": {
      code: "PROJECT 02",
      subtitle: "Full-Stack Local Service Platform",
      title: "Local Service Booking System",
      description:
        "A full-stack web application connecting users with local service providers.",
      features: [
        "Service listings.",
        "User-friendly frontend.",
        "Service booking functionality.",
        "Backend processing.",
        "Database operations."
      ],
      specs: [
        ["Application Scope", "Users & Service Providers"],
        ["Backend", "Python & Django"],
        ["Database", "MySQL"],
        ["Frontend", "HTML, CSS, JavaScript"]
      ],
      stack: ["HTML", "CSS", "JavaScript", "Python", "Django", "MySQL"],
      github: null,
      live: null
    },
    grievance: {
      code: "PROJECT 03",
      subtitle: "CivicConnect Grievance & Tracking Portal",
      title: "Government Grievance Management System",
      description:
        "A web application that allows citizens to submit complaints and track their status.",
      features: [
        "Citizen registration and login.",
        "Complaint submission.",
        "Complaint status tracking.",
        "Admin dashboard.",
        "Department and officer management.",
        "Complaint assignment and status updates."
      ],
      specs: [
        ["User Roles", "Citizen, Officer, Department Head, Admin"],
        ["Backend", "Python & Django"],
        ["Database", "MySQL"],
        ["Frontend", "HTML, CSS, JavaScript, Bootstrap"]
      ],
      stack: ["HTML", "CSS", "JavaScript", "Bootstrap", "Python", "Django", "MySQL"],
      github: "https://github.com/nxveenkumxr/civicconnect",
      live: null
    }
  };

  function createEl(tag, className, text) {
    const el = document.createElement(tag);
    if (className) el.className = className;
    if (text !== undefined) el.textContent = text;
    return el;
  }

  function createIcon(name, extraClass) {
    const svgNS = "http://www.w3.org/2000/svg";
    const svg = document.createElementNS(svgNS, "svg");
    svg.setAttribute("class", extraClass ? `bi ${extraClass}` : "bi");
    svg.setAttribute("width", "1em");
    svg.setAttribute("height", "1em");
    svg.setAttribute("fill", "currentColor");
    svg.setAttribute("aria-hidden", "true");
    const use = document.createElementNS(svgNS, "use");
    use.setAttribute("href", `#bi-${name}`);
    svg.appendChild(use);
    return svg;
  }

  function buildProjectActionLinks(project, fullLabel) {
    const fragment = document.createDocumentFragment();
    if (project.live) {
      const liveLink = createEl("a", "btn btn-primary btn-sm");
      liveLink.href = project.live;
      liveLink.target = "_blank";
      liveLink.rel = "noopener noreferrer";
      liveLink.appendChild(createIcon("box-arrow-up-right", "me-1"));
      liveLink.appendChild(document.createTextNode("Live Demo"));
      fragment.appendChild(liveLink);
    }
    if (project.github) {
      const ghLink = createEl("a", "btn btn-outline-dark btn-sm");
      ghLink.href = project.github;
      ghLink.target = "_blank";
      ghLink.rel = "noopener noreferrer";
      const label = fullLabel ? "View Repository on GitHub" : "GitHub";
      ghLink.appendChild(createIcon("github", "me-1"));
      ghLink.appendChild(document.createTextNode(label));
      fragment.appendChild(ghLink);
    }
    if (!project.live && !project.github) {
      const note = createEl(
        "span",
        "small text-muted-custom",
        "Repository link is not publicly hosted for this project."
      );
      fragment.appendChild(note);
    }
    return fragment;
  }

  function renderProjectDetailPanel(key) {
    const project = PROJECTS[key];
    if (!project) return;

    const codeEl = document.getElementById("detailCode");
    const subtitleEl = document.getElementById("detailSubtitle");
    const titleEl = document.getElementById("detailTitle");
    const descEl = document.getElementById("detailDescription");
    const featuresEl = document.getElementById("detailFeatures");
    const specsEl = document.getElementById("detailSpecs");
    const stackEl = document.getElementById("detailStack");
    const linksEl = document.getElementById("detailLinks");

    if (!codeEl || !featuresEl || !specsEl || !stackEl || !linksEl) return;

    codeEl.textContent = project.code;
    subtitleEl.textContent = project.subtitle;
    titleEl.textContent = project.title;
    descEl.textContent = project.description;

    featuresEl.replaceChildren(
      ...project.features.map((feat) => createEl("li", "", feat))
    );

    specsEl.replaceChildren(
      ...project.specs.map(([term, val]) => {
        const row = createEl("div", "profile-meta-row");
        row.appendChild(createEl("dt", "", term));
        row.appendChild(createEl("dd", "", val));
        return row;
      })
    );

    stackEl.replaceChildren(
      ...project.stack.map((tech) => createEl("span", "stack-badge", tech))
    );

    linksEl.replaceChildren(buildProjectActionLinks(project, true));

    document.querySelectorAll("[data-detail-tab]").forEach((btn) => {
      const isActive = btn.dataset.detailTab === key;
      btn.classList.toggle("active", isActive);
      btn.setAttribute("aria-selected", String(isActive));
    });
  }

  function openProjectModal(key) {
    const project = PROJECTS[key];
    if (!project) return;

    document.getElementById("modalProjectCode").textContent = project.code;
    document.getElementById("projectModalLabel").textContent = project.title;
    document.getElementById("modalProjectDesc").textContent = project.description;

    const modalFeatures = document.getElementById("modalProjectFeatures");
    modalFeatures.replaceChildren(
      ...project.features.map((feat) => createEl("li", "", feat))
    );

    const modalStack = document.getElementById("modalProjectStack");
    modalStack.replaceChildren(
      ...project.stack.map((tech) => createEl("span", "stack-badge", tech))
    );

    const modalLinks = document.getElementById("modalProjectLinks");
    modalLinks.replaceChildren(buildProjectActionLinks(project, true));

    // Also sync the inline project details explorer
    renderProjectDetailPanel(key);

    const modalEl = document.getElementById("projectModal");
    if (window.bootstrap && window.bootstrap.Modal) {
      window.bootstrap.Modal.getOrCreateInstance(modalEl).show();
    } else {
      document.getElementById("project-details")?.scrollIntoView({ behavior: "smooth" });
    }
  }

  function initScrollBehavior() {
    const header = document.getElementById("siteHeader");
    const progress = document.getElementById("scrollProgress");
    const backToTop = document.getElementById("backToTopBtn");
    const navLinks = Array.from(document.querySelectorAll(".navbar-nav .nav-link"));
    const trackedSections = navLinks
      .map((link) => {
        const href = link.getAttribute("href");
        return href && href.startsWith("#") ? document.querySelector(href) : null;
      })
      .filter(Boolean);

    let ticking = false;

    function updateOnScroll() {
      ticking = false;
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      const pct = docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0;

      if (progress) progress.style.width = pct + "%";
      if (header) header.classList.toggle("scrolled", scrollTop > 16);
      if (backToTop) backToTop.classList.toggle("visible", scrollTop > 420);

      let currentId = "home";
      for (const sec of trackedSections) {
        if (scrollTop >= sec.offsetTop - 130) {
          currentId = sec.id;
        }
      }
      navLinks.forEach((link) => {
        link.classList.toggle("active", link.getAttribute("href") === "#" + currentId);
      });
    }

    window.addEventListener(
      "scroll",
      () => {
        if (!ticking) {
          ticking = true;
          window.requestAnimationFrame(updateOnScroll);
        }
      },
      { passive: true }
    );
    updateOnScroll();

    if (backToTop) {
      backToTop.addEventListener("click", () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    }
  }

  function initMobileNavClose() {
    const navCollapse = document.getElementById("primaryNav");
    if (!navCollapse) return;

    navCollapse.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        if (window.innerWidth < 992 && navCollapse.classList.contains("show") && window.bootstrap?.Collapse) {
          window.bootstrap.Collapse.getOrCreateInstance(navCollapse).hide();
        }
      });
    });
  }

  function initSkillFilters() {
    const filterButtons = document.querySelectorAll(".skill-filters .filter-btn");
    const cards = document.querySelectorAll(".skill-card-col");

    filterButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const filter = btn.dataset.filter;
        filterButtons.forEach((b) => {
          const active = b === btn;
          b.classList.toggle("active", active);
          b.setAttribute("aria-pressed", String(active));
        });

        cards.forEach((card) => {
          const match = filter === "all" || card.dataset.category === filter;
          card.classList.toggle("is-hidden", !match);
        });
      });
    });
  }

  function initProjectControls() {
    document.querySelectorAll("[data-detail-tab]").forEach((btn) => {
      btn.addEventListener("click", () => {
        renderProjectDetailPanel(btn.dataset.detailTab);
      });
    });

    document.querySelectorAll(".view-details-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        openProjectModal(btn.dataset.project);
      });
    });

    renderProjectDetailPanel("attendance");
  }

  function initCopyEmail() {
    const copyBtn = document.getElementById("copyEmailBtn");
    if (!copyBtn) return;

    copyBtn.addEventListener("click", async () => {
      const email = "naveenkumarsri785@gmail.com";
      try {
        await navigator.clipboard.writeText(email);
        copyBtn.replaceChildren(createIcon("check2"));
        copyBtn.setAttribute("aria-label", "Email copied");
        setTimeout(() => {
          copyBtn.replaceChildren(createIcon("clipboard"));
          copyBtn.setAttribute("aria-label", "Copy email address");
        }, 1800);
      } catch {
        window.location.href = "mailto:" + email;
      }
    });
  }

  function initResumePreviewLazyLoad() {
    const modalEl = document.getElementById("resumePreviewModal");
    const frame = document.getElementById("resumePreviewFrame");
    if (!modalEl || !frame) return;

    modalEl.addEventListener("show.bs.modal", () => {
      const targetSrc = frame.dataset.src;
      if (targetSrc && !frame.getAttribute("src")) {
        frame.setAttribute("src", targetSrc);
      }
    });
  }

  function initContactForm() {
    const form = document.getElementById("contactForm");
    const statusEl = document.getElementById("contactStatus");
    if (!form) return;

    const nameInput = document.getElementById("contactName");
    const emailInput = document.getElementById("contactEmail");
    const subjectInput = document.getElementById("contactSubject");
    const messageInput = document.getElementById("contactMessage");

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    function validateField(input, checkFn) {
      const valid = checkFn(input.value.trim());
      input.classList.toggle("is-invalid", !valid);
      input.classList.toggle("is-valid", valid);
      return valid;
    }

    const validators = [
      [nameInput, (v) => v.length >= 2],
      [emailInput, (v) => emailRegex.test(v)],
      [subjectInput, (v) => v.length >= 2],
      [messageInput, (v) => v.length >= 10]
    ];

    validators.forEach(([input, fn]) => {
      input.addEventListener("blur", () => validateField(input, fn));
      input.addEventListener("input", () => {
        if (input.classList.contains("is-invalid")) {
          validateField(input, fn);
        }
      });
    });

    form.addEventListener("submit", (event) => {
      event.preventDefault();
      let allValid = true;
      validators.forEach(([input, fn]) => {
        if (!validateField(input, fn)) allValid = false;
      });

      if (!allValid) {
        statusEl.textContent = "Please fix the highlighted fields before continuing.";
        statusEl.className = "small text-danger";
        return;
      }

      const name = nameInput.value.trim();
      const email = emailInput.value.trim();
      const subject = subjectInput.value.trim();
      const message = messageInput.value.trim();

      const body = `Name: ${name}\nEmail: ${email}\n\n${message}`;
      const mailtoUrl =
        "mailto:naveenkumarsri785@gmail.com" +
        "?subject=" + encodeURIComponent(subject) +
        "&body=" + encodeURIComponent(body);

      statusEl.textContent = "Validation passed — opening your email client...";
      statusEl.className = "small text-success fw-semibold";
      window.location.href = mailtoUrl;
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    const yearEl = document.getElementById("currentYear");
    if (yearEl) yearEl.textContent = String(new Date().getFullYear());

    initScrollBehavior();
    initMobileNavClose();
    initSkillFilters();
    initProjectControls();
    initCopyEmail();
    initResumePreviewLazyLoad();
    initContactForm();
  });
})();
