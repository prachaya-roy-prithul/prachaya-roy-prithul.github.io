// dark mode toggle, remembered between visits
document.getElementById('mode').addEventListener('click', function () {
  var r = document.documentElement;
  var dark = r.dataset.theme === 'dark' || (!r.dataset.theme && matchMedia('(prefers-color-scheme: dark)').matches);
  r.dataset.theme = dark ? 'light' : 'dark';
  try { localStorage.setItem('theme', r.dataset.theme); } catch (e) {}
});
