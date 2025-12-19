document.addEventListener("DOMContentLoaded", () => {
  /* ===== MOBILE MENU ===== */
  const menuToggle = document.getElementById("menuToggle");
  const navMenu = document.getElementById("navMenu");

  if (menuToggle && navMenu) {
    menuToggle.addEventListener("click", () => {
      navMenu.classList.toggle("active");
      menuToggle.classList.toggle("active");
    });
  }

  /* ===== FORM VALIDATION (SAFE) ===== */
  const form = document.querySelector(".quote-form");
  const errorBox = document.getElementById("error-box");
  const successBox = document.getElementById("success-box");

  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();

      if (!form.checkValidity()) {
        successBox?.classList.add("hidden");
        errorBox?.classList.remove("hidden");
        return;
      }

      errorBox?.classList.add("hidden");
      successBox?.classList.remove("hidden");

      setTimeout(() => {
        successBox?.classList.add("hidden");
      }, 4000);

      form.reset();
    });
  }

  /* ===== INTERSECTION OBSERVER ===== */
  const animatedElements = document.querySelectorAll(".fade-slide-right");

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("show");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.2 }
  );

  animatedElements.forEach((el) => observer.observe(el));
});
