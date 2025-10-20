// Ensure the footer copyright year stays current.
(() => {
  const footerStamp = document.querySelector('#contact p:last-of-type');
  if (!footerStamp) {
    return;
  }

  const currentYear = new Date().getFullYear();
  footerStamp.innerHTML = `&copy; ${currentYear} Tal Kramer`;
})();

// Make each project card act as a link to its GitHub repo.
(() => {
  const projectCards = document.querySelectorAll('.project-card[data-github]');

  projectCards.forEach((card) => {
    const targetUrl = card.dataset.github;
    if (!targetUrl) {
      return;
    }

    card.style.cursor = 'pointer';
    card.setAttribute('role', 'link');
    card.setAttribute('tabindex', '0');

    const openProjectRepo = () => {
      window.open(targetUrl, '_blank', 'noopener,noreferrer');
    };

    card.addEventListener('click', openProjectRepo);
    card.addEventListener('keydown', (event) => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        openProjectRepo();
      }
    });
  });
})();
