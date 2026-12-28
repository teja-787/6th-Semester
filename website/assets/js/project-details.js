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
      <article><h3>Problem statement and motivation</h3><p>The project makes a course concept observable through a controlled input and verifiable result. Its purpose is learning and demonstration, not clinical, engineering, scientific or institutional certification.</p></article>
      <article><h3>Objectives</h3><p>Demonstrate the course concept, accept meaningful input, validate invalid input, show understandable output and document assumptions.</p></article>
      <article><h3>Concepts and proposed solution</h3><p>The implementation maps directly to the course page concepts. The current solution uses the smallest practical browser or Java technology; unsupported external services are not simulated as if they were real.</p></article>
      <article><h3>System architecture</h3><p>The demonstration separates user input, calculation or state logic, visualisation and result display. Browser projects run locally; the Java project runs from the terminal.</p></article>
      <article><h3>Implementation and methodology</h3><p>Open the live demo to test valid and invalid inputs. Source code is linked from project metadata or the repository. The methodology and assumptions are stated on this page and in the course-specific implementation.</p></article>
      <article><h3>Results and visualisation</h3><p>Live output is intentionally separated from published or measured results. No performance claim is made unless the project page provides a reproducible calculation or dataset.</p></article>
      <article><h3>Installation and execution</h3><p>Browser projects require no paid API or backend. Open the HTML page directly through GitHub Pages or a local HTTP server. Java projects include exact compiler and runtime commands on their detail page.</p></article>
      <article><h3>Course outcome mapping</h3><p>Feature-to-outcome mapping is not claimed here until exact CO1-COx wording is verified from an official university syllabus or approved curriculum document.</p></article>
      <article><h3>Limitations and future improvements</h3><p>Assumptions, unavailable datasets, external packages and hardware limitations are documented. Future work may include official outcome verification, formal tests, larger datasets and reproducible exports.</p></article>
      <article><h3>Team contributions</h3><p>Verified member contributions should be recorded here when individual ownership is confirmed. No role or contribution is invented.</p></article>
      <article><h3>References</h3><p><a href="../ASSET_CREDITS.md">Asset and source notes</a> · <a href="../course.html">Course fundamentals</a> · <a href="index.html">Project gallery</a></p></article>
    </div>`;
  main.appendChild(section);
})();
