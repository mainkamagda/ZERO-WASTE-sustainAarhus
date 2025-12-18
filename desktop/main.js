document.addEventListener("DOMContentLoaded", () => {
  const btn = document.querySelector(".title-btn");
  const strip = document.querySelector(".explore-strip");
  const header = document.querySelector(".site-header");
  const navHeight = header ? header.offsetHeight : 0;

  btn.addEventListener("click", (e) => {
    e.preventDefault();

    const target =
      strip.getBoundingClientRect().top +
      window.pageYOffset -
      navHeight;

    smoothScrollTo(target, 1200); // czas w ms
  });

  function smoothScrollTo(target, duration) {
    const start = window.pageYOffset;
    const distance = target - start;
    let startTime = null;

    function animation(currentTime) {
      if (!startTime) startTime = currentTime;
      const timeElapsed = currentTime - startTime;
      const progress = Math.min(timeElapsed / duration, 1);

      // easeInOut
      const ease = progress < 0.5
        ? 2 * progress * progress
        : 1 - Math.pow(-2 * progress + 2, 2) / 2;

      window.scrollTo(0, start + distance * ease);

      if (timeElapsed < duration) {
        requestAnimationFrame(animation);
      }
    }

    requestAnimationFrame(animation);
  }
});




const navLinks = document.querySelectorAll('.nav-links a');

navLinks.forEach(link => {
  link.addEventListener('click', () => {

    // usuwamy pomarańczowy kolor ze wszystkich
    navLinks.forEach(l => l.classList.remove('active'));

    // dodajemy pomarańczowy kolor klikniętemu
    link.classList.add('active');
  });
});
