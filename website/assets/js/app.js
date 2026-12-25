document.getElementById("menuButton").addEventListener("click", event => {
  const nav = document.getElementById("mainNav");
  nav.classList.toggle("open");
  event.currentTarget.setAttribute("aria-expanded", nav.classList.contains("open"));
});
document.getElementById("currentYear").textContent = new Date().getFullYear();
