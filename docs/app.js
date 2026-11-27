import { guideLabs, quizFor } from './guion-labs.js';
import '@fontsource-variable/manrope';
import '@fontsource/baskervville/latin-400.css';
import { setupSearch } from './search.js';
import { subjects } from './content/index.js';
import { experiments } from './experiments.js';
import { asset, button, choices, el, icon, link } from './ui.js';

const main = document.querySelector('main');
const viewer = document.querySelector('#visor');
const viewerTitle = document.querySelector('#visor-titulo');
const viewerBody = document.querySelector('#visor-archivo');
const progressKey = 'cuaderno.izaro.lecciones.v1';
const current = readProgress();

function readProgress() {
  try {
    const saved = JSON.parse(localStorage.getItem(progressKey));
    return new Set(Array.isArray(saved) ? saved.filter(item => typeof item === 'string') : []);
  } catch {
    return new Set();
  }
}

function saveProgress() {
  try {
    localStorage.setItem(progressKey, JSON.stringify([...current]));
  } catch {
    // Keep the current session usable if storage is unavailable.
  }
}

function routeFor(subject, lesson) {
  return '#' + subject.id + (lesson ? '/' + lesson.id : '');
}

function lessonKey(subject, lesson) {
  return subject.id + '/' + lesson.id;
}

const practiceInfo = [
  { name: 'El banco de laboratorio', image: 'banco.webp', description: 'Reconoce el equipo, conecta las puntas y ajusta el reóstato.' },
  { name: 'Corriente continua', image: 'ensayo-esquema.webp', description: 'Sigue la corriente por cada rama y resuelve las tablas de medidas.' },
  { name: 'Alterna I · Potencia y bobina', image: 'bobina.webp', description: 'Calcula el desfase y las potencias de la bobina.' },
  { name: 'Alterna II · Ondas y fasores', image: 'onda.webp', description: 'Mide ondas y desfases en el osciloscopio con R, L, C y RL.' },
];

const recentKey = 'cuaderno.izaro.ultima-leccion.v1';

function recentLesson() {
  try { return localStorage.getItem(recentKey); }
  catch { return null; }
}

function rememberLesson(subject, lesson) {
  try { localStorage.setItem(recentKey, lessonKey(subject, lesson)); }
  catch { /* El cuaderno sigue disponible sin almacenamiento local. */ }
}

function studyTarget(subject) {
  const recent = subject.lessons.find(item => lessonKey(subject, item) === recentLesson());
  const pending = subject.lessons.find(item => !current.has(lessonKey(subject, item)));
  if (recent && !current.has(lessonKey(subject, recent))) return { lesson: recent, label: 'Continuar' };
  if (pending) return { lesson: pending, label: recent ? 'Continuar' : 'Empezar' };
  return { lesson: recent ?? subject.lessons[0], label: 'Repasar' };
}

function action(text, href, className = 'button primary') {
  const anchor = link(text, href, className);
  anchor.append(icon('arrow'));
  return anchor;
}

function progressMeter(done, total, name) {
  const meter = el('progress');
  meter.value = done;
  meter.max = total;
  meter.setAttribute('aria-label', name);
  return meter;
}

function greeting(hour = new Date().getHours()) {
  if (hour < 6 || hour >= 21) return 'Buenas noches';
  return hour < 13 ? 'Buenos días' : 'Buenas tardes';
}

