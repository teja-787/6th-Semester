const grid = document.getElementById("courseGrid");
const searchInput = document.getElementById("searchInput");
const categoryFilter = document.getElementById("categoryFilter");
const visibleCount = document.getElementById("visibleCount");
const emptyState = document.getElementById("emptyState");
const modal = document.getElementById("courseModal");
const modalClose = document.getElementById("modalClose");
let courses = [];

const icons = {
  calculator: "∑", code: "{ }", atom: "⚛", chart: "⌁", flask: "⚗",
  monitor: "▣", palette: "◒", network: "⌘", cpu: "▦"
};

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, char => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  }[char]));
}

function renderCourses() {
  const term = searchInput.value.trim().toLowerCase();
  const category = categoryFilter.value;
  const filtered = courses.filter(course => {
    const matchesTerm = [course.code, course.name, course.category, course.description]
      .join(" ").toLowerCase().includes(term);
    return matchesTerm && (category === "all" || course.category === category);
  });

  grid.innerHTML = filtered.map(course => `
    <article class="course-card" tabindex="0" role="button"
      data-code="${escapeHtml(course.code)}" aria-label="Open ${escapeHtml(course.name)}">
      <div class="course-card-top">
        <span class="course-icon">${icons[course.icon] || "▦"}</span>
        <span class="course-arrow">↗</span>
      </div>
      <div class="course-code">${escapeHtml(course.code)}</div>
      <h3>${escapeHtml(course.name)}</h3>
      <p>${escapeHtml(course.description)}</p>
      <div class="course-card-bottom">
        <span class="category-pill">${escapeHtml(course.category)}</span>
        <span class="view-label">View materials →</span>
      </div>
    </article>`).join("");

  visibleCount.textContent = String(filtered.length).padStart(2, "0");
  emptyState.classList.toggle("hidden", filtered.length !== 0);
  grid.classList.toggle("hidden", filtered.length === 0);
}

function openCourse(course) {
  document.getElementById("modalCode").textContent = course.code;
  document.getElementById("modalTitle").textContent = course.name;
  document.getElementById("modalDescription").textContent = course.description;
  const materials = document.getElementById("modalMaterials");
  materials.innerHTML = course.materials.map(item => {
    const files = item.files || [];
    if (files.length) {
      return files.map(file => `
        <a class="material-link" href="${escapeHtml(course.folder + item.path + file.path)}" target="_blank" rel="noopener">
          ${escapeHtml(file.title)} <span>↗</span>
        </a>`).join("");
    }
    return `<div class="material-link material-empty">${escapeHtml(item.title)} <span>Coming soon</span></div>`;
  }).join("");
  document.getElementById("folderLink").classList.add("hidden");
  modal.classList.remove("hidden");
  modalClose.focus();
}

grid.addEventListener("click", event => {
  const card = event.target.closest(".course-card");
  if (!card) return;
  const course = courses.find(item => item.code === card.dataset.code);
  if (course) openCourse(course);
});
grid.addEventListener("keydown", event => {
  if (event.key !== "Enter" && event.key !== " ") return;
  const card = event.target.closest(".course-card");
  if (!card) return;
  event.preventDefault();
  const course = courses.find(item => item.code === card.dataset.code);
  if (course) openCourse(course);
});
searchInput.addEventListener("input", renderCourses);
categoryFilter.addEventListener("change", renderCourses);
modalClose.addEventListener("click", () => modal.classList.add("hidden"));
modal.addEventListener("click", event => {
  if (event.target === modal) modal.classList.add("hidden");
});
document.addEventListener("keydown", event => {
  if (event.key === "Escape") modal.classList.add("hidden");
  if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
    event.preventDefault();
    searchInput.focus();
  }
});

document.getElementById("menuButton").addEventListener("click", () => {
  document.getElementById("sidebar").classList.toggle("open");
});
document.querySelectorAll(".nav-link").forEach(link => {
  link.addEventListener("click", () => document.getElementById("sidebar").classList.remove("open"));
});

fetch("courses.json")
  .then(response => {
    if (!response.ok) throw new Error("Could not load course data");
    return response.json();
  })
  .then(data => {
    courses = data;
    const categories = [...new Set(courses.map(course => course.category))].sort();
    categories.forEach(category => {
      const option = document.createElement("option");
      option.value = category;
      option.textContent = category;
      categoryFilter.appendChild(option);
    });
    document.getElementById("courseStat").textContent = String(courses.length).padStart(2, "0");
    document.getElementById("navCourseCount").textContent = String(courses.length).padStart(2, "0");
    renderCourses();
  })
  .catch(() => {
    grid.innerHTML = '<div class="loading-state">Course data could not be loaded. Run this site through a local web server or GitHub Pages rather than opening the HTML file directly.</div>';
  });
