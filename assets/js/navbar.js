const menuBtn = document.getElementById("menu-btn");
const mobileMenu = document.getElementById("mobile-menu");
const navbar = document.getElementById("navbar-header");

let isOpen = false;

/* =========================
   MOBILE MENU TOGGLE
========================= */

menuBtn.addEventListener("click", () => {
  isOpen = !isOpen;

  mobileMenu.classList.toggle("max-h-0");
  mobileMenu.classList.toggle("max-h-[500px]");

  animateHamburger(isOpen);
});

/* =========================
   HAMBURGER ANIMATION
========================= */

function animateHamburger(open) {
  const lines = document.querySelectorAll(".menu-line");

  if (open) {
    lines[0].classList.add("translate-y-2", "rotate-45");
    lines[1].classList.add("opacity-0");
    lines[2].classList.add("-translate-y-2", "-rotate-45");
  } else {
    lines[0].classList.remove("translate-y-2", "rotate-45");
    lines[1].classList.remove("opacity-0");
    lines[2].classList.remove("-translate-y-2", "-rotate-45");
  }
}

/* =========================
   NAVBAR SCROLL EFFECT
========================= */

window.addEventListener("scroll", () => {

  if (window.scrollY > 20) {
    navbar.classList.add(
      "bg-slate-950/95",
      "shadow-lg",
      "shadow-black/20"
    );
  } else {
    navbar.classList.remove(
      "bg-slate-950/95",
      "shadow-lg",
      "shadow-black/20"
    );
  }

});