class ProjectsManager {
  constructor() {
    this.projects = [];
    this.isLoaded = false;
  }

  async loadProjects() {
    try {
      const response = await fetch(
        "https://api.github.com/users/dungphan294/repos?sort=pushed&direction=desc&per_page=30",
      );
      if (!response.ok) throw new Error(`GitHub API ${response.status}`);
      const repos = await response.json();
      this.projects = repos
        .filter(
          (r) => !r.fork && !r.full_name.includes("dungphan294.github.io"),
        )
        .slice(0, 20)
        .map((r) => this.mapRepo(r));
      this.isLoaded = true;
    } catch (error) {
      console.error("Error loading projects from GitHub:", error);
      this.projects = [];
      this.isLoaded = true;
    }
    return this.projects;
  }

  mapRepo(repo) {
    const lang = repo.language || "";
    return {
      id: repo.name,
      title: repo.name
        .replace(/[-_]/g, " ")
        .replace(/\b\w/g, (c) => c.toUpperCase()),
      category: this.languageToCategory(lang),
      links: { github: repo.html_url },
    };
  }

  languageToCategory(lang) {
    const map = {
      "C++": "systems",
      C: "systems",
      "C#": "systems",
      Python: "data",
      JavaScript: "web",
      TypeScript: "web",
      HTML: "web",
      CSS: "web",
      Dart: "mobile",
      Kotlin: "mobile",
      Swift: "mobile",
      TSQL: "data",
      PLpgSQL: "data",
      SQL: "data",
      'Jupyter Notebook': "data",
    };
    return map[lang] || "other";
  }

  generatePortfolioCard(project) {
    const previewImg = `https://opengraph.githubassets.com/1/dungphan294/${project.id}`;
    const i18nKey = `portfolio.cat-${project.category}`;
    const categoryLabel = globalThis.getTranslation
      ? globalThis.getTranslation(i18nKey)
      : project.category.charAt(0).toUpperCase() + project.category.slice(1);
    return `
      <li class="project-item active" data-filter-item data-category="${project.category}">
        <a href="${project.links.github}" target="_blank" rel="noopener">
          <figure class="project-img">
            <div class="project-item-icon-box">
              <ion-icon name="eye-outline"></ion-icon>
            </div>
            <img src="${previewImg}" alt="${project.title}" loading="lazy"
              onerror="this.parentElement.style.background='var(--jet)'">
          </figure>
          <h3 class="project-title">${project.title}</h3>
          <p class="project-category" data-i18n="${i18nKey}">${categoryLabel}</p>
        </a>
      </li>`;
  }

  async renderPortfolio(containerId = "portfolio-list") {
    if (!this.isLoaded) await this.loadProjects();
    const container = document.getElementById(containerId);
    if (!container) return;

    if (this.projects.length === 0) {
      container.innerHTML =
        '<li class="portfolio-error" data-i18n="portfolio.error">Could not load projects.</li>';
    } else {
      container.innerHTML = this.projects
        .map((p) => this.generatePortfolioCard(p))
        .join("");
      const cat =
        document.querySelector("[data-filter-btn].active")?.dataset
          .filterValue ?? "all";
      document.querySelectorAll("[data-filter-item]").forEach((item) => {
        item.classList.toggle(
          "active",
          cat === "all" || item.dataset.category === cat,
        );
      });
    }

    globalThis.reapplyCurrentLang?.();
    globalThis.animateCards?.();
  }
}

const projectsManager = new ProjectsManager();

document.addEventListener("DOMContentLoaded", () => {
  if (document.getElementById("portfolio-list")) {
    projectsManager.renderPortfolio();
  }
});

if (typeof module !== "undefined" && module.exports) {
  module.exports = ProjectsManager;
}
