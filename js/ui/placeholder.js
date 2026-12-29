import { copy } from '../i18n.js';
import { icon } from './icons.js';

export function heading(titleKey, descriptionKey) {
  const header = document.createElement('header'); header.className = 'view-heading';
  const title = copy('h1', titleKey); title.id = 'view-title'; title.tabIndex = -1;
  header.append(copy('p', 'shell.eyebrow', 'eyebrow'), title, copy('p', descriptionKey, 'view-description'));
  return header;
}

export function notice() {
  const panel = document.createElement('div'); panel.className = 'preview-notice';
  panel.append(icon('info'), copy('p', 'shell.notice'));
  return panel;
}

export function renderPlaceholder(module) {
  const fragment = document.createDocumentFragment();
  fragment.append(heading(`nav.${module.key}`, `${module.key}.description`), notice());
  const card = document.createElement('section'); card.className = 'card placeholder'; card.setAttribute('aria-labelledby', 'placeholder-title');
  const mark = document.createElement('div'); mark.className = 'card-icon'; mark.append(icon(module.icon));
  const title = copy('h2', 'status.notImplemented'); title.id = 'placeholder-title';
  card.append(mark, title, copy('p', `${module.key}.detail`));
  if (module.items) {
    card.append(copy('p', 'status.planned', 'status'));
    const list = document.createElement('ul'); list.className = 'planned-list';
    for (let i = 1; i <= module.items; i++) list.append(copy('li', `${module.key}.item${i}`));
    card.append(list);
  }
  card.append(copy('p', 'placeholder.privacy', 'placeholder-footnote'));
  fragment.append(card);
  return fragment;
}
