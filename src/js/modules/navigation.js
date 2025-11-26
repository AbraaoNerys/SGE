const Navigation = (() => {
  const init = () => {
    const hamburgerBtn = document.getElementById('hamburger');
    const navLinks = document.getElementById('nav-links');
    const overlay = document.getElementById('overlay');

    if (!hamburgerBtn || !navLinks) return;

    const closeMenu = () => {
      navLinks.classList.remove('active');
      if (overlay) overlay.classList.remove('active');
      hamburgerBtn.classList.remove('active');
      hamburgerBtn.setAttribute('aria-expanded', 'false');
    };

    const openMenu = () => {
      navLinks.classList.add('active');
      if (overlay) overlay.classList.add('active');
      hamburgerBtn.classList.add('active');
      hamburgerBtn.setAttribute('aria-expanded', 'true');
    };

    const toggleMenu = () => {
      const isActive = navLinks.classList.contains('active');
      if (isActive) {
        closeMenu();
      } else {
        openMenu();
      }
    };

    hamburgerBtn.addEventListener('click', toggleMenu);

    if (overlay) {
      overlay.addEventListener('click', closeMenu);
    }

    navLinks.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        if (window.innerWidth <= 768) {
          closeMenu();
        }
      });
    });

    window.addEventListener('resize', () => {
      if (window.innerWidth > 768) {
        closeMenu();
      }
    });
  };

  return { init };
})();

document.addEventListener('DOMContentLoaded', Navigation.init);
