(function () {
  if (!location.pathname.includes("/projects/")) return;
  if (location.pathname.split("/").pop() === "index.html") return;
  if (document.querySelector(".project-requirements")) return;
  const main = document.querySelector("main");
  if (!main) return;

  const title = document.querySelector("h1")?.textContent.trim() || document.title;
  const section = document.createElement("section");
  section.className = "project-requirements";
  section.innerHTML = `
    <h2>Project record</h2>
    <div class="project-record-grid">
      <article><h3>Abstract</h3><p>${title} is an educational browser or Java demonstration created for the sixth-semester academic platform.</p></article>
      <article><h3>Course outcome mapping</h3><p>Feature-to-outcome mapping is intentionally not claimed here until the exact CO1-COx wording is verified from the official university syllabus or approved curriculum document.</p></article>
      <article><h3>Results and screenshots</h3><p>This project shows live interactive output or console execution. An animated model, console transcript or organised chart should be interpreted as an educational demonstration, not a published research result.</p></article>
      <article><h3>Limitations</h3><p>Model assumptions, unavailable datasets, external packages and simulation constraints are documented by the demonstration. No external hardware or laboratory result is implied unless stated on the page.</p></article>
      <article><h3>Future improvements</h3><p>Potential future work includes larger datasets, official course-outcome verification, formal tests, stronger validation and direct links to reproducible source data.</p></article>
      <article><h3>References</h3><p><a href="../ASSET_CREDITS.md">Asset and source notes</a> · <a href="../course.html">Return to course fundamentals</a></p></article>
    </div>`;
  main.appendChild(section);
})();
