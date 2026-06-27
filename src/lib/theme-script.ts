// Runs synchronously in <head> before first paint (see layout.tsx).
// Defaults to light — that's now the primary brand experience — and only
// switches to dark if the visitor explicitly chose it before.
export const themeInitScript = `
(function () {
  try {
    var stored = localStorage.getItem('theme');
    if (stored === 'dark') {
      document.documentElement.setAttribute('data-theme', 'dark');
    }
  } catch (e) {}
})();
`;
