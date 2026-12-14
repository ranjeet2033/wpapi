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

document.addEventListener('click', (event) => {
  const copyBtn = event.target.closest('[data-copy]');
  if (!copyBtn) return;
  const text = copyBtn.getAttribute('data-copy');
  if (!text) return;

  const done = () => {
    const orig = copyBtn.textContent;
    copyBtn.textContent = 'Copied ✓';
    copyBtn.classList.add('copied');
    setTimeout(() => {
      copyBtn.textContent = orig;
      copyBtn.classList.remove('copied');
    }, 1500);
  };

  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text).then(done).catch(() => {});
  } else {
    const ta = document.createElement('textarea');
    ta.value = text;
    document.body.appendChild(ta);
    ta.select();
    document.execCommand('copy');
    document.body.removeChild(ta);
    done();
  }
});
