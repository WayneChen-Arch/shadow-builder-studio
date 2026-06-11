(function () {
  const main = document.getElementById("main");
  const siteNav = document.getElementById("site-nav");

  document.title = PORTFOLIO.siteTitle;

  function encodeAssetPath(path) {
    return path
      .split("/")
      .map((part) => encodeURIComponent(part))
      .join("/");
  }

  function buildCaption(project) {
    const lines = [
      project.architect,
      `${project.subtitle} — Coordinates: ${project.coordinates}`,
      `${project.location} — ${project.year}`,
    ];
    return lines.join("\n");
  }

  function formatCaption(text) {
    return text
      .split("\n")
      .map((line) => `<span>${escapeHtml(line)}</span>`)
      .join("");
  }

  function escapeHtml(str) {
    return str
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function renderNav() {
    siteNav.innerHTML = `
      <span class="nav-brand">Shadow Builder Studio</span>
      <a class="nav-link" href="#about" data-nav="about">About</a>
      <a class="nav-link" href="#projects" data-nav="projects">Projects</a>
    `;
  }

  function renderProfile() {
    const p = PORTFOLIO.profile;
    const bioZhHtml = p.bioZh
      .map((line) => `<p class="profile-bio-zh">${escapeHtml(line)}</p>`)
      .join("");
    const bioEnHtml = p.bioEn
      .map((line) => `<p class="profile-bio-en">${escapeHtml(line)}</p>`)
      .join("");

    return `
      <section id="${p.id}" class="section section-profile" data-section="${p.id}">
        <div class="section-layout">
          <aside class="section-label">
            <h1 class="section-title">${escapeHtml(p.nameZh)}<br />${escapeHtml(p.nameEn)}</h1>
          </aside>
          <div class="section-content profile-content profile-content--studio">
            <div class="profile-intro">
              <div class="profile-bio">${bioZhHtml}${bioEnHtml}</div>
              <div class="profile-contact">
                <a href="mailto:${p.email}">${escapeHtml(p.email)}</a>
              </div>
            </div>
          </div>
        </div>
      </section>
    `;
  }

  function renderProjectGallery(project) {
    const images = project.images || [];
    const caption = formatCaption(buildCaption(project));
    const hasCarousel = images.length > 1;

    const slidesHtml = images
      .map(
        (src, index) => `
          <img
            class="carousel-image${index === 0 ? " is-active" : ""}"
            src="${encodeAssetPath(src)}"
            alt="${escapeHtml(project.title)} — ${index + 1}/${images.length}"
            width="1600"
            height="1200"
            loading="${index === 0 ? "eager" : "lazy"}"
            decoding="async"
            data-index="${index}"
          />
        `
      )
      .join("");

    const controlsHtml = hasCarousel
      ? `
          <button type="button" class="carousel-hit carousel-hit-prev" aria-label="上一张"></button>
          <button type="button" class="carousel-hit carousel-hit-next" aria-label="下一张"></button>
          <span class="carousel-counter" aria-live="polite">1 / ${images.length}</span>
        `
      : "";

    return `
      <figure class="media-block${hasCarousel ? " has-carousel" : ""}">
        <div class="media-frame carousel" data-total="${images.length}">
          ${slidesHtml}
          ${controlsHtml}
        </div>
        <figcaption class="media-caption">${caption}</figcaption>
      </figure>
    `;
  }

  function renderProject(project) {
    return `
      <section id="${project.id}" class="section section-project" data-section="${project.id}">
        <div class="project-gallery">
          ${renderProjectGallery(project)}
        </div>
      </section>
    `;
  }

  renderNav();
  main.innerHTML =
    `<div id="projects" class="projects-anchor" data-section="projects" aria-hidden="true"></div>` +
    PORTFOLIO.projects.map(renderProject).join("") +
    renderProfile();

  function initCarousels() {
    document.querySelectorAll(".media-frame.carousel").forEach((frame) => {
      const total = parseInt(frame.dataset.total, 10);
      if (total <= 1) return;

      const images = Array.from(frame.querySelectorAll(".carousel-image"));
      const counter = frame.querySelector(".carousel-counter");
      const prevBtn = frame.querySelector(".carousel-hit-prev");
      const nextBtn = frame.querySelector(".carousel-hit-next");
      let current = 0;

      function show(index) {
        current = (index + total) % total;
        images.forEach((img, i) => {
          img.classList.toggle("is-active", i === current);
        });
        if (counter) {
          counter.textContent = `${current + 1} / ${total}`;
        }
      }

      prevBtn?.addEventListener("click", (e) => {
        e.preventDefault();
        show(current - 1);
      });

      nextBtn?.addEventListener("click", (e) => {
        e.preventDefault();
        show(current + 1);
      });

      frame.addEventListener("keydown", (e) => {
        if (e.key === "ArrowLeft") {
          e.preventDefault();
          show(current - 1);
        } else if (e.key === "ArrowRight") {
          e.preventDefault();
          show(current + 1);
        }
      });

      frame.setAttribute("tabindex", "0");
    });
  }

  initCarousels();

  const navLinks = document.querySelectorAll(".nav-link");

  function defaultSectionId() {
    return "projects";
  }

  function isProjectsSection(sectionId) {
    return sectionId === "projects" || sectionId.startsWith("project-");
  }

  function setActiveNav(activeId) {
    navLinks.forEach((link) => {
      const navTarget = link.dataset.nav;
      const isActive = navTarget === activeId;
      link.classList.toggle("is-active", isActive);
      if (isActive) {
        link.setAttribute("aria-current", "page");
      } else {
        link.removeAttribute("aria-current");
      }
    });
  }

  function getActiveSection() {
    const viewportMid = window.scrollY + window.innerHeight / 2;
    const sections = document.querySelectorAll("[data-section]");
    let active = defaultSectionId();

    sections.forEach((section) => {
      if (section.id === "projects") return;
      const top = section.offsetTop;
      const bottom = top + section.offsetHeight;
      if (viewportMid >= top && viewportMid < bottom) {
        active = section.dataset.section;
      }
    });

    if (isProjectsSection(active)) {
      return "projects";
    }

    return active;
  }

  function scrollToSection(id, behavior = "instant") {
    const target = document.getElementById(id);
    if (!target) return;
    target.scrollIntoView({ behavior, block: "start" });
    setActiveNav(isProjectsSection(id) ? "projects" : id);
  }

  let ticking = false;
  window.addEventListener(
    "scroll",
    () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          setActiveNav(getActiveSection());
          ticking = false;
        });
        ticking = true;
      }
    },
    { passive: true }
  );

  window.addEventListener("hashchange", () => {
    const id = window.location.hash.slice(1) || defaultSectionId();
    scrollToSection(id, "instant");
  });

  window.addEventListener("load", () => {
    const id = window.location.hash.slice(1) || defaultSectionId();
    scrollToSection(id, "instant");
  });

  navLinks.forEach((link) => {
    link.addEventListener("click", (e) => {
      const id = link.getAttribute("href").slice(1);
      const target = document.getElementById(id);
      if (!target) return;
      e.preventDefault();
      history.pushState(null, "", `#${id}`);
      scrollToSection(id, "smooth");
    });
  });
})();
