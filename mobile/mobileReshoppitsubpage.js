(() => {
  const btn = document.querySelector(".menu-btn");
  const menu = document.querySelector(".menu");
  const overlay = document.querySelector(".menu-overlay");
  const closeBtn = document.querySelector(".menu-close");

  if (!btn || !menu || !overlay || !closeBtn) return;

  const openMenu = () => {
    menu.hidden = false;
    overlay.hidden = false;
    // add class after revealing so the animation won't dissapear
    requestAnimationFrame(() => menu.classList.add("is-open"));

    btn.setAttribute("aria-expanded", "true");
    document.body.style.overflow = "hidden"; // block scroll under menu
  };

  const closeMenu = () => {
    menu.classList.remove("is-open");
    btn.setAttribute("aria-expanded", "false");
    document.body.style.overflow = "";

    // hide after animation
    setTimeout(() => {
      menu.hidden = true;
      overlay.hidden = true;
    }, 230);
  };

  btn.addEventListener("click", () => {
    const isOpen = btn.getAttribute("aria-expanded") === "true";
    if (isOpen) closeMenu();
    else openMenu();
  });

  closeBtn.addEventListener("click", closeMenu);
  overlay.addEventListener("click", closeMenu);

  // esc close the menu
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && btn.getAttribute("aria-expanded") === "true") {
      closeMenu();
    }
  });
})();