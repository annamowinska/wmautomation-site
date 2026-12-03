const projectLogos = {
  BMW: "images/BMW.svg",
  FIAT: "images/FIAT.svg",
  MINI: "images/MINI.png",
  Volkswagen: "images/Volkswagen.png",
  Porsche: "images/Porsche.png",
};

const filterBrands = ["BMW", "Porsche" , "Volkswagen", "MINI", "FIAT"];
let allProjects = [];
let activeBrand = null;

function getLocalizedProjectField(project, field) {
  const value = project[field];
  if (typeof value === "string") return value;

  const language = document.documentElement.lang || "en";
  return value?.[language] ?? value?.en ?? Object.values(value ?? {})[0] ?? "";
}

const getProjectUiText = (key) => window.getProjectUiText?.(key) ?? key;

function fitHeroEyebrow() {
  const eyebrow = document.querySelector(".hero-copy .eyebrow");
  if (!eyebrow) return;

  eyebrow.style.removeProperty("font-size");
  const maxSize = Number.parseFloat(getComputedStyle(eyebrow).fontSize);
  if (!eyebrow.clientWidth || !maxSize) return;

  let low = 8;
  let high = maxSize;
  let best = low;

  for (let attempt = 0; attempt < 18; attempt += 1) {
    const size = (low + high) / 2;
    eyebrow.style.fontSize = `${size}px`;

    if (eyebrow.scrollWidth <= eyebrow.clientWidth + 1) {
      best = size;
      low = size;
    } else {
      high = size;
    }
  }

  eyebrow.style.fontSize = `${best}px`;
}

function fitHeroTitle() {
  const title = document.querySelector(".hero-title");
  if (!title) return;

  const lines = [...title.querySelectorAll(":scope > span")];
  title.style.removeProperty("font-size");
  let low = 18;
  let high = Number.parseFloat(getComputedStyle(title).fontSize);
  let best = low;

  for (let attempt = 0; attempt < 20; attempt += 1) {
    const size = (low + high) / 2;
    title.style.fontSize = `${size}px`;
    const fits = lines.every((line) => line.scrollWidth <= line.clientWidth + 1);

    if (fits) {
      best = size;
      low = size;
    } else {
      high = size;
    }
  }

  title.style.fontSize = `${best}px`;
}

window.fitHeroEyebrow = fitHeroEyebrow;
window.fitHeroTitle = fitHeroTitle;
window.addEventListener("resize", () => requestAnimationFrame(() => {
  fitHeroEyebrow();
  fitHeroTitle();
}));
document.fonts?.ready.then(fitHeroTitle);

function createProjectCard(project) {
  const projectName = getLocalizedProjectField(project, "name");
  const card = document.createElement("button");
  card.type = "button";
  card.className = "project-card";
  card.setAttribute("aria-expanded", "false");
  card.setAttribute("aria-label", `${project.period} — ${projectName}`);

  const logoArea = document.createElement("span");
  logoArea.className = "project-card-logo";
  logoArea.setAttribute("aria-hidden", "true");

  const logoPath = projectLogos[project.brand];
  if (logoPath) {
    const logo = document.createElement("img");
    logo.src = logoPath;
    logo.alt = "";
    logoArea.append(logo);
  } else {
    logoArea.textContent = project.brand;
  }

  const info = document.createElement("span");
  info.className = "project-card-info";

  const period = document.createElement("span");
  period.className = "project-year";
  period.textContent = project.period;

  const name = document.createElement("span");
  name.textContent = projectName;
  info.append(period, name);

  const details = document.createElement("span");
  details.className = "project-card-details";

  const heading = document.createElement("span");
  heading.className = "project-detail-heading";

  const detailPeriod = document.createElement("strong");
  detailPeriod.textContent = project.period;

  const detailName = document.createElement("span");
  detailName.textContent = projectName;
  heading.append(detailPeriod, detailName);

  const description = document.createElement("span");
  description.className = "project-description";
  description.textContent = getLocalizedProjectField(project, "description");

  const technologies = document.createElement("span");
  technologies.className = "project-technologies";
  const technologiesLabel = document.createElement("strong");
  technologiesLabel.textContent = getProjectUiText("projectTechnologiesLabel");
  technologies.append(
    technologiesLabel,
    document.createTextNode(getLocalizedProjectField(project, "technologies")),
  );

  details.append(heading, description, technologies);
  card.append(logoArea, info, details);

  card.addEventListener("click", () => {
    const expanded = card.getAttribute("aria-expanded") === "true";
    card.setAttribute("aria-expanded", String(!expanded));
  });

  return card;
}

function closeProjectCards(except) {
  document
    .querySelectorAll('.project-card[aria-expanded="true"]')
    .forEach((card) => {
      if (card !== except) card.setAttribute("aria-expanded", "false");
    });
}

document.addEventListener("click", (event) => {
  closeProjectCards(event.target.closest(".project-card"));
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeProjectCards(null);
});

function renderProjects() {
  const grid = document.getElementById("project-grid");
  const visibleProjects = activeBrand
    ? allProjects.filter((project) =>
        (project.brands || [project.brand]).includes(activeBrand),
      )
    : allProjects;

  grid.replaceChildren(...visibleProjects.map(createProjectCard));
}

function renderProjectFilters() {
  const filters = document.getElementById("project-filters");
  if (!filters) return;

  const makeFilterButton = (label, logoPath, brand) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "project-filter";
    const accessibleLabel = brand
      ? getProjectUiText("projectShowBrand").replace("{brand}", label)
      : getProjectUiText("projectsShowAll");
    button.setAttribute("aria-label", accessibleLabel);
    button.setAttribute("aria-pressed", String(activeBrand === brand));
    button.title = accessibleLabel;

    if (logoPath) {
      const logo = document.createElement("img");
      logo.src = logoPath;
      logo.alt = "";
      button.append(logo);
    } else {
      button.textContent = label;
    }

    button.addEventListener("click", () => {
      activeBrand = brand;
      renderProjectFilters();
      renderProjects();
    });
    return button;
  };

  const allButton = makeFilterButton(getProjectUiText("projectFilterAll"), null, null);
  allButton.classList.add("project-filter-all");
  filters.replaceChildren(allButton);

  for (const brand of filterBrands) {
    filters.append(makeFilterButton(brand, projectLogos[brand], brand));
  }
}

window.refreshProjects = () => {
  renderProjectFilters();
  renderProjects();
};

async function loadProjects() {
  const grid = document.getElementById("project-grid");
  if (!grid) return;

  try {
    const response = await fetch("data/projects.json");
    if (!response.ok) throw new Error(`HTTP ${response.status}`);

    allProjects = await response.json();
    renderProjectFilters();
    renderProjects();
  } catch (error) {
    console.error("Could not load projects:", error);
    grid.textContent = getProjectUiText("projectsLoadError");
  }
}

loadProjects();
fitHeroEyebrow();
fitHeroTitle();
