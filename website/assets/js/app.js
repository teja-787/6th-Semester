const grid = document.getElementById("courseGrid");
const searchInput = document.getElementById("searchInput");
const categoryFilter = document.getElementById("categoryFilter");
const modal = document.getElementById("courseModal");
let courses = [];

const icons = {calculator:"∑",code:"{ }",atom:"⚛",chart:"⌁",flask:"⚗",monitor:"▣",palette:"◒",network:"⌘",cpu:"IoT"};
const escapeHtml = value => String(value).replace(/[&<>"']/g, char => ({ "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;" }[char]));

function renderCourses(){
  const term = searchInput.value.trim().toLowerCase();
  const category = categoryFilter.value;
  const filtered = courses.filter(course => {
    const matches = [course.code,course.name,course.category,course.description].join(" ").toLowerCase().includes(term);
    return matches && (category === "all" || course.category === category);
  });
  grid.innerHTML = filtered.map(course => `
    <article class="course-card" tabindex="0" role="button" data-code="${escapeHtml(course.code)}" aria-label="Open ${escapeHtml(course.name)}">
      <div class="course-card-top"><span class="course-icon">${icons[course.icon] || "▦"}</span><span class="course-arrow">↗</span></div>
      <div class="course-code">${escapeHtml(course.code)}</div><h3>${escapeHtml(course.name)}</h3><p>${escapeHtml(course.description)}</p>
    </article>`).join("");
  document.getElementById("emptyState").classList.toggle("hidden", filtered.length !== 0);
}

function openCourse(course){
  document.getElementById("modalCode").textContent = course.code;
  document.getElementById("modalTitle").textContent = course.name;
  document.getElementById("modalDescription").textContent = course.description;
  document.getElementById("fundamentalLink").href = "course.html?code=" + encodeURIComponent(course.code);
  document.getElementById("modalMaterials").innerHTML = course.materials.map(item => {
    if (item.files && item.files.length) return item.files.map(file =>
      `<a class="material-link" href="courses/${escapeHtml(course.code)}-${escapeHtml(course.name.toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/-$/,""))}/${escapeHtml(item.path)}${escapeHtml(file.path)}" target="_blank">${escapeHtml(file.title)} <span>↗</span></a>`
    ).join("");
    return `<div class="material-link">${escapeHtml(item.title)} <span>Coming soon</span></div>`;
  }).join("");
  modal.classList.remove("hidden");
  document.getElementById("modalClose").focus();
}

grid.addEventListener("click", event => {
  const card = event.target.closest(".course-card");
  if(card){ const course = courses.find(item => item.code === card.dataset.code); if(course) openCourse(course); }
});
grid.addEventListener("keydown", event => {
  if(event.key !== "Enter" && event.key !== " ") return;
  const card = event.target.closest(".course-card");
  if(card){ event.preventDefault(); const course = courses.find(item => item.code === card.dataset.code); if(course) openCourse(course); }
});
searchInput.addEventListener("input", renderCourses);
categoryFilter.addEventListener("change", renderCourses);
document.getElementById("modalClose").addEventListener("click", () => modal.classList.add("hidden"));
modal.addEventListener("click", event => { if(event.target === modal) modal.classList.add("hidden"); });
document.addEventListener("keydown", event => {
  if(event.key === "Escape") modal.classList.add("hidden");
  if((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k"){ event.preventDefault(); searchInput.focus(); }
});
document.getElementById("menuButton").addEventListener("click", event => {
  const nav = document.getElementById("mainNav");
  nav.classList.toggle("open");
  event.currentTarget.setAttribute("aria-expanded", nav.classList.contains("open"));
});
document.getElementById("currentYear").textContent = new Date().getFullYear();

fetch("courses.json").then(response => {
  if(!response.ok) throw new Error("Could not load courses");
  return response.json();
}).then(data => {
  courses = data;
  document.getElementById("courseStat").textContent = String(courses.length).padStart(2,"0");
  [...new Set(courses.map(course => course.category))].sort().forEach(category => {
    const option = document.createElement("option");
    option.value = category; option.textContent = category; categoryFilter.appendChild(option);
  });
  renderCourses();
}).catch(() => {
  grid.innerHTML = '<div class="empty-state"><strong>Course data could not be loaded</strong><p>Serve this website through GitHub Pages or a local HTTP server.</p></div>';
});
