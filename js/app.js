(function () {
  const main = document.getElementById("main");
  const siteNav = document.getElementById("site-nav");
  const introEl = document.getElementById("intro");
  const chooserEl = document.getElementById("chooser");

  document.title = PORTFOLIO.siteTitle;

  let introDismissed = false;
  let worksVisible = false;

  function encodeAssetPath(path) {
    return path
      .split("/")
      .map((part) => encodeURIComponent(part))
      .join("/");
  }

  function escapeHtml(str) {
    return str
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function buildCaption(project) {
    return [
      project.architect,
      `${project.subtitle} — Coordinates: ${project.coordinates}`,
      `${project.location} — ${project.year}`,
    ].join("\n");
  }

  function formatCaption(text) {
    return text
      .split("\n")
      .map((line) => `<span>${escapeHtml(line)}</span>`)
      .join("");
  }

  function getProjectsByCategory(categoryId) {
    return PORTFOLIO.projects.filter((p) => p.category === categoryId);
  }

  function renderNav() {
    siteNav.innerHTML = `
      <button type="button" class="nav-brand" id="nav-home">Shadow Builder Studio</button>
      <button type="button" class="nav-link" data-nav="projects" id="nav-projects">Projects</button>
      <button type="button" class="nav-link nav-link-sub" data-nav="paperallel" data-target="paperallel">Paperallel</button>
      <button type="button" class="nav-link nav-link-sub" data-nav="unbuiltopia" data-target="unbuiltopia">Unbuiltopia</button>
    `;
  }

  function renderIntro() {
    const p = PORTFOLIO.profile;
    const bioZh = p.bioZh
      .map((line) => `<p class="intro-line intro-line-zh">${escapeHtml(line)}</p>`)
      .join("");
    const bioEn = p.bioEn
      .map((line) => `<p class="intro-line intro-line-en">${escapeHtml(line)}</p>`)
      .join("");

    introEl.innerHTML = `
      <button type="button" class="intro-panel" id="intro-trigger" aria-label="进入作品">
        <div class="intro-text">${bioZh}${bioEn}</div>
      </button>
    `;
  }

  function renderChooser() {
    const optionsHtml = PORTFOLIO.categories
      .map(
        (cat) => `
          <button type="button" class="chooser-option" data-target="${cat.id}">
            <h2 class="chooser-name">${escapeHtml(cat.name)}</h2>
            <p class="chooser-intro-zh">${escapeHtml(cat.introZh)}</p>
            <p class="chooser-intro-en">${escapeHtml(cat.introEn)}</p>
          </button>
        `
      )
      .join("");

    chooserEl.innerHTML = `<div class="chooser-inner">${optionsHtml}</div>`;
  }

  function renderCategoryHeader(category) {
    return `
      <header class="category-header">
        <h2 class="category-name">${escapeHtml(category.name)}</h2>
        <p class="category-intro-zh">${escapeHtml(category.introZh)}</p>
        <p class="category-intro-en">${escapeHtml(category.introEn)}</p>
      </header>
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

  function renderCategorySection(category) {
    const projects = getProjectsByCategory(category.id);
    const projectsHtml = projects.map(renderProject).join("");
    const emptyHtml =
      projects.length === 0
        ? `<p class="category-empty">暂无作品</p>`
        : "";

    return `
      <div id="${category.id}" class="category-section" data-section="${category.id}">
        ${renderCategoryHeader(category)}
        ${projectsHtml}
        ${emptyHtml}
      </div>
    `;
  }

  function renderMain() {
    return (
      PORTFOLIO.categories.map(renderCategorySection).join("") +
      `<footer class="site-footer">
        <a href="mailto:${PORTFOLIO.profile.email}">${escapeHtml(PORTFOLIO.profile.email)}</a>
      </footer>`
    );
  }

  renderNav();
  renderIntro();
  renderChooser();
  main.innerHTML = renderMain();

  function initCarousels() {
    document.querySelectorAll(".media-frame.carousel").forEach((frame) => {
      const total = parseInt(frame.dataset.total, 10);
      if (total <= 1 || frame.dataset.carouselReady) return;
      frame.dataset.carouselReady = "true";

      const images = Array.from(frame.querySelectorAll(".carousel-image"));
      const counter = frame.querySelector(".carousel-counter");
      const prevBtn = frame.querySelector(".carousel-hit-prev");
      const nextBtn = frame.querySelector(".carousel-hit-next");
      let current = 0;

      function show(index) {
        current = (index + total) % total;
        images.forEach((img, i) => img.classList.toggle("is-active", i === current));
        if (counter) counter.textContent = `${current + 1} / ${total}`;
      }

      prevBtn?.addEventListener("click", (e) => {
        e.preventDefault();
        e.stopPropagation();
        show(current - 1);
      });

      nextBtn?.addEventListener("click", (e) => {
        e.preventDefault();
        e.stopPropagation();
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

  function setActiveNav(navTarget) {
    document.querySelectorAll(".nav-link").forEach((link) => {
      const isActive = link.dataset.nav === navTarget;
      link.classList.toggle("is-active", isActive);
      if (isActive) link.setAttribute("aria-current", "page");
      else link.removeAttribute("aria-current");
    });
  }

  function getActiveSection() {
    if (!worksVisible) return "projects";

    const viewportMid = window.scrollY + window.innerHeight / 2;
    const sections = document.querySelectorAll(".category-section, .section-project");
    let active = "paperallel";

    sections.forEach((section) => {
      const top = section.offsetTop;
      const bottom = top + section.offsetHeight;
      if (viewportMid >= top && viewportMid < bottom) {
        active = section.dataset.section;
      }
    });

    if (active.startsWith("project-")) {
      const project = PORTFOLIO.projects.find((p) => p.id === active);
      return project?.category || active;
    }

    return active;
  }

  function scrollToSection(id, behavior = "smooth") {
    const target = document.getElementById(id);
    if (!target) return;
    target.scrollIntoView({ behavior, block: "start" });
  }

  function showChooser() {
    chooserEl.hidden = false;
    chooserEl.classList.remove("is-leaving");
    document.body.classList.add("is-chooser");
    document.body.classList.remove("is-works");
    worksVisible = false;
    setActiveNav("projects");
    window.scrollTo({ top: 0, behavior: "instant" });
  }

  function hideChooser() {
    chooserEl.classList.add("is-leaving");
    document.body.classList.remove("is-chooser");
    window.setTimeout(() => {
      chooserEl.hidden = true;
      chooserEl.classList.remove("is-leaving");
    }, 1000);
  }

  function showWorks(categoryId) {
    hideChooser();
    document.body.classList.add("is-works");
    worksVisible = true;
    setActiveNav(categoryId);

    window.setTimeout(() => {
      scrollToSection(categoryId, "smooth");
    }, 300);
  }

  function showIntro() {
    introDismissed = false;
    worksVisible = false;

    introEl.hidden = false;
    introEl.classList.remove("is-leaving");
    chooserEl.hidden = true;
    chooserEl.classList.remove("is-leaving");

    document.body.classList.remove("is-entered", "is-chooser", "is-works");
    window.scrollTo({ top: 0, behavior: "instant" });
    history.replaceState(null, "", window.location.pathname);
    setActiveNav("projects");
  }

  function enterFromIntro() {
    if (introDismissed) return;
    introDismissed = true;

    introEl.classList.add("is-leaving");
    document.body.classList.add("is-entered");

    window.setTimeout(() => {
      introEl.hidden = true;
      showChooser();
    }, 1200);
  }

  document.getElementById("intro-trigger")?.addEventListener("click", enterFromIntro);

  document.querySelectorAll(".chooser-option").forEach((btn) => {
    btn.addEventListener("click", () => {
      if (!introDismissed) return;
      showWorks(btn.dataset.target);
    });
  });

  document.getElementById("nav-home")?.addEventListener("click", () => {
    if (!introDismissed) return;
    showChooser();
  });

  document.getElementById("nav-projects")?.addEventListener("click", () => {
    if (!introDismissed) return;
    showChooser();
  });

  document.querySelectorAll(".nav-link-sub").forEach((link) => {
    link.addEventListener("click", () => {
      if (!introDismissed) return;
      showWorks(link.dataset.target);
    });
  });

  let ticking = false;
  window.addEventListener(
    "scroll",
    () => {
      if (!worksVisible || ticking) return;
      ticking = true;
      window.requestAnimationFrame(() => {
        setActiveNav(getActiveSection());
        ticking = false;
      });
    },
    { passive: true }
  );

  window.addEventListener("load", () => {
    initCarousels();
    showIntro();
  });

  window.addEventListener("pageshow", (event) => {
    if (event.persisted) showIntro();
  });
})();
