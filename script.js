
document.addEventListener("DOMContentLoaded", function () {
  const button = document.querySelector(".menu-btn");
  const nav = document.querySelector(".nav-links");
  if (button && nav) {
    button.addEventListener("click", function () {
      nav.classList.toggle("open");
      button.setAttribute("aria-expanded", nav.classList.contains("open"));
    });
  }
  const year = document.querySelector("[data-year]");
  if (year) year.textContent = new Date().getFullYear();
});
