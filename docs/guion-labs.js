import { button, choices, el } from './ui.js';
import { colors, diagram, dot, label, live, ohmReadings, wire } from './experiments.js';

const formatter = new Intl.NumberFormat('es-ES', { maximumFractionDigits: 3 });
const fmt = value => formatter.format(Math.abs(value) < 1e-10 ? 0 : value);
const rad = angle => angle * Math.PI / 180;
const degrees = angle => angle * 180 / Math.PI;

export function quizFor(questions) {
  const section = el('section', 'exercise-guide');
  section.append(el('h2', '', 'Comprueba lo que has entendido'));
  for (const [question, answers, right, reasoning] of questions) {
    const field = el('fieldset', 'quiz-question');
    const options = el('div', 'answer-list');
    const status = live();
    field.append(el('legend', '', question));
    for (const [index, text] of answers.entries()) {
      const choice = button(text, 'answer');
      choice.setAttribute('aria-pressed', 'false');
      choice.addEventListener('click', () => {
        for (const sibling of options.children) {
          sibling.removeAttribute('data-result');
          sibling.setAttribute('aria-pressed', String(sibling === choice));
        }
        const result = index === right ? 'correct' : 'retry';
        choice.dataset.result = result;
        status.dataset.result = result;
        status.textContent = index === right ? 'Correcto. ' + reasoning : 'Vuelve a mirar el esquema o el paso correspondiente.';
      });
      options.append(choice);
    }
    field.append(options, status);
    section.append(field);
  }
  return section;
}

function resultTable(headings, rows) {
  const area = el('div', 'lab-table-wrap');
  area.tabIndex = 0;
  area.setAttribute('role', 'region');
  area.setAttribute('aria-label', 'Tabla de resultados');
  const table = el('table', 'lab-table');
  const head = el('thead');
  const headingsRow = el('tr');
  for (const item of headings) {
    const cell = el('th', '', item);
    cell.scope = 'col';
    headingsRow.append(cell);
  }
  head.append(headingsRow);
  const body = el('tbody');
  for (const row of rows) {
    const line = el('tr');
    row.forEach((item, index) => {
      const cell = el(index === 0 ? 'th' : 'td', '', typeof item === 'number' ? fmt(item) : item);
      if (index === 0) cell.scope = 'row';
      line.append(cell);
    });
    body.append(line);
  }
  table.append(head, body);
  area.append(table);
  return area;
}

function reportCalculator({ title, description, fields, solve, presets = [] }) {
  const root = el('section', 'experiment');
  const form = el('form', 'calc-form');
  const controls = el('div', 'calc-inputs');
  const status = live();
  const result = el('div');
  const inputs = fields.map(([name, value], index) => {
    const field = el('div', 'calc-field');
    const id = 'dato-informe-' + index;
    const labelNode = el('label', '', name);
    labelNode.htmlFor = id;
    const input = el('input', 'text-input');
    input.id = id;
    input.inputMode = 'decimal';
    input.value = String(value).replace('.', ',');
    field.append(labelNode, input);
    controls.append(field);
    return input;
  });
  function calculate() {
    const values = inputs.map(input => {
      const text = input.value.trim().replace(',', '.');
      return /^[+\-]?(?:\d+(?:\.\d*)?|\.\d+)$/.test(text) ? Number(text) : NaN;
    });
    const answer = values.every(Number.isFinite) ? solve(values) : { error: 'Introduce un número en cada casilla. Puedes usar coma decimal.' };
    result.replaceChildren();
    status.textContent = answer.error ?? answer.summary ?? 'Resultados de cálculo para las lecturas introducidas.';
    status.dataset.result = answer.error ? 'retry' : 'hint';
    if (answer.visual) result.append(answer.visual);
    if (answer.rows) result.append(resultTable(answer.headings ?? ['Magnitud', 'Valor'], answer.rows));
  }
  form.addEventListener('submit', event => { event.preventDefault(); calculate(); });
  const submit = button('Calcular', 'button primary');
  submit.type = 'submit';
  form.append(controls, submit);
  root.append(el('h2', '', title), el('p', 'lab-hint', description));
  if (presets.length) {
    const bar = el('div', 'lab-controls');
    for (const [name, values] of presets) {
      const control = button(name);
      control.onclick = () => {
        inputs.forEach((input, index) => { input.value = String(values[index]).replace('.', ','); });
        calculate();
      };
      bar.append(control);
    }
    root.append(bar);
  }
  root.append(form, status, result);
  calculate();
  return root;
}

