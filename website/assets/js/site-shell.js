(function () {
  const projectPage = location.pathname.includes("/projects/");
  const root = projectPage ? "../" : "";
  if (!document.querySelector('link[rel="icon"]')) {
    const favicon = document.createElement("link");
    favicon.rel = "icon";
    favicon.type = "image/svg+xml";
    favicon.href = `${root}assets/images/branding/team15-favicon.svg`;
    document.head.appendChild(favicon);
  }
  if (!document.querySelector('meta[property="og:image"]')) {
    const ogImage = document.createElement("meta");
    ogImage.setAttribute("property", "og:image");
    ogImage.content = `${root}assets/images/branding/team15-favicon.svg`;
    document.head.appendChild(ogImage);
  }
  const page = location.pathname.split("/").pop() || "index.html";
  function currentNav() {
    return page === "courses.html" || page === "course.html" ? "courses"
      : page === "resources.html" ? "resources"
      : projectPage ? "projects"
      : page === "index.html" && location.hash === "#about" ? "about"
      : page === "index.html" && location.hash === "#team" ? "team"
      : page === "index.html" ? "home" : "";
  }

  const header = document.querySelector(".site-header");
  if (header) {
    header.innerHTML = `
      <a class="brand" href="${root}index.html" aria-label="Team 15 home">
        <span class="brand-mark">T15</span>
        <span><strong>TEAM 15</strong><small>6TH SEMESTER HUB</small></span>
      </a>
      <button class="menu-button" type="button" aria-expanded="false" aria-controls="primaryNav" aria-label="Open navigation">☰</button>
      <nav class="main-nav" id="primaryNav" aria-label="Main navigation">
        <a data-nav="home" href="${root}index.html">Home</a>
        <a data-nav="courses" href="${root}courses.html">Courses</a>
        <a data-nav="projects" href="${root}projects/index.html">Projects</a>
        <a data-nav="resources" href="${root}resources.html">Resources</a>
        <a data-nav="about" href="${root}index.html#about">About Us</a>
        <a data-nav="team" href="${root}index.html#team">Team 15</a>
        <button class="theme-toggle" type="button" aria-label="Switch to dark theme" title="Toggle light and dark theme">◐</button>
      </nav>`;
    const activeLink = header.querySelector(`[data-nav="${currentNav()}"]`);
    if (activeLink) activeLink.classList.add("active");
    window.addEventListener("hashchange", () => {
      header.querySelectorAll("[data-nav]").forEach(link => link.classList.toggle("active", link.dataset.nav === currentNav()));
    });

    const menuButton = header.querySelector(".menu-button");
    const nav = header.querySelector(".main-nav");
    menuButton.addEventListener("click", () => {
      const open = nav.classList.toggle("open");
      menuButton.setAttribute("aria-expanded", String(open));
    });

    const themeButton = header.querySelector(".theme-toggle");
    const storedTheme = localStorage.getItem("team15-theme");
    if (storedTheme === "dark") document.documentElement.dataset.theme = "dark";
    function updateThemeButton() {
      const dark = document.documentElement.dataset.theme === "dark";
      themeButton.textContent = dark ? "☀" : "◐";
      themeButton.setAttribute("aria-label", dark ? "Switch to light theme" : "Switch to dark theme");
    }
    updateThemeButton();
    themeButton.addEventListener("click", () => {
      const dark = document.documentElement.dataset.theme !== "dark";
      document.documentElement.dataset.theme = dark ? "dark" : "light";
      localStorage.setItem("team15-theme", dark ? "dark" : "light");
      updateThemeButton();
    });
  }

  const main = document.querySelector("main");
  if (main && !main.querySelector(".breadcrumbs") && (page === "course.html" || projectPage)) {
    const breadcrumb = document.createElement("nav");
    breadcrumb.className = "breadcrumbs";
    breadcrumb.setAttribute("aria-label", "Breadcrumb");
    if (page === "course.html") {
      breadcrumb.innerHTML = `<a href="${root}index.html">Home</a><span> / </span><a href="${root}courses.html">Courses</a><span> / </span><strong>Course fundamentals</strong>`;
    } else {
      const label = page === "index.html" ? "Project gallery" : document.title.split(/ - | — /)[0];
      breadcrumb.innerHTML = `<a href="${root}index.html">Home</a><span> / </span><a href="${root}projects/index.html">Projects</a><span> / </span><strong>${label}</strong>`;
    }
    main.insertBefore(breadcrumb, main.firstChild);
  }

  document.querySelectorAll("[data-current-year], .year").forEach(node => {
    node.textContent = new Date().getFullYear();
  });
  if (!document.querySelector(".site-footer")) {
    const footer = document.createElement("footer");
    footer.className = "site-footer";
    footer.innerHTML = `<div class="footer-bottom"><p>© <span data-current-year>${new Date().getFullYear()}</span> Team 15 — 6th Semester Academic & Project Hub. All rights reserved.</p><p>Course notes are introductory. Refer to official university materials for authoritative requirements.</p></div>`;
    document.body.appendChild(footer);
  }

  if (projectPage && !document.querySelector('script[src*="project-details.js"]')) {
    const detailsScript = document.createElement("script");
    detailsScript.src = "../assets/js/project-details.js";
    detailsScript.defer = true;
    document.body.appendChild(detailsScript);
  }

  document.querySelectorAll("main section, main article").forEach(element => {
    if (!element.classList.contains("hero")) element.classList.add("reveal");
  });
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    document.querySelectorAll(".reveal").forEach(element => observer.observe(element));
  } else {
    document.querySelectorAll(".reveal").forEach(element => element.classList.add("is-visible"));
  }
})();
