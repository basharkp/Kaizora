const paths = {
  home: ['m3 10 9-7 9 7', 'M5 9v12h5v-7h4v7h5V9'],
  tasks: ['m3 6 2 2 3-4', 'M11 6h10', 'm3 14 2 2 3-4', 'M11 14h10', 'M11 21h10'],
  focus: ['M8 3h8', 'M12 3v3', 'M12 10v5l3 2', 'M19 7l2-2'],
  wishlist: ['M6 3h12v18l-6-4-6 4Z'],
  bucket: ['M4 20V4h6l2 3h8l-2 5 2 4h-8l-2-3H4'],
  prayer: ['M12 3v3', 'M4 7l2 2', 'M20 7l-2 2', 'M3 15c3-2 6-1 9 3 3-4 6-5 9-3', 'M3 15v5h18v-5'],
  motivation: ['m12 3 2.5 6.5L21 12l-6.5 2.5L12 21l-2.5-6.5L3 12l6.5-2.5Z'],
  more: ['M5 5h4v4H5Z', 'M15 5h4v4h-4Z', 'M5 15h4v4H5Z', 'M15 15h4v4h-4Z'],
  arrow: ['M4 12h16', 'm14 6 6 6-6 6'],
  info: ['M12 11v6', 'M12 7h.01'],
};

export function icon(name) {
  const ns = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(ns, 'svg');
  for (const [key, value] of Object.entries({ viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', 'stroke-width': '1.7', 'stroke-linecap': 'round', 'stroke-linejoin': 'round', 'aria-hidden': 'true', focusable: 'false' })) svg.setAttribute(key, value);
  if (name === 'focus' || name === 'info') {
    const circle = document.createElementNS(ns, 'circle');
    circle.setAttribute('cx', '12'); circle.setAttribute('cy', name === 'focus' ? '14' : '12'); circle.setAttribute('r', name === 'focus' ? '8' : '9');
    svg.append(circle);
  }
  for (const d of paths[name] ?? paths.info) {
    const path = document.createElementNS(ns, 'path'); path.setAttribute('d', d); svg.append(path);
  }
  return svg;
}
