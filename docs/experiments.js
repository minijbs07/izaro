import { asset, button, choices, el } from './ui.js';

const colors = {
  ink: '#2f2922', quiet: '#655548', accent: '#795347',
  ghost: '#a79c8f', surface: '#faf5eb', warm: '#b53850', gold: '#93651e',
};
const format = new Intl.NumberFormat('es-ES', { minimumFractionDigits: 1, maximumFractionDigits: 1 });
const precise = new Intl.NumberFormat('es-ES', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

function live(className = 'lab-feedback') {
  const status = el('p', className);
  status.setAttribute('aria-live', 'polite');
  status.setAttribute('aria-atomic', 'true');
  return status;
}

function diagram(height, label) {
  const canvas = el('canvas', 'circuit');
  canvas.width = 720;
  canvas.height = height * 2;
  canvas.setAttribute('role', 'img');
  canvas.setAttribute('aria-label', label);
  canvas.textContent = label;
  const context = canvas.getContext('2d');
  context.scale(2, 2);
  function draw(callback) {
    context.clearRect(0, 0, 360, height);
    callback(context);
  }
  return { canvas, draw };
}

function wire(ctx, points, color = colors.accent, dashed = false, width = 2.5) {
  ctx.lineWidth = width;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.strokeStyle = color;
  ctx.setLineDash(dashed ? [4, 5] : []);
  ctx.beginPath();
  ctx.moveTo(...points[0]);
  points.slice(1).forEach(point => ctx.lineTo(...point));
  ctx.stroke();
  ctx.setLineDash([]);
}

function traceWire(ctx, points, fraction) {
  const lengths = points.slice(1).map(([x, y], index) => Math.hypot(x - points[index][0], y - points[index][1]));
  let remaining = fraction * lengths.reduce((sum, length) => sum + length, 0);
  const trace = [points[0]];
  for (const [index, length] of lengths.entries()) {
    const end = points[index + 1];
    if (remaining < length) {
      const start = points[index];
      const part = remaining / length;
      trace.push([start[0] + (end[0] - start[0]) * part, start[1] + (end[1] - start[1]) * part]);
      break;
    }
    trace.push(end);
    remaining -= length;
  }
  wire(ctx, trace);
}

function dot(ctx, x, y, filled = true, color = colors.accent, radius = 4) {
  ctx.beginPath();
  ctx.arc(x, y, radius, 0, 2 * Math.PI);
  ctx.fillStyle = filled ? color : colors.surface;
  ctx.fill();
  ctx.strokeStyle = color;
  ctx.lineWidth = 1.5;
  ctx.stroke();
}

function label(ctx, text, x, y, color = colors.ink, size = 15, weight = 600) {
  ctx.fillStyle = color;
  ctx.textAlign = 'center';
  ctx.font = weight + ' ' + size + 'px system-ui, sans-serif';
  ctx.fillText(text, x, y);
}

function resistor(ctx, left, right, y, name) {
  const x = (left + right) / 2;
  wire(ctx, [[left, y], [x - 24, y]], colors.ink);
  wire(ctx, [[x + 24, y], [right, y]], colors.ink);
  ctx.fillStyle = '#eee3d4';
  ctx.strokeStyle = colors.ink;
  ctx.lineWidth = 1.6;
  ctx.fillRect(x - 24, y - 9, 48, 18);
  ctx.strokeRect(x - 24, y - 9, 48, 18);
  dot(ctx, left, y, false, colors.ink, 3.4);
  dot(ctx, right, y, false, colors.ink, 3.4);
  label(ctx, name, x, y - 17);
}

function bench() {
  const section = el('div', 'experiment bench-experiment');
  const zones = {
    fuente: ['Fuente y salidas', 'El mando ajusta la salida seleccionada. El visor indica tensión. Las etiquetas AC, CC y el rango indican qué salida es cada una. Elige los bornes con el guion y el profesorado.'],
    redes: ['Redes de la mesa', 'Los módulos de 230 V y 400 V son de la mesa de prácticas. Las etiquetas L1, L2 y L3 indican fases. N indica neutro. Son zonas para reconocer en la foto y trabajar bajo supervisión en el laboratorio.'],
    reostato: ['Reóstato', 'Localiza la caja alargada con rejilla. El mando negro desplaza el contacto que cambia la resistencia entre un borne fijo y el borne C.'],
    pinzas: ['Pinzas amperimétricas', 'Las pinzas rojas pueden medir la corriente sin abrir la rama. La mordaza rodea un único cable.'],
  };
  const frames = el('div', 'bench-photos');
  const detail = el('div', 'bench-detail');
  detail.setAttribute('aria-live', 'polite');
  const title = el('h3');
  const text = el('p');
  detail.append(title, text);
  const pins = [];
  function select(id) {
    const [name, description] = zones[id];
    title.textContent = name;
    text.textContent = description;
    for (const [pin, key] of pins) pin.setAttribute('aria-pressed', String(id === key));
  }
  const photos = [
    ['panel.webp', 'Panel de alimentación de una mesa de prácticas.', [['fuente', '1'], ['redes', '2']]],
    ['banco.webp', 'Reóstato y pinzas sobre una mesa de prácticas.', [['reostato', '3'], ['pinzas', '4']]],
  ];
  for (const [filename, alt, hotspots] of photos) {
    const frame = el('div', 'bench-photo');
    const img = el('img');
    img.src = asset(filename);
    img.alt = alt;
    frame.append(img);
    for (const [id, number] of hotspots) {
      const pin = button(number, 'photo-pin pin-' + id);
      pin.setAttribute('aria-label', zones[id][0]);
      pin.addEventListener('click', () => select(id));
      pins.push([pin, id]);
      frame.append(pin);
    }
    frames.append(frame);
  }
  section.append(el('h2', '', 'Explora el banco'), el('p', 'lab-hint', 'Toca los puntos para reconocer cada zona.'), frames, detail);
  select('fuente');
  return section;
}

const connections = {
  serie: {
    steps: ['Une el + al primer borne de R₁.', 'Une el otro borne de R₁ con el primer borne de R₂.', 'Une el otro borne de R₂ al −.'],
    wires: [[[24, 72], [65, 72]], [[135, 72], [225, 72]], [[295, 72], [336, 72]]],
    complete: 'Hay un único recorrido. Por R₁ y R₂ pasa la misma corriente.',
  },
  paralelo: {
    steps: ['Une el + a un extremo de R₁.', 'Une el mismo nodo del + a un extremo de R₂.', 'Une el extremo libre de R₁ al −.', 'Une el extremo libre de R₂ al mismo nodo del −.'],
    wires: [
      [[24, 77], [76, 77], [76, 44], [132, 44]],
      [[76, 77], [76, 110], [132, 110]],
      [[228, 44], [284, 44], [284, 77], [336, 77]],
      [[228, 110], [284, 110], [284, 77]],
    ],
    complete: 'Las resistencias comparten los mismos dos nodos y tienen la misma tensión.',
  },
};

function connect() {
  const section = el('div', 'experiment connect-experiment');
  const schematic = diagram(146, 'Circuito de dos resistencias');
  const prompt = live();
  const counter = el('span', 'lab-counter');
  const add = button('Conectar', 'button primary');
  const undo = button('Deshacer');
  const controls = el('div', 'lab-controls');
  controls.append(add, undo);
  let mode = 'serie';
  let step = 0;
  let animation;

  function update(animate = false) {
    cancelAnimationFrame(animation);
    const config = connections[mode];
    const complete = step === config.wires.length;
    schematic.canvas.setAttribute('aria-label', 'Montaje en ' + mode + '. ' + step + ' de ' + config.wires.length + ' cables conectados. ' + (complete ? config.complete : config.steps[step]));
    function paint(fraction) {
      schematic.draw(ctx => {
        config.wires.forEach(points => wire(ctx, points, colors.ghost, true));
        config.wires.slice(0, step).forEach((points, index) => {
          if (index === step - 1 && fraction < 1) traceWire(ctx, points, fraction);
          else wire(ctx, points);
        });
        if (mode === 'serie') {
          resistor(ctx, 65, 135, 72, 'R₁');
          resistor(ctx, 225, 295, 72, 'R₂');
          if (step >= 2) dot(ctx, 180, 72);
          label(ctx, 'Fuente de continua', 180, 119, colors.quiet, 13, 500);
        } else {
          resistor(ctx, 132, 228, 44, 'R₁');
          resistor(ctx, 132, 228, 110, 'R₂');
          if (step >= 2) dot(ctx, 76, 77);
          if (step >= 4) dot(ctx, 284, 77);
        }
        const y = mode === 'serie' ? 72 : 77;
        dot(ctx, 24, y, false, colors.warm, 5);
        dot(ctx, 336, y, false, colors.ink, 5);
        label(ctx, '+', 24, y - 13, colors.warm, 19);
        label(ctx, '−', 336, y - 13, colors.ink, 19);
      });
    }
    if (animate && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
      const start = performance.now();
      function frame(now) {
        if (!schematic.canvas.isConnected) return;
        const fraction = Math.min((now - start) / 290, 1);
        paint(1 - (1 - fraction) ** 2);
        if (fraction < 1) animation = requestAnimationFrame(frame);
      }
      paint(0);
      animation = requestAnimationFrame(frame);
    } else {
      paint(1);
    }
    counter.textContent = step + ' de ' + config.wires.length + ' cables';
    prompt.textContent = complete ? config.complete : config.steps[step];
    add.textContent = complete ? 'Reiniciar' : 'Conectar cable';
    undo.disabled = step === 0;
  }
  const modes = choices('Tipo de circuito', [['serie', 'Serie'], ['paralelo', 'Paralelo']], mode, id => {
    mode = id;
    step = 0;
    update();
  });
  add.addEventListener('click', () => {
    step = step === connections[mode].wires.length ? 0 : step + 1;
    update(step > 0);
  });
  undo.addEventListener('click', () => {
    if (step > 0) step -= 1;
    update();
  });
  section.append(el('h2', '', 'Monta el circuito'), modes, schematic.canvas, counter, prompt, controls);
  update();
  return section;
}

const measurements = {
  V: { name: 'tensión en R', options: ['Una punta a cada lado de R', 'Intercalado en el cable', 'En modo Ω con la fuente activa'], right: 0, explanation: 'El voltímetro va entre los dos bornes de R. Selector V y negra en COM, roja en VΩ.', retry: 'Para medir tensión necesitas comparar dos puntos del circuito.' },
  A: { name: 'corriente con las puntas', options: ['Entre el + y el − de la fuente', 'Intercalado en la rama', 'Una punta a cada lado de R'], right: 1, explanation: 'El amperímetro va intercalado en la rama. Abre la rama con la salida desactivada antes de colocarlo.', retry: 'La corriente que quieres medir tiene que atravesar el amperímetro. Conectarlo entre + y − puede causar un cortocircuito.' },
  'Ω': { name: 'resistencia de R', options: ['R conectada con la fuente activa', 'Una punta en la resistencia y otra en la fuente', 'Una punta en cada extremo de R aislada'], right: 2, explanation: 'El modo Ω usa corriente del propio multímetro. Mide R aislada del circuito y sin alimentación.', retry: 'Para conocer el valor de R, aísla la pieza y quita la alimentación antes de medir.' },
  Pinza: { name: 'corriente con pinza', options: ['Alrededor del cable de ida y el de vuelta', 'Alrededor de un solo cable', 'Alrededor de la carcasa de R'], right: 1, explanation: 'Al cerrar la pinza en un solo conductor, mides la corriente que pasa por ese cable.', retry: 'Busca un solo conductor de la rama. Si abrazas la ida y la vuelta, sus efectos se compensan.' },
};

function measure() {
  const section = el('div', 'experiment');
  const title = el('h2', '', 'Coloca el instrumento');
  const question = el('p', 'lab-hint');
  const drawing = diagram(124, 'Resistencia para el ejercicio de medición');
  const answers = el('div', 'answer-list');
  const feedback = live();
  let current = 'V';

  function paint(showAnswer) {
    const isResistance = showAnswer && current === 'Ω';
    drawing.canvas.setAttribute('aria-label', showAnswer ? measurements[current].explanation : 'Resistencia R para el ejercicio de ' + measurements[current].name);
    drawing.draw(ctx => {
      const left = isResistance ? 100 : 24;
      const right = isResistance ? 260 : 336;
      const y = 54;
      const seriesMeter = showAnswer && current === 'A';
      if (!isResistance) {
        if (seriesMeter) {
          wire(ctx, [[24, y], [61, y]], colors.quiet);
          wire(ctx, [[91, y], [128, y]], colors.quiet);
        } else {
          wire(ctx, [[left, y], [128, y]], colors.quiet);
        }
        wire(ctx, [[232, y], [right, y]], colors.quiet);
        dot(ctx, left, y, false, colors.warm, 4.5);
        dot(ctx, right, y, false, colors.ink, 4.5);
        label(ctx, '+', left, y - 13, colors.warm, 18);
        label(ctx, '−', right, y - 13, colors.ink, 18);
      }
      resistor(ctx, 128, 232, y, 'R');
      if (!showAnswer) return;
      if (current === 'V' || current === 'Ω') {
        wire(ctx, [[128, y], [128, 95], [164, 95]]);
        wire(ctx, [[196, 95], [232, 95], [232, y]]);
        dot(ctx, 128, y);
        dot(ctx, 232, y);
        dot(ctx, 180, 95, false, colors.accent, 15);
        label(ctx, current, 180, 101, colors.accent);
      }
      if (seriesMeter) {
        dot(ctx, 76, y, false, colors.accent, 15);
        label(ctx, 'A', 76, y + 6, colors.accent);
      }
      if (current === 'Pinza') {
        ctx.beginPath();
        ctx.ellipse(78, y, 10, 18, 0.3, 0, 2 * Math.PI);
        ctx.strokeStyle = colors.accent;
        ctx.lineWidth = 2.5;
        ctx.stroke();
        label(ctx, 'Pinza', 78, 94, colors.accent, 13);
      }
    });
  }

  function update(id) {
    current = id;
    const task = measurements[id];
    question.textContent = 'Quieres medir ' + task.name + '. ¿Dónde lo colocas?';
    feedback.textContent = '';
    feedback.removeAttribute('data-result');
    answers.replaceChildren();
    for (const [index, text] of task.options.entries()) {
      const option = button(text, 'answer');
      option.setAttribute('aria-pressed', 'false');
      option.addEventListener('click', () => {
        const correct = index === task.right;
        for (const peer of answers.children) {
          peer.setAttribute('aria-pressed', String(peer === option));
          peer.removeAttribute('data-result');
        }
        option.dataset.result = correct ? 'correct' : 'retry';
        feedback.dataset.result = option.dataset.result;
        feedback.textContent = correct ? task.explanation : task.retry;
        paint(correct);
      });
      answers.append(option);
    }
    paint(false);
  }
  section.append(title, choices('Qué vas a medir', [['V', 'Voltios'], ['A', 'Amperios'], ['Ω', 'Ohmios'], ['Pinza', 'Pinza']], current, update), question, drawing.canvas, answers, feedback);
  update(current);
  return section;
}

function rheostat() {
  const section = el('div', 'experiment');
  const schematic = diagram(126, 'Reóstato con bornes fijos A y B y contacto móvil C');
  const slider = el('input', 'range');
  slider.type = 'range';
  slider.id = 'posicion';
  slider.min = '0';
  slider.max = '330';
  slider.step = '1';
  slider.value = '165';
  const position = el('span', 'position');
  const positionLabel = el('label', 'range-label', 'Cursor desde A');
  positionLabel.htmlFor = slider.id;
  positionLabel.append(position);
  const value = el('output', 'metric');
  value.htmlFor = slider.id;
  value.setAttribute('aria-live', 'off');
  const feedback = live();
  const display = el('div', 'reading');
  display.append(el('span', 'lab-counter', 'Lectura ideal'), value);
  let pair = 'AC';

  function update() {
    const fromA = Number(slider.value);
    const cursor = 100 * fromA / 330;
    const resistance = { AC: fromA, CB: 330 - fromA, AB: 330 }[pair];
    const x = 28 + 304 * cursor / 100;
    const left = pair === 'CB' ? x : 28;
    const right = pair === 'AC' ? x : 332;
    position.textContent = format.format(cursor) + ' %';
    slider.setAttribute('aria-valuetext', position.textContent + ' del recorrido desde A');
    value.value = format.format(resistance) + ' Ω';
    schematic.canvas.setAttribute('aria-label', 'Reóstato de 330 ohmios. Bornes seleccionados ' + pair.split('').join(' y ') + '. Cursor al ' + position.textContent + ' desde A.');
    schematic.draw(ctx => {
      wire(ctx, [[28, 80], [332, 80]], colors.ghost, false, 6);
      if (right > left) wire(ctx, [[left, 80], [right, 80]], colors.accent, false, 8);
      wire(ctx, [[x, 40], [x, 71]], colors.ink);
      wire(ctx, [[x - 4, 66], [x, 72], [x + 4, 66]], colors.ink);
      dot(ctx, 28, 80, pair.includes('A'), colors.ink);
      dot(ctx, 332, 80, pair.includes('B'), colors.ink);
      dot(ctx, x, 37, pair.includes('C'), colors.ink);
      label(ctx, 'A', 28, 111);
      label(ctx, 'B', 332, 111);
      label(ctx, 'C', x, 24);
    });
    const target = pair !== 'AB' && resistance === 60;
    feedback.dataset.result = target ? 'correct' : 'hint';
    let message;
    if (target) message = 'Objetivo conseguido. Entre estos dos bornes hay exactamente 60 Ω.';
    else if (pair === 'AB') message = 'Entre los bornes fijos, el cursor no cambia la lectura.';
    else message = (resistance > 60 ? 'Para bajar la lectura, acerca' : 'Para subir la lectura, aleja') + ' el cursor del borne ' + (pair === 'AC' ? 'A.' : 'B.');
    if (feedback.textContent !== message) feedback.textContent = message;
  }

  const modes = choices('Dónde están las puntas', [['AC', 'A–C'], ['CB', 'C–B'], ['AB', 'A–B']], pair, id => {
    pair = id;
    update();
  });
  const fine = el('div', 'lab-controls');
  for (const [amount, caption] of [[-1, 'Hacia A · 1 Ω'], [1, 'Hacia B · 1 Ω']]) {
    const control = button(caption);
    control.addEventListener('click', () => {
      slider.value = Math.max(0, Math.min(330, Number(slider.value) + amount));
      update();
    });
    fine.append(control);
  }
  slider.addEventListener('input', update);
  section.append(el('h2', '', 'Busca 60 Ω'), el('p', 'lab-hint', 'Elige dos bornes, mueve el cursor y mira qué parte estás midiendo.'), modes, schematic.canvas, positionLabel, slider, fine, display, feedback);
  update();
  return section;
}

const ohmReadings = [[1.38, 0.06], [4.20, 0.18], [8.18, 0.34], [17.94, 0.78]];

function ohm() {
  const section = el('div', 'experiment');
  const stats = el('div', 'readings-pair');
  const volts = el('strong', 'metric');
  const amps = el('strong', 'metric');
  for (const [text, result] of [['Tensión', volts], ['Corriente', amps]]) {
    const metric = el('div');
    metric.append(el('span', 'lab-counter', text), result);
    stats.append(metric);
  }
  const form = el('form', 'ohm-form');
  const label = el('label', '', '¿Cuántos ohmios te salen?');
  label.htmlFor = 'resultado-ohm';
  const input = el('input', 'text-input');
  input.type = 'text';
  input.inputMode = 'decimal';
  input.id = label.htmlFor;
  input.placeholder = 'En Ω';
  const check = button('Comprobar', 'button primary');
  check.type = 'submit';
  const solution = button('Ver cálculo');
  const row = el('div', 'lab-controls');
  row.append(input, check);
  form.append(label, row, solution);
  const result = live();
  let selected = 1;
  function update(id) {
    selected = Number(id);
    volts.textContent = precise.format(ohmReadings[selected][0]) + ' V';
    amps.textContent = precise.format(ohmReadings[selected][1]) + ' A';
    input.value = '';
    result.textContent = '';
    result.removeAttribute('data-result');
  }
  const reading = choices('Fila de la hoja de medidas', ohmReadings.map((_, index) => [String(index), 'Fila ' + (index + 1)]), '1', update);
  function calculation() {
    const [voltage, current] = ohmReadings[selected];
    return precise.format(voltage) + ' V ÷ ' + precise.format(current) + ' A = ' + precise.format(voltage / current) + ' Ω.';
  }
  form.addEventListener('submit', event => {
    event.preventDefault();
    const typed = input.value.trim().replace(',', '.');
    const [voltage, current] = ohmReadings[selected];
    if (!/^\d+(\.\d+)?$/.test(typed)) {
      result.dataset.result = 'retry';
      result.textContent = 'Escribe un número, por ejemplo 21,45.';
    } else if (Math.abs(Number(typed) - voltage / current) <= 0.055) {
      result.dataset.result = 'correct';
      result.textContent = 'Correcto. ' + calculation();
    } else {
      result.dataset.result = 'retry';
      result.textContent = 'Prueba a dividir la tensión en voltios por la corriente en amperios.';
    }
  });
  solution.addEventListener('click', () => {
    result.dataset.result = 'hint';
    result.textContent = calculation();
  });
  section.append(el('h2', '', 'Calcula R = U ÷ I'), el('p', 'lab-hint', 'Elige una fila de la hoja y calcula su resistencia.'), reading, stats, form, result);
  update(selected);
  return section;
}

function generatorCurve() {
  const model = { voltage: 12.5, shortCircuitCurrent: 42.48 };
  const section = el('section', 'experiment');
  const graph = diagram(196, 'Curva de potencia frente a corriente');
  const range = el('input', 'range');
  Object.assign(range, { type: 'range', id: 'punto-curva', min: '0', max: '100', step: '1', value: '50' });
  const caption = el('label', 'range-label', 'Corriente respecto a Icc');
  caption.htmlFor = range.id;
  const percent = el('span', 'position');
  caption.append(percent);
  const output = live();
  let mode = 'power';

  function values(fraction) {
    const current = model.shortCircuitCurrent * fraction;
    const voltage = model.voltage * (1 - fraction);
    return { current, voltage, power: current * voltage };
  }

  function update() {
    const position = Number(range.value);
    const fraction = position / 100;
    const reading = values(fraction);
    const isPower = mode === 'power';
    const maxY = isPower ? 140 : 14;
    const toX = part => 43 + 281 * part;
    const toY = valor => 151 - 120 * valor / maxY;
    const fromFraction = part => [toX(part), toY(values(part)[mode])];

    graph.draw(ctx => {
      wire(ctx, [[43, 31], [43, 151], [324, 151]], colors.ghost, false, 1.1);
      for (const value of isPower ? [35, 70, 105, 140] : [3.5, 7, 10.5, 14]) {
        const y = toY(value);
        wire(ctx, [[43, y], [324, y]], '#ded4c6', true, 1);
        label(ctx, String(value).replace('.', ','), 23, y + 4, colors.quiet, 11);
      }
      label(ctx, isPower ? 'P (W)' : 'U (V)', 24, 17, colors.quiet, 12);
      label(ctx, '0', 43, 172, colors.quiet, 11);
      label(ctx, '21,24', toX(.5), 172, colors.quiet, 11);
      label(ctx, '42,48', 324, 172, colors.quiet, 11);
      label(ctx, 'I (A)', 182, 190, colors.quiet, 12);
      wire(ctx, Array.from({ length: 41 }, (_, index) => fromFraction(index / 40)));
      const [x, y] = fromFraction(fraction);
      wire(ctx, [[x, 151], [x, y]], colors.ghost, true, 1);
      dot(ctx, x, y, true, colors.accent, 5);
    });

    percent.textContent = position + ' %';
    const text = precise.format(reading.current) + ' A · ' + precise.format(reading.voltage) + ' V · ' + precise.format(reading.power) + ' W';
    output.textContent = text + (position === 50 ? ' · Máximo teórico' : '');
    graph.canvas.setAttribute('aria-label', (isPower ? 'Curva de potencia' : 'Curva de tensión') + '. ' + output.textContent);
  }

  const tabs = choices('Magnitud del eje vertical', [['power', 'Potencia'], ['voltage', 'Tensión']], mode, next => {
    mode = next;
    update();
  });
  const shortcuts = el('div', 'lab-controls');
  for (const [name, value] of [['Vacío', 0], ['Máximo', 50], ['Cortocircuito teórico', 100]]) {
    const control = button(name);
    control.addEventListener('click', () => { range.value = value; update(); });
    shortcuts.append(control);
  }
  range.addEventListener('input', update);
  section.append(el('h2', '', 'Explora las dos curvas'), el('p', 'lab-hint', 'Elige la gráfica y mueve la corriente del modelo para leer cada punto.'), tabs, graph.canvas, caption, range, shortcuts, output);
  update();
  return section;
}

export const experiments = { mesa: bench, conexiones: connect, medidas: measure, reostato: rheostat, ohm, "curva-potencia": generatorCurve };

export { colors, diagram, dot, label, live, ohmReadings, wire };
