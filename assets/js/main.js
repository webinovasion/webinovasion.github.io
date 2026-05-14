async function loadComponent(id, file) {
  const response = await fetch(file);
  const data = await response.text();

  const target = document.getElementById(id);
  if (target) target.innerHTML = data;
}

function initObserver() {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("opacity-100", "translate-y-0");
          entry.target.classList.remove("opacity-0", "translate-y-6");
        }
      });
    },
    { threshold: 0.1 }
  );

  document.querySelectorAll(".card-anim").forEach((el) => {
    observer.observe(el);
  });
}

async function init() {
  await Promise.all([
    loadComponent("navbar", "./components/navbar.html"),
    loadComponent("footer", "./components/footer.html"),
  ]);

  // Load navbar script
  const script = document.createElement("script");
  script.src = "./assets/js/navbar.js";
  document.body.appendChild(script);

  // penting: tunggu DOM update setelah inject HTML
  requestAnimationFrame(() => {
    initObserver();
  });
}

// Jalankan setelah DOM siap
document.addEventListener("DOMContentLoaded", init);