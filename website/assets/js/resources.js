fetch("courses.json").then(r=>r.json()).then(courses=>{
  document.getElementById("courseGrid").innerHTML=courses.map(course=>`
    <article class="course-card"><div class="course-code">${course.code}</div><h3>${course.name}</h3><p>${course.description}</p><a href="course.html?code=${encodeURIComponent(course.code)}" style="display:inline-block;margin-top:14px;font-size:11px;color:#a4123f;text-decoration:none;font-weight:700">Open introductory notes →</a></article>`).join("");
});
