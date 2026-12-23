import { copy } from '../i18n.js';
import { icon } from '../ui/icons.js';
import { heading, notice } from '../ui/placeholder.js';

export function renderHome() {
  const fragment = document.createDocumentFragment();
  fragment.append(heading('home.title', 'home.description'), notice());
  const grid = document.createElement('div'); grid.className = 'card-grid';
  for (const [id, image] of [['tasks', 'tasks'], ['prayer', 'prayer'], ['motivation', 'motivation']]) {
    const card = document.createElement('section'); card.className = 'card home-card'; card.setAttribute('aria-labelledby', `home-${id}`);
    const mark = document.createElement('div'); mark.className = 'card-icon'; mark.append(icon(image));
    const title = copy('h2', `home.${id}.title`); title.id = `home-${id}`;
    const link = document.createElement('a'); link.className = 'card-link'; link.href = `#${id}`;
    link.append(copy('span', `home.${id}.link`), icon('arrow'));
    card.append(mark, copy('span', 'status.notImplemented', 'status'), title, copy('p', `home.${id}.description`), link);
    grid.append(card);
  }
  fragment.append(grid);
  return fragment;
}
