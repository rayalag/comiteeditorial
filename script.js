document.addEventListener("DOMContentLoaded", function () {
  const menuBtn = document.querySelector("[data-menu-btn]");
  const nav = document.querySelector("[data-main-nav]");
  if (!menuBtn || !nav) return;
  menuBtn.addEventListener("click", () => {
    // Toggle visibility on small screens only; Tailwind handles md+
    if (window.matchMedia("(max-width: 767px)").matches) {
      nav.classList.toggle("hidden");
      // if hidden removed, ensure it's display block on small screens
      if (!nav.classList.contains("hidden")) {
        nav.classList.add("block");
      } else {
        nav.classList.remove("block");
      }
    }
  });
});
