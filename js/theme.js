const root = document.documentElement;

function toggleTheme() {
  const systemTheme = matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  const theme = (root.style.colorScheme || systemTheme) === 'dark' ? 'light' : 'dark';
  root.style.colorScheme = theme;
  localStorage.setItem('theme', theme);
}

// Runs in the head, so a saved choice applies before the page is drawn.
root.style.colorScheme = localStorage.getItem('theme') ?? '';
