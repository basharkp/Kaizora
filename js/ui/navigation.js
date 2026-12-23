import { modules } from '../modules.js';
import { copy, translateElement } from '../i18n.js';
import { icon } from './icons.js';

const desktop = matchMedia('(min-width: 48rem)');
const panel = document.querySelector('#more-panel');
const toggle = document.querySelector('#more-toggle');
let navigationHasFocus = false;

export function closeMore(restoreFocus = false) {
  panel.hidden = true;
  toggle.setAttribute('aria-expanded', 'false');
  if (restoreFocus) toggle.focus();
}

function link(module, current) {
  const element = document.createElement('a'); element.href = `#${module.id}`;
  if (module.id === current) element.setAttribute('aria-current', 'page');
  const short = module.id === 'tasks' || module.id === 'bucket-list';
  const label = copy('span', `nav.${short ? 'short.' : ''}${module.key}`);
  element.append(icon(module.icon), label);
  if (short) {
    translateElement(element, `nav.${module.key}`, 'aria-label');
    const fullName = element.getAttribute('aria-label');
    if (!fullName.includes(label.textContent)) element.setAttribute('aria-label', `${label.textContent} — ${fullName}`);
  }
  return element;
}

export function renderNavigation(current) {
  document.querySelector('#desktop-nav').replaceChildren(...modules.map(module => link(module, current)));
  document.querySelector('#primary-nav').replaceChildren(...modules.slice(0, 3).map(module => link(module, current)));
  panel.replaceChildren(...modules.slice(3).map(module => link(module, current)));
  toggle.classList.toggle('more-active', modules.slice(3).some(module => module.id === current));
}

export function initNavigation() {
  document.querySelector('#more-icon').append(icon('more'));
  toggle.addEventListener('click', () => {
    panel.hidden = !panel.hidden;
    toggle.setAttribute('aria-expanded', String(!panel.hidden));
    if (!panel.hidden) panel.querySelector('a').focus();
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && !panel.hidden) { closeMore(true); event.preventDefault(); }
  });
  document.addEventListener('click', event => {
    if (!panel.hidden && !event.target.closest('.mobile-navigation')) closeMore();
  });
  document.addEventListener('focusin', event => {
    navigationHasFocus = Boolean(event.target.closest('.mobile-navigation, .sidebar'));
    if (!panel.hidden && !event.target.closest('.mobile-navigation')) closeMore();
  });
  document.addEventListener('focusout', event => {
    const region = event.target.closest('.mobile-navigation, .sidebar');
    // Explicit blur from visible navigation ends ownership. A region just
    // hidden by a breakpoint still needs the recovery in the media callback.
    if (region && !event.relatedTarget) {
      const hiddenByLayout = region.classList.contains('sidebar') ? !desktop.matches : desktop.matches;
      if (!hiddenByLayout) navigationHasFocus = false;
    }
  });
  desktop.addEventListener('change', () => {
    // The browser may blur a newly hidden link before this callback runs.
    const wasNavigation = navigationHasFocus;
    closeMore();
    if (wasNavigation) document.querySelector('#view-title').focus();
  });
  // Track the actual translated/wrapped bar height, including safe-area padding.
  new ResizeObserver(entries => {
    document.documentElement.style.setProperty('--mobile-nav-height', `${entries[0].target.getBoundingClientRect().height}px`);
  }).observe(document.querySelector('.bottom-nav'));
}
