const system = matchMedia('(prefers-color-scheme: dark)');
let preference = 'system';

function apply() {
  document.documentElement.dataset.theme = preference === 'system' ? (system.matches ? 'dark' : 'light') : preference;
  document.querySelector('meta[name="theme-color"]').content = document.documentElement.dataset.theme === 'dark' ? '#121a18' : '#246653';
}

export function initAppearance() {
  const control = document.querySelector('#appearance');
  control.value = preference;
  control.addEventListener('change', () => {
    preference = ['system', 'light', 'dark'].includes(control.value) ? control.value : 'system';
    apply();
  });
  system.addEventListener('change', apply);
  apply();
}