function dividers(series) {
  return reportCalculator({
    title: series ? 'Completa una fila de la tabla 6' : 'Completa una fila de la tabla 4',
    description: 'Practica con los valores precargados o escribe las lecturas de tu ensayo.',
    fields: series
      ? [['Rp (Ω)',326],['Up (V)',13.05],['Ux (V)',0.85],['U total (V)',13.94]]
      : [['Rp (Ω)',326],['Ip (A)',0.02],['Ix (A)',0.31],['I total (A)',0.36]],
    solve: ([rp, first, second, total]) => {
      if (rp <= 0 || first <= 0 || second <= 0 || total <= 0) return { error: 'Usa magnitudes positivas para una fila medida. Las filas de cero e infinito se resuelven con el esquema ideal.' };
      const current = series ? first / rp : total;
      const voltage = series ? total : rp * first;
      const rx = series ? second / current : voltage / second;
      const equivalent = series ? rp + rx : rp * rx / (rp + rx);
      return {
        rows: [
          ['Resistencia Rx', fmt(rx) + ' Ω'],
          ['Resistencia equivalente teórica', fmt(equivalent) + ' Ω'],
          ['Cociente con lectura total U/I', fmt(voltage / current) + ' Ω'],
          [series ? 'Corriente estimada' : 'Tensión estimada', series ? fmt(current) + ' A' : fmt(voltage) + ' V'],
          [series ? 'U − (Up + Ux)' : 'I − (Ip + Ix)', fmt(total - first - second) + (series ? ' V' : ' A')],
        ],
      };
    },
  });
}

function generatorTable() {
  return reportCalculator({
    title: 'De las medidas a la resistencia media',
    description: 'Los valores iniciales proceden del ensayo fotografiado. Usa E de vacío y las tres parejas medidas con carga.',
    fields: [['E en vacío (V)',8.75],['U₂ (V)',3.87],['I₂ (A)',1.94],['U₃ (V)',6.13],['I₃ (A)',0.56],['U₄ (V)',6.55],['I₄ (A)',0.38]],
    solve: ([e,u2,i2,u3,i3,u4,i4]) => {
      const readings = [[u2,i2],[u3,i3],[u4,i4]];
      if (e <= 0 || readings.some(([u,i]) => u < 0 || u > e || i <= 0)) return { error: 'Comprueba que E sea positiva, que 0 ≤ U ≤ E y que las tres corrientes de carga sean positivas.' };
      const rows = readings.map(([u,i], n) => ['Ensayo ' + (n + 2), (e - u)/i, u/i, u*i]);
      return { summary: 'Ri media = ' + fmt(rows.reduce((sum, row) => sum + row[1], 0) / rows.length) + ' Ω.', headings:['Fila','Ri (Ω)','Rc (Ω)','P (W)'], rows };
    },
  });
}

