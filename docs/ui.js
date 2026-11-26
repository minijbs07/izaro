const symbols = {
  search: 'M16 16l4 4 M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 0 1 15 0Z',
  arrow: 'M4 12h15m-6-6 6 6-6 6',
  bolt: 'M13 2 4 14h7l-1 8 10-12h-7l1-8Z',
  bench: 'M3 5h18v10H3z M6 19h12 M8 15v4 M16 15v4 M7 10h3 M15 9v2 M18 9v2',
  branches: 'M3 12h3m12 0h3M6 12V6h12v6m-12 0v6h12v-6 M10 6h4m-4 12h4',
  meter: 'M6 3h12v18H6z M9 6h6v4H9z M12 13v2 M10 18h.01 M14 18h.01',
  slider: 'M3 7h18M3 17h18 M8 5v4 M16 15v4',
  wave: 'M2 12h3l3-7 4 14 4-14 3 7h3',
  check: 'm5 12 4 4L19 6',
  chevron: 'm9 5 7 7-7 7',
  image: 'M3 5h18v14H3z M4 17l5-5 4 4 3-3 4 4 M15 9h.01',
};

export function icon(name) {
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.setAttribute('viewBox', '0 0 24 24');
  svg.setAttribute('aria-hidden', 'true');
  svg.classList.add('icon');
  const path = document.createElementNS(svg.namespaceURI, 'path');
  path.setAttribute('d', symbols[name] || symbols.bolt);
  svg.append(path);
  return svg;
}

export function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

export function button(text, className = 'button quiet') {
  const node = el('button', className, text);
  node.type = 'button';
  return node;
}

export function link(text, href, className) {
  const node = el('a', className, text);
  node.href = href;
  return node;
}

export function choices(label, items, current, onSelect) {
  const group = el('div', 'segments');
  group.setAttribute('role', 'group');
  group.setAttribute('aria-label', label);
  for (const [id, text] of items) {
    const option = button(text, 'segment');
    option.setAttribute('aria-pressed', String(id === current));
    option.addEventListener('click', () => {
      for (const peer of group.children) peer.setAttribute('aria-pressed', String(peer === option));
      onSelect(id);
    });
    group.append(option);
  }
  return group;
}

export function asset(name) {
  return import.meta.env.BASE_URL + 'assets/' + name;
}
