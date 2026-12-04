const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('.primary-nav');
const yearElement = document.querySelector('#current-year');

if (yearElement) yearElement.textContent = new Date().getFullYear();

if (menuButton && navigation) {
  menuButton.addEventListener('click', () => {
    const isExpanded = menuButton.getAttribute('aria-expanded') === 'true';
    menuButton.setAttribute('aria-expanded', String(!isExpanded));
    menuButton.setAttribute('aria-label', isExpanded ? 'Open navigation menu' : 'Close navigation menu');
    navigation.classList.toggle('is-open', !isExpanded);
  });
}