function indirect(currentMethod) {
  const units = currentMethod ? 'A' : 'V';
  const example = currentMethod ? [100,1.6,0.88,2.2] : [100,120,160,210];
  const original = currentMethod ? [100,1.6,0.88,1.23] : example;
  return reportCalculator({
    title: currentMethod ? 'Resuelve la tabla 2' : 'Resuelve la tabla 4',
    description: 'Prueba una terna de lecturas y revisa la impedancia, el factor de potencia y el argumento de cada fasor.',
    fields: ['Rp (Ω)', 'Patrón (' + units + ')', 'Bobina (' + units + ')', 'Total (' + units + ')'].map((name, index) => [name, original[index]]),
    presets: currentMethod ? [['Lecturas fotografiadas', original], ['Ejemplo coherente', example]] : [],
    solve: ([rp,a,b,t]) => {
      if ([rp,a,b,t].some(value => value <= 0)) return { error: 'El patrón y las tres magnitudes eficaces deben ser positivos.' };
      const cosine = (t*t - a*a - b*b) / (2*a*b);
      if (Math.abs(cosine) > 1 + 1e-10) return { error: 'Estas tres lecturas no cierran un triángulo fasorial. Revisa las unidades y que las lecturas sean del mismo ensayo.' };
      const factor = Math.max(-1, Math.min(1, cosine));
      const phi = Math.acos(factor);
      const real = a + b * factor;
      const imag = (currentMethod ? -1 : 1) * b * Math.sin(phi);
      const alpha = degrees(Math.atan2(imag, real));
      const sign = currentMethod ? -1 : 1;
      const common = currentMethod ? rp*a : a/rp;
      const apparent = value => common * value;
      const impedance = value => currentMethod ? common/value : value/common;
      const q = apparent(b) * Math.sin(phi);
      const p = apparent(b) * factor;
      const totalP = apparent(a) + p;
      return {
        summary: factor < 0 ? 'La terna da potencia activa negativa en la bobina. Es incompatible con la carga pasiva del ensayo. Revisa las lecturas antes de usar el resultado.' : 'La suma fasorial total es ' + fmt(real) + (imag < 0 ? ' − j' : ' + j') + fmt(Math.abs(imag)) + ' ' + units + '.',
        visual: sumDiagram(a, real, imag, currentMethod ? 'I' : 'U'),
        headings:['Fila','U (V)','I (A)','|Z| (Ω)','fdp','P (W)','Q (var)','S (VA)','Argumento (°)'],
        rows:[
          ['Patrón',currentMethod ? common : a,currentMethod ? a : common,rp,1,apparent(a),0,apparent(a),0],
          ['Bobina',currentMethod ? common : b,currentMethod ? b : common,impedance(b),factor,p,q,apparent(b),sign*degrees(phi)],
          ['Total',currentMethod ? common : t,currentMethod ? t : common,impedance(t),totalP/apparent(t),totalP,q,apparent(t),alpha],
        ],
      };
    },
  });
}

function coil() {
  return reportCalculator({
    title: 'Comprueba y calcula el circuito equivalente',
    description: 'Las lecturas fotografiadas dan 8 W. Cambia al ejemplo con 24 W para practicar el despeje con un conjunto coherente.',
    fields:[['U continua (V)',3],['I continua (A)',0.22],['U alterna (V)',160],['I alterna (A)',1.07],['Potencia activa total (W)',8],['Frecuencia (Hz)',50]],
    presets:[['Lecturas fotografiadas',[3,0.22,160,1.07,8,50]],['Ejemplo coherente',[3,0.22,160,1.07,24,50]]],
    solve: ([ud,id,u,i,p,f]) => {
      if ([ud,id,u,i,f].some(value => value <= 0) || p < 0) return { error: 'Revisa las unidades y usa magnitudes positivas para tensión, corriente y frecuencia.' };
      const rs = ud/id;
      const s = u*i;
      const copper = rs*i*i;
      const core = p-copper;
      const rows = [['Rs',fmt(rs) + ' Ω'],['Pérdidas de cobre',fmt(copper) + ' W'],['S',fmt(s) + ' VA']];
      if (p > s || core <= 0) {
        return { error: p > s ? 'P supera U × I. Revisa las lecturas.' : 'Las pérdidas de cobre (' + fmt(copper) + ' W) igualan o superan P total. Con estas lecturas no se puede identificar un Rp finito positivo.', rows };
      }
      const q = Math.sqrt(s*s-p*p);
      const vx = Math.hypot(core/i,q/i);
      rows.push(['P activa total',fmt(p) + ' W'],['Pérdidas del núcleo',fmt(core) + ' W'],['Q',fmt(q) + ' var'],['Factor de potencia',fmt(p/s)],['|Vx|',fmt(vx) + ' V'],['Rp',fmt(vx*vx/core) + ' Ω']);
      if (q > 0) {
        const xl = vx*vx/q;
        rows.push(['XL',fmt(xl) + ' Ω'],['L',fmt(xl/(2*Math.PI*f)) + ' H']);
      } else rows.push(['XL y L','Q = 0 · sin valor finito estimable por este método']);
      return { rows };
    },
  });
}

