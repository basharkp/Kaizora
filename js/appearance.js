const system = matchMedia('(prefers-color-scheme: dark)');
let preference = 'system';

function apply() {
  document.documentElement.dataset.theme = preference === 'system' ? (system.matches ? 'dark' : 'light') : preference;
  document.querySelector('meta[name="theme-color"]').content = document.documentElement.dataset.theme === 'dark' ? '#121a18' : '#246653';
}

export function setAppearance(value) {
  preference = ['system', 'light', 'dark'].includes(value) ? value : 'system';
  document.querySelector('#appearance').value = preference;
  apply();
}

export function initAppearance(onChange) {
  const control = document.querySelector('#appearance');
  control.value = preference;
  control.addEventListener('change', () => {
    setAppearance(control.value);
    onChange(preference);
  });
  system.addEventListener('change', apply);
  apply();
}
