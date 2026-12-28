const root = document.getElementById("courseGrid");
const safe = value => String(value).replace(/[&<>"']/g, char => ({
  "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;"
}[char]));

Promise.all([fetch("courses.json"), fetch("resources-index.json").catch(() => null)])
  .then(async ([courseResponse, indexResponse]) => {
    if (!courseResponse.ok) throw new Error("Course data could not be loaded.");
    const courses = await courseResponse.json();
    const index = indexResponse && indexResponse.ok   await indexResponse.json() : {};

    root.innerHTML = courses.map(course => {
      const files = index[course.code] || [];
      const links = files.map(file =>
        `<a href="${encodeURI(file.path)}" download>${safe(file.title)} · ${safe(file.category)} ↓</a>`
      ).join("");
      return `<article class="resource-course" id="${safe(course.code)}">
        <p class="course-code">${safe(course.code)}</p>
        <h2>${safe(course.name)}</h2>
        <p>${safe(course.description)}</p>
        <div class="resource-links">
          <a href="course.html code=${encodeURIComponent(course.code)}">Fundamentals & practice →</a>
          ${links}
        </div>
        ${files.length   "" : '<p class="resource-empty">No uploaded course files yet. Introductory notes are available.</p>'}
      </article>`;
    }).join("");
  })
  .catch(error => { root.textContent = error.message; });