function ohmGraph() {
  const root = el('section', 'experiment');
  const graph = diagram(192, 'Gráfica de corriente medida en función de la tensión');
  const status = live();
  const slope = ohmReadings.reduce((sum,[u,i]) => sum + u*i,0) / ohmReadings.reduce((sum,[u]) => sum + u*u,0);
  const x = u => 47 + u*14;
  const y = i => 145 - i*125;
  function render(active) {
    graph.draw(ctx => {
      wire(ctx, [[47,25],[47,145],[328,145]], colors.ghost);
      for (const u of [0,5,10,15,20]) label(ctx, String(u), x(u), 165, colors.quiet, 12);
      for (const i of [.2,.4,.6,.8]) label(ctx, fmt(i), 24, y(i)+4, colors.quiet, 11);
      label(ctx, 'I (A)', 23, 20, colors.quiet, 12);
      label(ctx, 'U (V)', 189, 185, colors.quiet, 12);
      wire(ctx, [[x(0),y(0)],[x(20),y(20*slope)]], colors.ghost, true);
      ohmReadings.forEach(([u,i], index) => dot(ctx,x(u),y(i),true,index === active ? colors.accent : colors.ghost,index === active ? 5 : 3));
    });
    const [u,i] = ohmReadings[active];
    status.textContent = fmt(u) + ' V · ' + fmt(i) + ' A · Rx = ' + fmt(u/i) + ' Ω';
  }
  root.append(el('h2', '', 'Marca los cuatro puntos'), el('p','lab-hint','La línea discontinua es un ajuste por el origen. Pendiente ≈ ' + fmt(slope) + ' S. Su inversa es ' + fmt(1/slope) + ' Ω.'), choices('Fila medida', ohmReadings.map((_,index) => [index,'Fila '+(index+1)]),0,render), graph.canvas, status);
  render(0);
  return root;
}

const scopeModes = {
  r: { name: 'Resistencia', model: 'R = 330 Ω', impedance: () => [330,0] },
  l: { name: 'Inductancia', model: 'L = 0,318 H en el ejemplo', impedance: f => [0,2*Math.PI*f*.318] },
  c: { name: 'Condensador', model: 'C = 18 µF', impedance: f => [0,-1/(2*Math.PI*f*18e-6)] },
  rl: { name: 'Carga RL', model: 'R = 100 Ω y L = 0,318 H en el ejemplo', impedance: f => [100,2*Math.PI*f*.318] },
};

function rangeField(id, description, min, max, value, step = 1) {
  const field = el('div', 'scope-field');
  const caption = el('label', 'range-label', description);
  const valueLabel = el('span', 'position');
  const range = el('input', 'range');
  Object.assign(range, { type:'range', id, min, max, value, step });
  caption.htmlFor = id;
  caption.append(valueLabel);
  field.append(caption, range);
  return { field, range, valueLabel };
}

function phasor(ctx, origin, end, color, name, offset) {
  const angle = Math.atan2(end[1]-origin[1],end[0]-origin[0]);
  const arrow = offset => [end[0]-9*Math.cos(angle+offset),end[1]-9*Math.sin(angle+offset)];
  wire(ctx,[origin,end],color);
  wire(ctx,[arrow(.53),end,arrow(-.53)],color);
  label(ctx,name,end[0]+offset[0],end[1]+offset[1],color,13);
}

function sumDiagram(first, real, imag, quantity) {
  const graph = diagram(174,'Suma de los fasores del patrón y la bobina: el fasor total une el origen con el extremo de la bobina.');
  const minX = Math.min(0,real);
  const maxX = Math.max(first,real);
  const scale = Math.min(251/(maxX-minX),91/Math.max(Math.abs(imag),1e-10));
  const left = 45-minX*scale;
  const level = imag > 0 ? 133 : 39;
  const origin = [left,level];
  const pattern = [left+first*scale,level];
  const total = [left+real*scale,level-imag*scale];
  graph.draw(ctx => {
    wire(ctx,[[29,level],[328,level]],colors.ghost,false,1);
    phasor(ctx,origin,pattern,colors.accent,quantity+'₁',[0,-11]);
    phasor(ctx,pattern,total,colors.quiet,quantity+'₂',[13,14]);
    phasor(ctx,origin,total,'#3e624d',quantity+'₃',[-13,15]);
    dot(ctx,...origin,true,colors.ink,2.5);
  });
  return graph.canvas;
}

