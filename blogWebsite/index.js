//tiny JS for mobile menu toggle

const btn = document.getElementById("menu-toggle");
const mobile = document.getElementById("mobile-menu");
const hamburger = document.getElementById("hamburger");
const closeIcon = document.getElementById("close-icon");

btn.addEventListener("click", () => {
  const open = mobile.classList.toggle("hidden") === false;
  btn.setAttribute("aria-expanded", open);
  hamburger.classList.toggle("hidden");
  closeIcon.classList.toggle("hidden");
});
