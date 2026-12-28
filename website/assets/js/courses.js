const grid = document.getElementById("courseGrid");
const search = document.getElementById("courseSearch");
const categoryFilter = document.getElementById("categoryFilter");
const emptyState = document.getElementById("emptyState");
let courses = [];
const courseIcons = {
  "23MAT313":"∑","23AID111":"{ }","23PHY114":"≈","23AID201":"∿",
  "23CHY115":"◆","23AID213":"CPU","23AID215":"UI","23AID204":"AVL","23AID212":"IoT"
};

function renderCourses() {
  const term = search.value.trim().toLowerCase();
  const category = categoryFilter.value;
  const visible = courses.filter(course =>
    [course.code, course.name, course.category, course.description].join(" ").toLowerCase().includes(term) &&
    (category === "all" || course.category === category)
  );
  grid.innerHTML = visible.map(course => `
    <a class="course-card course-card-link" data-course="${escapeHtml(course.code)}" href="course.html?code=${encodeURIComponent(course.code)}">
      <span class="course-card-icon" aria-hidden="true">${courseIcons[course.code] || "•"}</span>
      <span class="course-code">${escapeHtml(course.code)}</span>
      <h2>${escapeHtml(course.name)}</h2>
      <p>${escapeHtml(course.description)}</p>
      <span class="course-card-stats"><span>${course.resourceCount || 0} resources</span><span>1 project</span></span>
      <span class="card-link">View course <span aria-hidden="true">→</span></span>
    </a>`).join("");
  emptyState.classList.toggle("hidden", visible.length > 0);
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, char => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  }[char]));
}

Promise.all([fetch("courses.json"), fetch("resources-index.json").catch(() => null)])
  .then(async ([response, resourceResponse]) => {
    if (!response.ok) throw new Error("Course catalogue is unavailable.");
    courses = await response.json();
    if (resourceResponse && resourceResponse.ok) {
      const resources = await resourceResponse.json();
      courses = courses.map(course => ({ ...course, resourceCount: resources[course.code]?.length || 0 }));
    }
    [...new Set(courses.map(course => course.category))].sort().forEach(category => {
      const option = document.createElement("option");
      option.value = category;
      option.textContent = category;
      categoryFilter.appendChild(option);
    });
    renderCourses();
  })
  .catch(error => {
    grid.innerHTML = `<p class="empty-state">${escapeHtml(error.message)} Please try again later.</p>`;
  });

search.addEventListener("input", renderCourses);
categoryFilter.addEventListener("change", renderCourses);