function hero(subject, welcome = false) {
  const hero = el('section', welcome ? 'hero hero-welcome' : 'hero hero-course');
  const copy = el('div', 'hero-copy');
  const title = el('h1', '', welcome ? greeting() : 'Circuitos desde cero');
  const target = studyTarget(subject);
  const actions = el('div', 'hero-actions flex flex-wrap items-center gap-3');
  actions.append(
    action(target.label, routeFor(subject, target.lesson)),
    link(welcome ? 'Ver asignatura' : 'Ver material', welcome ? routeFor(subject) : '#material', 'button hero-secondary'),
  );
  copy.append(
    el('p', 'subject-label', welcome ? 'Tu cuaderno de Ingeniería Mecánica' : subject.title),
    title,
    el('p', 'hero-text', welcome ? 'Repasa tus prácticas de laboratorio a tu ritmo.' : 'Aprende a conectar, medir y calcular con los esquemas y las fotos de tus ejercicios.'),
    actions,
  );
  if (welcome) {
    const active = el('div', 'hero-resume flex items-center gap-3');
    const part = el('span', 'resume-icon');
    part.append(icon(target.lesson.icon));
    const detail = el('span', 'grid gap-0.5');
    detail.append(el('small', '', target.label === 'Empezar' ? 'Primera lección' : target.label === 'Repasar' ? 'Repaso' : 'Tu próxima lección'), link(target.lesson.title, routeFor(subject, target.lesson)));
    active.append(part, detail);
    copy.append(active);
  }

  const figure = el('figure', 'hero-figure');
  const image = el('img');
  image.src = asset(welcome ? 'mesa-de-estudio.webp' : 'banco.webp');
  image.alt = welcome ? 'Cuaderno cuadriculado abierto y un lápiz sobre una mesa de madera clara.' : 'Reóstato y pinzas amperimétricas en el banco de prácticas.';
  image.fetchPriority = 'high';
  figure.append(image);
  hero.append(copy, figure);
  return hero;
}

function lessonList(subject, heading, ids, practice) {
  const area = el('section', 'study-path');
  const top = el('div', 'section-top');
  const lessons = ids ? ids.map(id => subject.lessons.find(item => item.id === id)) : subject.lessons;
  const completed = lessons.filter(lesson => current.has(lessonKey(subject, lesson))).length;
  const progress = el('div', 'course-progress');
  const meter = progressMeter(completed, lessons.length, 'Lecciones completadas en ' + heading);
  progress.append(meter, el('span', '', completed + ' de ' + lessons.length + ' completadas'));
  top.append(el('h2', '', heading), progress);

  const list = el('ol', 'lesson-list');
  for (const [index, lesson] of lessons.entries()) {
    const item = el('li');
    const card = link('', routeFor(subject, lesson), 'lesson-link');
    const mark = el('span', 'lesson-mark theme-' + (index % 5));
    mark.append(icon(lesson.icon));
    const copy = el('span', 'lesson-link-copy');
    copy.append(el('strong', '', lesson.title), el('span', '', lesson.summary));
    card.append(mark, copy);
    if (current.has(lessonKey(subject, lesson))) {
      const done = el('span', 'lesson-done');
      done.setAttribute('aria-label', 'Completada');
      done.append(icon('check'));
      card.append(done);
    } else {
      const next = el('span', 'lesson-next');
      next.append(icon('chevron'));
      card.append(next);
    }
    item.append(card);
    list.append(item);
  }
  area.append(top);
  if (practice && subject.guiones?.[practice]) {
    const map = el('details', 'guide-map');
    map.append(el('summary', '', 'Apartados del guion y del informe'));
    const entries = el('ul');
    for (const [page, description, id] of subject.guiones[practice]) {
      const item = el('li');
      const lesson = lessons.find(entry => entry.id === id);
      if (!lesson) continue;
      const anchor = link(description, routeFor(subject, lesson));
      item.append(el('small', '', page), anchor);
      entries.append(item);
    }
    map.append(entries);
    area.append(map);
  }
  area.append(list);
  return area;
}

function hub() {
  const root = el('div', 'hub');
  const subject = subjects[0];
  root.append(hero(subject, true));

  const shelf = el('section', 'subject-shelf');
  const heading = el('div', 'section-top');
  const titles = el('div', 'grid gap-2');
  titles.append(el('p', 'eyebrow', subject.shortTitle), el('h2', '', 'Tus prácticas'));
  heading.append(titles, action('Ver temario', routeFor(subject), 'button button-bordered'));
  const grid = el('div', 'grid gap-4 sm:grid-cols-2 lg:grid-cols-4');
  for (const [index, info] of practiceInfo.entries()) {
    const lessons = subject.lessons.filter(item => item.practice === index + 1);
    if (!lessons.length) continue;
    const done = lessons.filter(item => current.has(lessonKey(subject, item))).length;
    const card = link('', routeFor(subject) + '/practica-' + (index + 1), 'practice-card practice-' + (index + 1));
    const figure = el('div', 'practice-photo');
    const image = el('img');
    image.src = asset(info.image);
    image.alt = '';
    figure.append(image);
    const copy = el('div', 'practice-copy grid gap-2');
    copy.append(el('p', 'eyebrow', 'Práctica ' + (index + 1)), el('h3', '', info.name), el('p', 'practice-description', info.description));
    const progress = el('div', 'practice-progress flex items-center gap-3');
    progress.append(progressMeter(done, lessons.length, 'Progreso en ' + info.name), el('span', '', done + ' de ' + lessons.length));
    const open = el('span', 'practice-arrow');
    open.append(icon('arrow'));
    copy.append(progress, open);
    card.append(figure, copy);
    grid.append(card);
  }
  shelf.append(heading, grid);
  root.append(shelf);

  if (subjects.length > 1) {
    const more = el('section', 'subject-shelf');
    more.append(el('h2', '', 'Más asignaturas'));
    for (const item of subjects.slice(1)) more.append(action(item.title, routeFor(item), 'button button-bordered'));
    root.append(more);
  }
  return root;
}

