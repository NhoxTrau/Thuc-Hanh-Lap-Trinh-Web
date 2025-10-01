(function () {
  const toggle = document.querySelector("[data-nav-toggle]");
  const navLinks = document.getElementById("primary-navigation");

  if (!toggle || !navLinks) return;

  toggle.addEventListener("click", () => {
    const isOpen = toggle.getAttribute("aria-expanded") === "true";
    toggle.setAttribute("aria-expanded", String(!isOpen));

    if (isOpen) {
      delete navLinks.dataset.open;
    } else {
      navLinks.dataset.open = "true";
    }
  });

  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      if (window.innerWidth <= 900) {
        toggle.setAttribute("aria-expanded", "false");
        delete navLinks.dataset.open;
      }
    });
  });
})();
