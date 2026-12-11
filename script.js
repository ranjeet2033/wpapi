const menuButton = document.getElementById('mobileMenuBtn');
const navigation = document.getElementById('navLinks');

if (menuButton && navigation) {
  function setMenuExpanded(expanded) {
    menuButton.setAttribute('aria-expanded', String(expanded));
    navigation.classList.toggle('open', expanded);
  }

  menuButton.addEventListener('click', (event) => {
    const expanded = menuButton.getAttribute('aria-expanded') === 'false';
    setMenuExpanded(expanded);
    if (expanded && event.detail === 0) navigation.querySelector('a').focus();
  });

  navigation.addEventListener('click', (event) => {
    if (event.target.closest('a')) setMenuExpanded(false);
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && menuButton.offsetWidth && menuButton.getAttribute('aria-expanded') === 'true') {
      setMenuExpanded(false);
      menuButton.focus();
    }
  });
}
