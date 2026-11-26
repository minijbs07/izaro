import { el, icon, link } from './ui.js';

function normalize(text) {
  return text.toLowerCase().normalize('NFD').replace(/\p{M}/gu, '').replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
}

export function setupSearch(subjects, routeFor) {
  const dialog = document.querySelector('#buscador');
  const input = document.querySelector('#consulta');
  const results = document.querySelector('#resultados');
  const summary = document.querySelector('#resumen-busqueda');
  const trigger = document.querySelector('#abrir-buscador');
  trigger.prepend(icon('search'));
  const index = subjects.flatMap(subject => subject.lessons.map(lesson => ({
    lesson,
    url: routeFor(subject, lesson),
    title: normalize(lesson.title),
    summary: normalize(lesson.summary),
    body: normalize([subject.title, lesson.intro, ...lesson.steps.flat(), lesson.exercise?.[0] ?? ''].join(' ')),
  })));

  function render() {
    const query = normalize(input.value);
    const terms = query ? query.split(' ') : [];
    const ranked = terms.length ? index.map(entry => ({
      entry,
      rank: terms.reduce((score, term) => {
        const weight = entry.title.includes(term) ? 6 : entry.summary.includes(term) ? 3 : entry.body.includes(term) ? 1 : 0;
        return weight ? score + weight : -Infinity;
      }, entry.title.startsWith(query) ? 5 : 0),
    })).filter(result => result.rank > 0).sort((a, b) => b.rank - a.rank).map(result => result.entry) : index.slice(0, 5);

    summary.textContent = !query ? 'Para empezar' : ranked.length ? ranked.length + (ranked.length === 1 ? ' lección encontrada' : ' lecciones encontradas') : 'Prueba con otra palabra, como pinza o tensión.';
    results.replaceChildren(...ranked.map(({ lesson, url }) => {
      const row = el('li');
      const anchor = link('', url, 'search-result');
      const text = el('span');
      text.append(el('strong', '', lesson.title), el('small', '', lesson.summary));
      anchor.append(icon(lesson.icon), text, icon('chevron'));
      anchor.addEventListener('click', () => dialog.close());
      row.append(anchor);
      return row;
    }));
  }

  function open() {
    if (dialog.open) return;
    input.value = '';
    render();
    dialog.showModal();
    input.focus();
  }

  trigger.addEventListener('click', open);
  document.querySelector('#cerrar-buscador').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => { if (event.target === dialog) dialog.close(); });
  input.addEventListener('input', render);
  input.addEventListener('keydown', event => {
    if (event.key === 'ArrowDown' || event.key === 'Enter') {
      event.preventDefault();
      const first = results.querySelector('a');
      if (event.key === 'Enter') first?.click();
      else first?.focus();
    }
  });
  results.addEventListener('keydown', event => {
    if (event.key !== 'ArrowDown' && event.key !== 'ArrowUp') return;
    const row = event.target.closest('li');
    const next = event.key === 'ArrowDown' ? row?.nextElementSibling : row?.previousElementSibling;
    next?.querySelector('a').focus();
    if (!next && event.key === 'ArrowUp') input.focus();
    event.preventDefault();
  });
  window.addEventListener('keydown', event => {
    if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k' && !document.querySelector('#visor').open) {
      event.preventDefault();
      open();
    }
  });
  window.addEventListener('hashchange', () => { if (dialog.open) dialog.close(); });
}
