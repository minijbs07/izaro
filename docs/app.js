import { subjects } from './content/index.js';
import { experiments } from './experiments.js';
import { button, el, icon, link } from './ui.js';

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

function hero(subject) {
  const hero = el('section', 'hero');
  const copy = el('div', 'hero-copy');
  const title = el('h1', '', 'Circuitos,');
  title.append(el('span', '', 'desde cero.'));
  const actions = el('div', 'hero-actions');
  const next = subject.lessons.find(lesson => !current.has(lessonKey(subject, lesson)));
  const hasProgress = subject.lessons.some(lesson => current.has(lessonKey(subject, lesson)));
  actions.append(
    link(!next ? 'Repasar' : hasProgress ? 'Continuar' : 'Empezar', routeFor(subject, next ?? subject.lessons[0]), 'button primary'),
    link('Ver material', '#material', 'button glass'),
  );
  copy.append(el('p', 'subject-label', subject.title), title, el('p', 'hero-text', 'Reconoce el equipo, conecta cada cable y aprende a medir. Practica en pantalla antes de entrar al laboratorio.'), actions);

  const figure = el('figure', 'hero-figure');
  const image = el('img');
  image.src = './assets/portada.webp';
  image.alt = 'Ilustración de un reóstato de laboratorio y un multímetro de mano.';
  image.width = 1250;
  image.height = 834;
  image.fetchPriority = 'high';
  figure.append(image, el('figcaption', 'glass photo-caption', 'Reóstato y multímetro · Ilustración'));
  hero.append(copy, figure);
  return hero;
}

function lessonList(subject, heading, ids) {
  const area = el('section', 'study-path');
  const top = el('div', 'section-top');
  const lessons = ids ? ids.map(id => subject.lessons.find(item => item.id === id)) : subject.lessons;
  const completed = lessons.filter(lesson => current.has(lessonKey(subject, lesson))).length;
  const progress = el('div', 'course-progress');
  const meter = el('progress');
  meter.value = completed;
  meter.max = lessons.length;
  meter.setAttribute('aria-label', 'Lecciones completadas en ' + subject.shortTitle);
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
  area.append(top, list);
  return area;
}

function hub() {
  const root = el('div', 'hub');
  const header = el('header', 'welcome');
  header.append(el('p', 'subject-label', 'Tu cuaderno de Ingeniería Mecánica'), el('h1', '', 'Hola, Izaro.'), el('p', 'welcome-note', '¿Qué quieres practicar hoy?'));
  const shelf = el('section', 'subject-shelf');
  shelf.append(el('h2', '', 'Tus asignaturas'));
  for (const subject of subjects) {
    const card = link('', routeFor(subject), 'subject-card glass');
    const copy = el('div');
    const done = subject.lessons.filter(lesson => current.has(lessonKey(subject, lesson))).length;
    copy.append(el('p', 'subject-label', done + ' de ' + subject.lessons.length + ' lecciones vistas'), el('h3', '', subject.title), el('span', 'button primary', 'Abrir asignatura'));
    card.append(copy);
    if (subject === subjects[0]) {
      const photo = el('img');
      photo.src = './assets/portada.webp';
      photo.alt = 'Ilustración de un reóstato y un multímetro';
      card.append(photo);
    }
    shelf.append(card);
  }
  root.append(header, shelf);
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
    const headings = ['El banco de laboratorio', 'Corriente continua', 'Corriente alterna'];
    for (const group of new Set(subject.lessons.map(lesson => lesson.practice))) {
      const ids = subject.lessons.filter(lesson => lesson.practice === group).map(lesson => lesson.id);
      const heading = group ? 'Práctica ' + group + ' · ' + (headings[group - 1] ?? 'Ejercicios') : 'Más lecciones';
      fragment.append(lessonList(subject, heading, ids));
    }
  } else fragment.append(lessonList(subject, 'Recorrido'));
  return fragment;
}

function referenceCard(ref) {
  const card = el('article', 'reference-card');
  const caption = el('div', 'reference-caption');
  caption.append(el('h3', '', ref.title), el('p', '', ref.detail));
  if (!ref.image) {
    card.append(caption, link('Abrir documento', './assets/' + ref.file, 'button glass'));
    return card;
  }

  const thumbnail = button('', 'reference-image');
  thumbnail.setAttribute('aria-label', 'Ampliar ' + ref.title.toLowerCase());
  const image = el('img');
  image.src = './assets/' + ref.image;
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
    viewerBody.replaceChildren(full, el('p', '', ref.detail));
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
    if (subject.references?.length) fragment.append(referenceSection(subject.references, subject.shortTitle));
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
  const meta = el('div', 'lesson-meta');
  meta.append(link(subject.shortTitle, routeFor(subject)), el('span', '', 'Lección ' + (index + 1) + ' de ' + subject.lessons.length));
  head.append(meta, el('h1', '', lesson.title), el('p', '', lesson.intro));

  const body = el('div', 'lesson-body');
  const interactive = lesson.exercise ? worksheet(lesson) : experiments[lesson.lab]?.();
  if (interactive) {
    const aside = el('aside', 'lesson-lab glass');
    aside.setAttribute('aria-label', 'Práctica interactiva');
    aside.append(interactive);
    body.append(aside);
  }
  body.append(stepsFor(lesson));
  fragment.append(head);
  const refs = (subject.references ?? []).filter(ref => lesson.refs?.includes(ref.id));
  if (lesson.exercise && refs.length) {
    const evidence = referenceSection(refs, 'Observa tu material');
    evidence.classList.add('lesson-evidence');
    fragment.append(evidence);
  }
  fragment.append(body);
  if (!lesson.exercise && refs.length) fragment.append(referenceSection(refs));
  fragment.append(studyNavigation(subject, lesson, index));
  return fragment;
}

function render({ focus = false } = {}) {
  const hash = location.hash.slice(1);
  const [subjectId, lessonId] = hash.split('/');
  const subject = subjects.find(item => item.id === subjectId) ?? subjects[0];
  const lesson = subject.lessons.find(item => item.id === lessonId);
  const isMaterial = hash === 'material';
  for (const tab of document.querySelectorAll('[data-nav]')) {
    if (tab.dataset.nav === (isMaterial ? 'material' : 'estudiar')) tab.setAttribute('aria-current', 'page');
    else tab.removeAttribute('aria-current');
  }

  if (viewer.open) viewer.close();
  document.title = (isMaterial ? 'Material' : lesson?.title ?? subject.shortTitle) + ' · Cuaderno';
  main.replaceChildren(isMaterial ? material() : lesson ? study(subject, lesson) : subjectId ? home(subject) : hub());
  if (focus) {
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
render();
