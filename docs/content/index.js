import { electrica, references, sources } from './electrica.js';
import { apartados } from './apartados.js';
import { guiones } from './guiones.js';

const lessons = electrica.lessons.map(lesson => {
  const extra = apartados[lesson.id];
  return extra ? {
    ...lesson,
    ...extra,
    steps: [...lesson.steps, ...(extra.steps ?? [])],
    refs: [...(lesson.refs ?? []), ...(extra.refs ?? [])],
  } : lesson;
});

export const subjects = [{ ...electrica, lessons, references, sources, guiones }];
