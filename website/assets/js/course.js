const sources={
"23MAT313":"https://www.amrita.edu/course/btech-ai-mathematics-for-intelligent-systems-6/",
"23AID111":"https://www.amrita.edu/course/btech-ai-object-oriented-programming/",
"23PHY114":"https://www.amrita.edu/",
"23AID201":"https://www.amrita.edu/course/modelling-simulation-analysis/",
"23CHY115":"https://www.amrita.edu/course/btech-ai-introduction-to-materials-informatics/",
"23AID213":"https://www.amrita.edu/course/btech-ai-operating-systems/",
"23AID215":"https://www.amrita.edu/course/btech-ai-user-interface-design/",
"23AID204":"https://www.amrita.edu/course/advanced-data-structures-algorithm-analysis/",
"23AID212":"https://www.amrita.edu/course/btech-ai-introduction-to-iot/"
};
const fundamentals={
"23MAT313":["Neuro-symbolic AI combines learned patterns with explicit rules.","Symbolic reasoning applies logic and graph structures to represent facts.","Neural networks learn numerical representations from examples.","Knowledge graphs connect entities through typed relationships.","Markov Random Fields model dependencies using an undirected graph.","Explainable AI aims to make model decisions understandable."],
"23AID111":["Java fundamentals include types, operators, control flow and arrays.","The JVM executes platform-neutral bytecode.","Classes and objects group state and behaviour.","Encapsulation protects data behind methods.","Inheritance supports reuse; polymorphism enables interchangeable behaviour.","Interfaces define contracts; exceptions handle failure paths."],
"23PHY114":["This course combines mechanics principles with computation.","The public course page may give inconsistent or incomplete details, so official syllabus verification is required.","Core study should emphasise force, motion, coordinate systems and numerical methods.","Validate formulas and outcomes with official university materials before assessments."],
"23AID201":["A mathematical model represents a real system using variables and equations.","Dynamic systems change state over time.","Bond graphs connect energy flow across physical domains.","Transfer functions describe input-output relationships in linear systems.","First-order systems approach equilibrium with a time constant.","Second-order systems can be overdamped, critically damped or underdamped."],
"23CHY115":["Materials informatics combines materials science with data methods.","Datasets connect composition and processing to properties.","Molecular dynamics follows atoms over simulated time.","Monte Carlo methods use controlled randomness to estimate outcomes.","Density functional theory estimates electronic structure.","Machine learning can help predict properties and guide material discovery."],
"23AID213":["An operating system manages processes, memory, storage and devices.","The kernel provides controlled access to hardware.","A process is an executing program; a thread is a unit of execution within it.","FCFS, SJF and Round Robin are common CPU scheduling policies.","Semaphores coordinate shared resources.","Paging maps virtual addresses to physical memory."],
"23AID215":["Semantic HTML communicates structure to browsers and assistive tools.","CSS selectors target elements and the box model controls layout.","Flexbox and Grid solve one-dimensional and two-dimensional layout problems.","The DOM is a live representation of a page.","Event listeners react to user actions.","Form validation gives users clear, accessible feedback."],
"23AID204":["A binary search tree keeps smaller keys left and larger keys right.","A heap provides efficient priority access.","Heap sort repeatedly removes the largest or smallest heap root.","AVL balancing uses rotations to maintain logarithmic height.","Hash tables map keys to buckets using hash functions.","Asymptotic notation compares growth beyond implementation details."],
"23AID212":["Sensors observe physical variables and actuators produce physical effects.","Microcontrollers run embedded control software.","Arduino is beginner-friendly; Raspberry Pi is a small Linux computer.","Wi-Fi and Bluetooth provide different ranges and energy trade-offs.","MQTT uses lightweight publish/subscribe messaging.","An IoT pipeline collects, transports, processes and visualises data."]
};
const examples={
"23MAT313":"<div class='formula'>Premise: It rains → ground is wet. It rains = true. Conclusion: ground is wet = true.</div><p>A simple knowledge graph stores “student enrolled-in course” as a typed edge.</p>",
"23AID111":"<div class='formula'>class Book {<br>&nbsp; private boolean available;<br>&nbsp; public void issue() { available = false; }<br>}</div><p>This example demonstrates encapsulation: availability is changed only through a method.</p>",
"23PHY114":"<div class='formula'>No verified formula set is displayed until the official syllabus is confirmed.</div><p>Supplementary mechanics examples should be checked against the course page or teaching plan.</p>",
"23AID201":"<div class='formula'>First-order response: y(t) = yₓ + (y₀ − yₓ)e^(−t/τ)</div><p>For τ = 2 s and initial value 0 approaching 10, y(2) is about 6.32.</p>",
"23CHY115":"<div class='formula'>Property = f(composition, processing, microstructure)</div><p>A dataset can train a model to estimate hardness from measured features.</p>",
"23AID213":"<div class='formula'>Turnaround time = completion time − arrival time<br>Waiting time = turnaround time − burst time</div>",
"23AID215":"<div class='formula'>@media (max-width: 680px) { .grid { grid-template-columns: 1fr; } }</div>",
"23AID204":"<div class='formula'>binary search: O(log n) time in a sorted array<br>linear search: O(n) time</div>",
"23AID212":"<div class='formula'>Sensor → microcontroller → network gateway → MQTT broker → cloud dashboard</div>"
};
const practice={
"23MAT313":["Represent “Aparna studies OOP” as a knowledge-graph triple.","Explain why a hybrid symbolic/neural model can improve interpretability."],
"23AID111":["Create a Student class with private fields and getters.","Explain method overriding and one interface use case."],
"23PHY114":["Identify which official syllabus topics apply before using practice formulas.","Write a short list of quantities that need units and consistency checks."],
"23AID201":["Find the time constant from a first-order step response.","State the difference between a linear and nonlinear system."],
"23CHY115":["Identify a feature and target property in a materials dataset.","Explain the difference between molecular dynamics and Monte Carlo sampling."],
"23AID213":["Compute waiting time for FCFS processes with given arrival and burst times.","Compare paging and segmentation."],
"23AID215":["Build a one-column mobile layout using CSS Grid.","Add accessible form validation for a required email."],
"23AID204":["Construct an AVL tree and show a required rotation.","Explain average and worst-case hash-table lookup."],
"23AID212":["Draw a three-layer IoT architecture.","Compare MQTT and a direct HTTP request for sensor telemetry."]
};
fetch("courses.json").then(r=>r.json()).then(courses=>{
 const code=new URLSearchParams(location.search).get("code");
 const course=courses.find(c=>c.code===code)||courses[0];
 const accents={"23MAT313":"#6366F1","23AID111":"#2563EB","23PHY114":"#0F766E","23AID201":"#7C3AED","23CHY115":"#059669","23AID213":"#EA580C","23AID215":"#DB2777","23AID204":"#0891B2","23AID212":"#D97706"};
 document.documentElement.style.setProperty("--course-accent",accents[course.code]||"#A4123F");
 document.title=course.code+" — "+course.name+" — Team 15";
 document.getElementById("courseCode").textContent=course.code+" · Team 15";
 document.getElementById("courseTitle").textContent=course.name;
 document.getElementById("courseOverview").textContent=course.description+" This introductory page explains beginner concepts and study strategies; it is not an official syllabus or substitute for university materials.";
 document.getElementById("officialSource").href=sources[course.code]||"https://www.amrita.edu/";
 document.getElementById("conceptGrid").innerHTML=(fundamentals[course.code]||["Consult the official course syllabus for the current course scope.","Use textbooks and faculty materials for authoritative definitions."]).map((text,i)=>`<article class="concept-card"><h3>${i+1}. Key concept</h3><p>${text}</p></article>`).join("");
 document.getElementById("learningOutcomes").textContent="Official course-outcome numbers and wording are intentionally not reproduced until they are verified against an approved Amrita curriculum or syllabus document. These introductory notes cover the supplied course fundamentals only.";
 document.getElementById("examples").innerHTML=examples[course.code]||"<p>Review worked examples from official course materials.</p>";
 document.getElementById("practice").innerHTML=(practice[course.code]||["Summarise one core topic in your own words.","Create a small worked example."]).map(q=>`<div>${q}</div>`).join("");
 document.getElementById("resources").innerHTML=`<li><a href="${sources[course.code]||"https://www.amrita.edu/"}" target="_blank" rel="noopener">Official Amrita source</a></li><li><a href="resources.html#${course.code}">Browse available course files</a></li><li>Faculty-prescribed textbooks and lab briefs</li>`;
 const projectLinks={
  "23MAT313":"projects/neuro-symbolic.html",
  "23AID111":"projects/library.html",
  "23PHY114":"projects/beam-analysis.html",
  "23AID201":"projects/mass-spring.html",
  "23CHY115":"projects/materials-explorer.html",
  "23AID213":"projects/cpu-scheduler.html",
  "23AID215":"projects/task-planner.html",
  "23AID204":"projects/data-structures.html",
  "23AID212":"projects/traffic-management.html"
 };
 document.getElementById("related").innerHTML=projectLinks[course.code]?`<a class="fundamental-link" href="${projectLinks[course.code]}">Open course demonstration →</a>`:"<a class=\"fundamental-link\" href=\"projects/index.html\">Open project gallery →</a>";
 const year=document.querySelector(".year");
 if(year) year.textContent=new Date().getFullYear();
});