function worksheet(lesson) {
  const [question, expected, unit, explanation] = lesson.exercise;
  const section = el('section', 'experiment');
  const form = el('form', 'ohm-form');
  const prompt = el('label', '', question);
  prompt.htmlFor = 'respuesta';
  const field = el('input', 'text-input');
  field.id = prompt.htmlFor;
  field.inputMode = 'decimal';
  field.placeholder = unit || 'Resultado';
  const check = button('Comprobar', 'button primary');
  check.type = 'submit';
  const reveal = button('Ver cálculo');
  const status = el('p', 'lab-feedback');
  status.setAttribute('aria-live', 'polite');
  form.addEventListener('submit', event => {
    event.preventDefault();
    const typed = field.value.trim().replace(',', '.');
    const right = typed !== '' && Math.abs(Number(typed) - expected) <= 0.0051;
    status.textContent = right ? 'Correcto. ' + explanation : 'Revisa las unidades y el orden de las operaciones. Puedes consultar el cálculo.';
    status.dataset.result = right ? 'correct' : 'retry';
  });
  reveal.onclick = () => { status.textContent = explanation; status.dataset.result = 'hint'; };
  form.append(prompt, field, check, reveal, status);
  section.append(el('h2', '', 'Resuelve la fila'), form);
  return section;
}

function home(subject) {
  const fragment = document.createDocumentFragment();
  if (subject === subjects[0]) {
    fragment.append(hero(subject));
  } else {
    const head = el('div', 'page-heading');
    head.append(el('h1', '', subject.title));
    if (subject.description) head.append(el('p', '', subject.description));
    fragment.append(head);
  }

  if (subjects.length > 1) {
    const nav = el('nav', 'subject-nav segments');
    nav.setAttribute('aria-label', 'Asignaturas');
    for (const item of subjects) {
      const entry = link(item.shortTitle, routeFor(item), 'segment');
      if (item === subject) entry.setAttribute('aria-current', 'page');
      nav.append(entry);
    }
    fragment.append(nav);
  }
  if (subject === subjects[0]) {
    for (const group of new Set(subject.lessons.map(lesson => lesson.practice))) {
      const ids = subject.lessons.filter(lesson => lesson.practice === group).map(lesson => lesson.id);
      const heading = group ? 'Práctica ' + group + ' · ' + (practiceInfo[group - 1]?.name ?? 'Ejercicios') : 'Más lecciones';
      const list = lessonList(subject, heading, ids, group);
      if (group) { list.id = 'practica-' + group; list.tabIndex = -1; }
      fragment.append(list);
    }
  } else fragment.append(lessonList(subject, 'Recorrido'));
  return fragment;
}