function scope(initial, selectable = false) {
  const voltageOnly = initial === 'red';
  const root = el('section','experiment');
  const graph = diagram(192,'Representación temporal simulada');
  const scopeInfo = live();
  const phaseInfo = live();
  const measurements = el('div');
  const amplitude = rangeField('eficaz-virtual','Tensión eficaz',40,voltageOnly ? 250 : 180,voltageOnly ? 230 : 160);
  const frequency = rangeField('frecuencia-virtual','Frecuencia',25,100,50);
  const cursor = rangeField('cursor-virtual','Cursor B respecto a A',-50,50,0,.1);
  const align = button('Alinear B con el cruce de I');
  const cursorControls = el('div', 'scope-controls');
  cursorControls.append(cursor.field, align);
  const currentColor = '#3e624d';
  let mode = initial;
  let view = 'time';

  function model() {
    const u = Number(amplitude.range.value);
    const f = Number(frequency.range.value);
    const period = 1000/f;
    if (voltageOnly) return { u, f, period };
    const [resistance,reactance] = scopeModes[mode].impedance(f);
    const theta = -Math.atan2(reactance,resistance);
    return { u, f, period, theta, i: u/Math.hypot(resistance,reactance) };
  }

  function drawTime(ctx, data) {
    const { u, period, theta } = data;
    const x = fraction => 30 + (fraction+.25)*200;
    const y = (fraction, scale = 1) => 91 - fraction*scale;
    for (let index=0; index<=6; index++) {
      const pos = x(index*.25-.25);
      wire(ctx,[[pos,17],[pos,159]],'#e3dbce',false,1);
      label(ctx,fmt((index*.25-.25)*period),pos,175,colors.quiet,10);
    }
    for (const n of [-4,-3,-2,-1,0,1,2,3,4]) wire(ctx,[[30,91+n*16],[330,91+n*16]],n === 0 ? colors.ghost : '#e3dbce',false,1);
    label(ctx,'t (ms)',177,189,colors.quiet,11);
    const points = Array.from({length:121},(_,index)=>index/80-.25);
    wire(ctx,points.map(t=>[x(t),y(Math.sin(2*Math.PI*t),voltageOnly ? Math.SQRT2*u/100*16 : 55)]));
    if (!voltageOnly) {
      wire(ctx,points.map(t=>[x(t),y(Math.sin(2*Math.PI*t+theta),49)]),currentColor,false,2);
      const a = x(.5);
      const b = x(.5+Number(cursor.range.value)/100);
      wire(ctx,[[a,17],[a,159]],colors.accent,true,1.3);
      wire(ctx,[[b,17],[b,159]],currentColor,true,1.3);
      label(ctx,'A',a-7,13,colors.accent,11);
      label(ctx,'B',b+7,13,currentColor,11);
    }
  }

  function drawPhasors(ctx, theta) {
    const origin = [115,96];
    wire(ctx,[[34,96],[323,96]],colors.ghost,false,1);
    wire(ctx,[[115,17],[115,177]],colors.ghost,false,1);
    label(ctx,'Real',311,113,colors.quiet,11);
    label(ctx,'Imaginario',119,13,colors.quiet,11);
    phasor(ctx,origin,[253,96],colors.accent,'V',[12,-8]);
    if (!voltageOnly) {
      const end = [origin[0]+65*Math.cos(theta),origin[1]-65*Math.sin(theta)];
      phasor(ctx,origin,end,currentColor,'I',[12,-7]);
    }
    dot(ctx,...origin,true,colors.ink,2.5);
  }

  function update() {
    const data = model();
    const { u, f, period, i, theta } = data;
    const showCursors = !voltageOnly && view === 'time';
    const angle = voltageOnly ? 0 : degrees(theta);
    const signedTime = Number(cursor.range.value)*period/100;
    amplitude.valueLabel.textContent = fmt(u) + ' V';
    frequency.valueLabel.textContent = fmt(f) + ' Hz';
    cursor.valueLabel.textContent = fmt(signedTime) + ' ms';
    cursor.range.setAttribute('aria-valuetext', fmt(signedTime) + ' milisegundos respecto a A');
    cursorControls.hidden = !showCursors;
    graph.canvas.setAttribute('aria-label', view === 'time' ? 'Ondas en función del tiempo en milisegundos' : 'Fasores de tensión y corriente con la tensión como referencia');
    graph.draw(ctx => view === 'time' ? drawTime(ctx,data) : drawPhasors(ctx,theta));
    scopeInfo.textContent = 'Período: ' + fmt(period) + ' ms.' + (voltageOnly
      ? ' Escala vertical: 100 V/div. El pico ocupa ' + fmt(Math.SQRT2*u/100) + ' divisiones desde cero.'
      : ' ' + scopeModes[mode].model + '. En el dibujo, V e I tienen escalas verticales independientes.');
    const rows = [['Pico',fmt(Math.SQRT2*u) + ' V'],['Eficaz',fmt(u) + ' V'],['Frecuencia',fmt(f) + ' Hz'],['Fasor polar',fmt(u) + ' ∠ 0° V'],['Fasor cartesiano',fmt(u) + ' + j0 V']];
    if (!voltageOnly) {
      const real = i*Math.cos(theta);
      const imag = i*Math.sin(theta);
      const other = [fmt(Math.SQRT2*i)+' A',fmt(i)+' A',fmt(f)+' Hz',fmt(i)+' ∠ '+fmt(angle)+'° A',fmt(real)+(imag < -1e-10 ? ' − j' : ' + j')+fmt(Math.abs(imag))+' A'];
      rows.forEach((row,index)=>row.push(other[index]));
    }
    measurements.replaceChildren(resultTable(voltageOnly ? ['Magnitud','CH1 · V'] : ['Magnitud','CH1 · V','CH2 · I'],rows));
    phaseInfo.textContent = showCursors
      ? 'Δt = ' + fmt(signedTime) + ' ms · ángulo leído de I: ' + fmt(-360*signedTime/period) + '°. Modelo: ' + fmt(angle) + '°.'
      : '';
  }

  align.onclick = () => {
    cursor.range.value = -degrees(model().theta)/3.6;
    update();
  };
  for (const field of [amplitude,frequency,cursor]) field.range.addEventListener('input',update);
  root.append(el('h2','','Osciloscopio virtual'), el('p','lab-hint','Las lecturas son de un modelo ideal para practicar cómo rellenar las figuras y la tabla.'));
  if (selectable) root.append(choices('Carga del osciloscopio', [['r','R'],['l','L'],['c','C'],['rl','RL']], mode, next=>{ mode=next; cursor.range.value=0; update(); }));
  root.append(choices('Representación', [['time','Ondas'],['phasor','Fasores']], view, next=>{ view=next; update(); }),graph.canvas);
  if (!voltageOnly) root.append(el('p','scope-legend','V · tensión (marrón)     I · corriente (verde)'));
  root.append(amplitude.field,frequency.field);
  if (!voltageOnly) root.append(cursorControls,phaseInfo);
  root.append(scopeInfo,measurements);
  update();
  return root;
}

export const guideLabs = {
  'tabla-paralelo': () => dividers(false),
  'tabla-serie': () => dividers(true),
  'tabla-generador': generatorTable,
  'tres-i': () => indirect(true),
  'tres-u': () => indirect(false),
  'modelo-bobina': coil,
  'ohm-grafica': ohmGraph,
  'onda-red': () => scope('red'),
  'onda-desfase': () => scope('rl',true),
  'onda-r': () => scope('r'),
  'onda-l': () => scope('l'),
  'onda-c': () => scope('c'),
  'onda-rl': () => scope('rl'),
};
