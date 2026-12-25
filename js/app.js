import { setLanguage, text, translateShell } from './i18n.js';
import { initAppearance } from './appearance.js';
import { initNavigation } from './ui/navigation.js';
import { initRouter, renderRoute } from './router.js';
import { initPwa, renderPwa } from './pwa.js';

setLanguage('en');
const language = document.querySelector('#language');
language.value = 'en';
language.addEventListener('change', () => {
  setLanguage(language.value);
  translateShell();
  renderRoute(false);
  renderPwa();
  document.querySelector('#announcement').textContent = text('settings.languageChanged');
});
translateShell();
initAppearance();
initNavigation();
initRouter();
initPwa();