function referenceCard(ref) {
  const card = el('article', 'reference-card');
  const caption = el('div', 'reference-caption');
  caption.append(el('h3', '', ref.title), el('p', '', ref.detail));
  if (!ref.image) {
    card.append(caption, link('Abrir documento', asset(ref.file), 'button glass'));
    return card;
  }

  const thumbnail = button('', 'reference-image');
  thumbnail.setAttribute('aria-label', 'Ampliar ' + ref.title.toLowerCase());
  const image = el('img');
  image.src = asset(ref.image);
  image.alt = ref.alt;
  if (ref.width && ref.height) { image.width = ref.width; image.height = ref.height; }
  image.loading = 'lazy';
  const zoom = el('span', 'zoom-label', 'Ampliar');
  zoom.setAttribute('aria-hidden', 'true');
  thumbnail.append(image, zoom);
  thumbnail.addEventListener('click', () => {
    viewerTitle.textContent = ref.title;
    const full = el('img');
    full.src = image.src;
    full.alt = ref.alt;
    const frame = el('div', 'image-window');
    frame.tabIndex = 0;
    frame.setAttribute('role', 'region');
    frame.setAttribute('aria-label', 'Foto de práctica');
    frame.append(full);
    viewerBody.replaceChildren(frame, el('p', '', ref.detail));
    const zoomButton = document.querySelector('#zoom-visor');
    zoomButton.textContent = 'Ampliar ×2';
    zoomButton.setAttribute('aria-pressed', 'false');
    zoomButton.onclick = () => {
      const expanded = frame.classList.toggle('is-zoomed');
      zoomButton.textContent = expanded ? 'Ajustar foto' : 'Ampliar ×2';
      zoomButton.setAttribute('aria-pressed', String(expanded));
      if (expanded) frame.focus();
    };
    viewer.showModal();
  });
  card.append(thumbnail, caption);
  return card;
}

function referenceSection(refs, heading = 'En las fotos de prácticas') {
  const section = el('section', 'ref-section');
  section.append(el('h2', '', heading));
  const list = el('div', 'reference-grid');
  for (const ref of refs) list.append(referenceCard(ref));
  section.append(list);
  return section;
}

function material() {
  const fragment = document.createDocumentFragment();
  const head = el('div', 'page-heading');
  head.append(el('h1', '', 'Material'), el('p', '', 'Fotos y esquemas de las prácticas. Toca una imagen para ampliarla.'));
  fragment.append(head);
  for (const subject of subjects) {
    if (!subject.references?.length) continue;
    const section = el('section', 'ref-section material-grid');
    const gallery = el('div', 'reference-grid');
    function show(group) {
      const ids = group === 'all' ? null : new Set(subject.lessons
        .filter(lesson => lesson.practice === Number(group)).flatMap(lesson => lesson.refs ?? []));
      gallery.replaceChildren(...subject.references.filter(ref => !ids || ids.has(ref.id)).map(referenceCard));
    }
    const groups = [...new Set(subject.lessons.map(lesson => lesson.practice).filter(Boolean))];
    section.append(el('h2', '', subject.shortTitle));
    if (groups.length > 1) section.append(choices('Filtrar material por práctica', [['all', 'Todas'], ...groups.map(group => [String(group), 'Práctica ' + group])], 'all', show));
    section.append(gallery);
    show('all');
    fragment.append(section);
  }

  const notes = el('section', 'source-list');
  notes.append(el('h2', '', 'Fuentes de consulta'));
  const list = el('ul');
  for (const subject of subjects) {
    for (const [title, url] of subject.sources ?? []) {
      const entry = el('li');
      entry.append(link(title, url));
      list.append(entry);
    }
  }
  notes.append(list);
  fragment.append(notes);
  return fragment;
}

function stepsFor(lesson) {
  const section = el('section', 'lesson-steps');
  section.append(el('h2', '', 'Paso a paso'));
  const list = el('ol', 'step-list');
  for (const [index, [title, content]] of lesson.steps.entries()) {
    const item = el('li');
    const details = el('details', 'step');
    details.open = index === 0;
    const summary = el('summary');
    const titleNode = el('span', 'step-title', title);
    const number = el('span', 'step-number', String(index + 1));
    number.setAttribute('aria-hidden', 'true');
    summary.append(number, titleNode, icon('chevron'));
    details.append(summary, el('p', 'step-text', content));
    item.append(details);
    list.append(item);
  }
  section.append(list);
  return section;
}

function studyNavigation(subject, lesson, index) {
  const nav = el('nav', 'lesson-navigation');
  nav.setAttribute('aria-label', 'Recorrido de lecciones');
  const previous = subject.lessons[index - 1];
  const next = subject.lessons[index + 1];
  const complete = button('', 'button glass complete-button');
  const key = lessonKey(subject, lesson);
  function update() {
    const done = current.has(key);
    complete.setAttribute('aria-pressed', String(done));
    complete.replaceChildren(icon('check'), document.createTextNode(done ? 'Completada' : 'Marcar como vista'));
  }
  complete.addEventListener('click', () => {
    if (current.has(key)) current.delete(key);
    else current.add(key);
    saveProgress();
    update();
  });
  update();

  nav.append(link(previous ? 'Anterior' : 'Recorrido', routeFor(subject, previous), 'button glass'), complete);
  if (next) nav.append(link('Siguiente', routeFor(subject, next), 'button primary'));
  return nav;
}

