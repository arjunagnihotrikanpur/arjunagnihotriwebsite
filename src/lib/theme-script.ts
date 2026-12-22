// Runs synchronously in <head> before first paint (see layout.tsx).
// - Adds the "js" flag so scroll-reveal styles only apply when JavaScript runs.
// - Defaults to light; switches to dark only if the visitor chose it before.
export const themeInitScript = `
(function () {
  try {
    document.documentElement.classList.add('js');
    var stored = localStorage.getItem('theme');
    if (stored === 'dark') {
      document.documentElement.setAttribute('data-theme', 'dark');
    }
  } catch (e) {}
})();
`;
