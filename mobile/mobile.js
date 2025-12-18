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


/////////////scroll
document.addEventListener("DOMContentLoaded", () => {
  const btn = document.querySelector(".title-btn");
  const targetSection = document.querySelector(".cards");
  const header = document.querySelector(".m-header"); // my fixed header

  if (!btn || !targetSection) return;

  btn.addEventListener("click", (e) => {
    e.preventDefault();

    // navbar height (moment of the click)
    const navHeight = header ? header.offsetHeight : 0;

    // extra space under nav bar
    const extraOffset = 8;

    const targetY =
      targetSection.getBoundingClientRect().top +
      window.pageYOffset -
      navHeight -
      extraOffset;

    smoothScrollTo(targetY, 700);
  });

  function smoothScrollTo(target, duration) {
    const start = window.pageYOffset;
    const maxScroll =
      document.documentElement.scrollHeight - window.innerHeight;

    //so it won't go out of the content
    const clampedTarget = Math.max(0, Math.min(target, maxScroll));

    const distance = clampedTarget - start;
    let startTime = null;

    function animation(currentTime) {
      if (startTime === null) startTime = currentTime;
      const timeElapsed = currentTime - startTime;
      const progress = Math.min(timeElapsed / duration, 1);

      // easeInOutQuad
      const ease =
        progress < 0.5
          ? 2 * progress * progress
          : 1 - Math.pow(-2 * progress + 2, 2) / 2;

      window.scrollTo(0, start + distance * ease);

      if (progress < 1) requestAnimationFrame(animation);
    }

    requestAnimationFrame(animation);
  }
});
