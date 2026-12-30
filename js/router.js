import { findModule } from './modules.js';
import { copy, text } from './i18n.js';
import { renderHome } from './views/home.js';
import { heading, renderPlaceholder } from './ui/placeholder.js';
import { closeMore, renderNavigation } from './ui/navigation.js';
import { allows } from './data/origin.js';

// Keep the placeholder outside the registry of implemented views.
const views = new Map([['home', renderHome]]);

export function renderRoute(focusHeading = true) {
  const id = location.hash.slice(1) || 'home';
  const module = findModule(id);
  const view = document.querySelector('#view');
  closeMore();
  renderNavigation(module?.id);
  if (module) {
    const scope = module.id === 'home' ? 'preferences' : 'personal';
    const render = allows(scope) && views.get(module.id);
    view.replaceChildren(render ? render() : renderPlaceholder(module));
    document.title = `${text(`nav.${module.key}`)} · Kaizora`;
  } else {
    const link = copy('a', 'error.home', 'card-link'); link.href = '#home';
    view.replaceChildren(heading('error.title', 'error.description'), link);
    document.title = `${text('error.title')} · Kaizora`;
  }
  if (focusHeading) document.querySelector('#view-title').focus();
}

export function initRouter() {
  window.addEventListener('hashchange', () => renderRoute());
  document.addEventListener('click', event => {
    const link = event.target.closest('a');
    if (!link || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || event.button !== 0) return;
    const destination = link.getAttribute('href');
    if (destination === '#main') {
      event.preventDefault(); document.querySelector('#main').focus(); return;
    }
    // Re-selecting the current route still closes More and gives useful focus.
    if (destination?.startsWith('#') && (destination === location.hash || (!location.hash && destination === '#home'))) {
      event.preventDefault(); renderRoute();
    }
  });
  renderRoute(false);
}
