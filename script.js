// Fallback for future pages that use this shared script without the direct Google tag.
if (!document.querySelector('script[src*="googletagmanager.com/gtag/js?id=AW-18635061713"]')) {
  window.dataLayer = window.dataLayer || [];
  window.gtag = window.gtag || function () { window.dataLayer.push(arguments); };
  window.gtag("js", new Date());
  window.gtag("config", "AW-18635061713");
  const googleAdsTag = document.createElement("script");
  googleAdsTag.async = true;
  googleAdsTag.src = "https://www.googletagmanager.com/gtag/js?id=AW-18635061713";
  document.head.appendChild(googleAdsTag);
}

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
