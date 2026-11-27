export const guiones = {
  1: [
    ['Guion pp. 3–28', 'Cómo preparar el puesto y cerrar el informe', 'protocolo-laboratorio'],
    ['Informe p. 2 · §1–2', 'Red de 230 V y red de 400 V', 'redes'],
    ['Informe pp. 3–4 · §3–4', 'Dos salidas de alterna y una de continua', 'fuente-regulable'],
    ['Informe p. 5 · Óhmetro', 'Tres parejas de bornes y ajuste a 60 Ω', 'reostato'],
    ['Informe p. 6 · Pinza', 'Ajuste a 300 Ω y comparación de instrumentos', 'ensayo-pinza'],
    ['Informe pp. 6–7', 'Circuito abierto, cortocircuito y figuras a, b y c', 'montajes-medida'],
    ['Informe pp. 7–8', 'Imágenes del multímetro y conclusiones', 'bornes-polimetro'],
  ],
  2: [
    ['Informe pp. 2–3 · §1', 'Tablas 1–2, gráfica I en función de U y pregunta sobre K', 'ohm-grafica'],
    ['Informe pp. 4–5 · §2', 'Tablas 3–4 y tres cuestiones de paralelo', 'divisor-corriente'],
    ['Informe pp. 6–7 · §3', 'Tablas 5–6 y tres cuestiones de serie', 'divisor-tension'],
    ['Informe pp. 4 y 6', 'Filas teóricas con Rx igual a cero o infinita', 'extremos-divisores'],
    ['Informe p. 8 · §4', 'Tablas 7–8 y resistencia interna media', 'generador'],
    ['Informe pp. 9–11', 'Tabla 9, tres gráficas, máximo y conclusiones', 'potencia-generador'],
  ],
  3: [
    ['Informe p. 2 · §1', 'Tablas 1–2 y fasores del método de tres amperímetros', 'tres-amperimetros'],
    ['Informe p. 3 · §2', 'Tablas 3–4 y fasores del método de tres voltímetros', 'tres-voltimetros'],
    ['Informe pp. 4–5 · §3', 'Figuras 3–4, tablas 5–7 y circuito equivalente', 'bobina'],
    ['Informe pp. 5–6', 'Cobre, núcleo y comprobación del vatímetro', 'perdidas-bobina'],
    ['Informe p. 6', 'Comparación de las tres impedancias', 'comparar-impedancias'],
  ],
  4: [
    ['Informe pp. 2–3 · §1', 'Figuras 1–3 y tabla 1. Tensión de red y fasor', 'tension-alterna'],
    ['Informe p. 4 · §2', 'Figura 4. Canales, adaptador y cursores', 'cursores-desfase'],
    ['Informe p. 5 · §2A', 'Figuras 5–6 y tabla 2. Resistencia de 330 Ω', 'ondas-r'],
    ['Informe p. 6 · §2B', 'Figuras 7–8 y tabla 3. Inductancia', 'ondas-l'],
    ['Informe p. 7 · §2C', 'Figuras 9–10 y tabla 4. Condensador de 18 µF', 'ondas-c'],
    ['Informe p. 8 · §2D', 'Figuras 11–12 y tabla 5. Carga RL serie', 'ondas-rl'],
  ],
};

export const referenciasGuiones = [
  { id:'p1-volti', title:'Selección de bornes para tensión', detail:'Informe de la práctica 1, p. 7. Identifica COM y VΩ.' },
  { id:'p1-amperi', title:'Selección de bornes para corriente', detail:'Informe de la práctica 1, p. 8. Identifica COM y la entrada de 10 A.' },
  { id:'p2-interruptor', title:'Interruptor K y conductancia G', detail:'Informe de la práctica 2, p. 3. Sigue la posición del voltímetro imaginario entre los extremos de K.' },
  { id:'p3-fasores-i', title:'Triángulo de corrientes', detail:'Guion de la práctica 3, figura 2. La corriente inductiva se dibuja por debajo de la referencia.' },
  { id:'p3-fasores-u', title:'Triángulo de tensiones', detail:'Guion de la práctica 3, figura 5. La tensión de la bobina se dibuja por encima de la referencia.' },
  { id:'p4-montaje', title:'Montaje común de R, L, C y RL', detail:'Informe de la práctica 4, figura 4. Identifica la carga, el adaptador y qué señal llega a cada canal.' },
  { id:'p4-tension', title:'Medida de una tensión alterna', detail:'Informe de la práctica 4, figura 1. El osciloscopio y el multímetro observan la tensión entre el mismo par de puntos en el montaje docente.' },
].map(ref => ({ ...ref, image: 'guion-' + ref.id + '.webp', alt: ref.title }));