function study(subject, lesson) {
  const fragment = document.createDocumentFragment();
  const index = subject.lessons.indexOf(lesson);
  const head = el('header', 'lesson-heading');
  rememberLesson(subject, lesson);
  const meta = el('div', 'lesson-meta');
  meta.append(link(subject.shortTitle, routeFor(subject)), el('span', '', 'Lección ' + (index + 1) + ' de ' + subject.lessons.length));
  if (lesson.practice) meta.append(link('Práctica ' + lesson.practice, routeFor(subject) + '/practica-' + lesson.practice));
  head.append(meta, el('h1', '', lesson.title), el('p', '', lesson.intro));
  const entries = subject.guiones?.[lesson.practice]?.filter(entry => entry[2] === lesson.id) ?? [];
  if (entries.length) head.append(el('span', 'guide-page', entries.map(entry => entry[0]).join(' · ')));

  const body = el('div', 'lesson-body');
  const guideLab = guideLabs[lesson.guideLab ?? lesson.lab];
  const interactive = guideLab?.() ?? (lesson.exercise ? worksheet(lesson) : experiments[lesson.lab]?.());
  if (guideLab) body.append(stepsFor(lesson));
  if (interactive) {
    const aside = el('aside', 'lesson-lab glass');
    aside.setAttribute('aria-label', 'Práctica interactiva');
    aside.append(interactive);
    body.append(aside);
  }
  if (!guideLab) body.append(stepsFor(lesson));
  fragment.append(head);
  const refs = (subject.references ?? []).filter(ref => lesson.refs?.includes(ref.id));
  if (lesson.exercise && refs.length) {
    const evidence = referenceSection(refs, 'Observa tu material');
    evidence.classList.add('lesson-evidence');
    fragment.append(evidence);
  }
  fragment.append(body);
  if (!lesson.exercise && refs.length) fragment.append(referenceSection(refs));
  if (guideLab && lesson.exercise) {
    const task = el('div', 'exercise-guide');
    task.append(worksheet(lesson));
    fragment.append(task);
  }
  if (lesson.quiz?.length) fragment.append(quizFor(lesson.quiz));
  fragment.append(studyNavigation(subject, lesson, index));
  return fragment;
}

function render({ focus = false } = {}) {
  const hash = location.hash.slice(1);
  const [subjectId, lessonId] = hash.split('/');
  const subject = subjects.find(item => item.id === subjectId) ?? subjects[0];
  const lesson = subject.lessons.find(item => item.id === lessonId);
  const isMaterial = hash === 'material';
  const tabName = isMaterial ? 'material' : subjectId ? 'estudiar' : 'inicio';
  for (const tab of document.querySelectorAll('[data-nav]')) {
    if (tab.dataset.nav === tabName) tab.setAttribute('aria-current', 'page');
    else tab.removeAttribute('aria-current');
  }

  if (viewer.open) viewer.close();
  document.title = !subjectId ? 'Cuaderno de prácticas' : (isMaterial ? 'Material' : lesson?.title ?? subject.shortTitle) + ' · Cuaderno de prácticas';
  main.replaceChildren(isMaterial ? material() : lesson ? study(subject, lesson) : subjectId ? home(subject) : hub());
  const section = lessonId && !lesson ? document.getElementById(lessonId) : null;
  if (section) {
    section.scrollIntoView();
    section.focus({ preventScroll: true });
  } else if (focus) {
    window.scrollTo(0, 0);
    main.focus({ preventScroll: true });
  }
}

document.querySelector('.skip').addEventListener('click', event => {
  event.preventDefault();
  main.focus();
});
document.querySelector('#cerrar-visor').addEventListener('click', () => viewer.close());
viewer.addEventListener('click', event => { if (event.target === viewer) viewer.close(); });
viewer.addEventListener('close', () => viewerBody.replaceChildren());
window.addEventListener('hashchange', () => render({ focus: true }));
setupSearch(subjects, routeFor);
render();
