import { leccionesGuion } from './lecciones-guion.js';
import { referenciasGuiones } from './guiones.js';
import { practicas } from './practicas.js';
import { ampliacion, referenciasAmpliacion } from './ampliacion.js';

export const electrica = {
  id: 'electrica',
  title: 'Fundamentos de Tecnología Eléctrica',
  shortTitle: 'Tecnología eléctrica',
  lessons: [
    {
      practice: 1, id: 'mesa', title: 'La mesa de prácticas', icon: 'bench',
      summary: 'Reconoce la fuente, el polímetro, la pinza y el reóstato.',
      intro: 'Antes del primer cable, distingue qué aparato alimenta el circuito, qué piezas forman el montaje y qué instrumentos sirven para observarlo.',
      lab: 'mesa', refs: ['mesa', 'panel'],
      steps: [
        ['Encuentra la alimentación', 'El panel de la mesa reúne varias salidas. En tus fotos, el mando circular regula la salida seleccionada y el visor VOLT muestra la tensión. Lee la etiqueta de la salida y el guion para saber qué par de bornes corresponde al ejercicio.'],
        ['Distingue continua y alterna', 'CC, DC y el símbolo ⎓ indican corriente continua. Un montaje sencillo en continua tiene dos bornes de alimentación, + y −. CA, AC y ~ indican alterna. En la hoja del banco también aparecen salidas regulables de 0–250 V CA, 0–24 V CA y 0–30 V CC. Son denominaciones del guion, no posiciones que debas copiar de una foto.'],
        ['Lee las etiquetas del panel', 'L1, L2 y L3 son las fases de la red trifásica. N es el neutro y ⏚ es la tierra de protección. La tierra de protección cumple una función de seguridad. Los bloques de 230 V y 400 V y la alterna regulable del laboratorio se trabajan siguiendo el guion, con revisión y supervisión docente.'],
        ['Reconoce la pieza grande', 'La pieza alargada con rejilla y mando deslizante de la foto es un reóstato, una resistencia ajustable. Una resistencia limita la corriente que circula para una tensión dada. En los esquemas la verás como un rectángulo con un borne a cada lado.'],
        ['Separa los instrumentos de medida', 'El multímetro, también llamado polímetro, muestra números. Según su configuración, esos números son voltios, amperios u ohmios. La pinza con mordaza mide corriente alrededor de un conductor. El osciloscopio dibuja una gráfica: el tiempo avanza de izquierda a derecha y la tensión se lee de abajo arriba.'],
      ],
    },
    {
      practice: 1, id: 'conexiones', title: 'Serie y paralelo', icon: 'branches',
      summary: 'Pasa del esquema a los cables, unión por unión.',
      intro: 'Un borne es un lugar donde conectas un cable. Varios bornes unidos directamente por cable forman el mismo nodo. Dibuja y nombra esos nodos antes de montar.',
      lab: 'conexiones', refs: ['ensayo'],
      steps: [
        ['Serie, primer cable', 'Lleva el + de la fuente a un extremo de R₁. Ese es el primer nodo del montaje.'],
        ['Serie, unión central y retorno', 'Une el extremo libre de R₁ con un extremo de R₂. Deja solo esas dos conexiones en este nodo central. Cierra el recorrido uniendo el otro extremo de R₂ al −. Por ambas resistencias pasa la misma corriente.'],
        ['Paralelo, reparte las ramas', 'Une el + a un extremo de R₁ y a un extremo de R₂. Esas tres conexiones comparten nodo. Une los dos extremos libres al − para formar el segundo nodo. Las resistencias tienen la misma tensión, y cada rama lleva su corriente.'],
        ['Compruébalo en el dibujo', 'Señala los dos extremos de R₁. Luego haz lo mismo con R₂. Si las dos empiezan y terminan en los mismos nodos, están en paralelo, aunque estén dibujadas a distinta altura.'],
      ],
    },
    {
      practice: 1, id: 'medidas', title: 'Medir sin improvisar', icon: 'meter',
      summary: 'Elige dónde van las puntas y cuándo usar la pinza.',
      intro: 'La tensión se mide entre dos puntos. La corriente se mide en un camino concreto. La resistencia se mide en la pieza aislada y sin alimentación.',
      lab: 'medidas', refs: ['mesa', 'ensayo'],
      steps: [
        ['Tensión: dos puntas en paralelo', 'Negra a COM y roja a VΩ. Selecciona V⎓ para continua o V~ para alterna. Pon una punta a cada lado del elemento que quieres medir. En continua, si inviertes las puntas, la lectura cambia de signo.'],
        ['Corriente: el multímetro va en serie', 'Con la salida desactivada, abre la rama e intercala el multímetro en la abertura. La punta negra va a COM y la roja al borne de corriente adecuado al rango y al equipo. Selecciona el modo de corriente correspondiente. Nunca pongas un amperímetro directamente entre los bornes de la fuente. Antes de volver a medir tensión, devuelve la punta roja a VΩ.'],
        ['Corriente: la pinza rodea un cable', 'Cierra la mordaza alrededor de un único conductor de la rama que quieres medir. Para continua, la pinza debe admitir A⎓. Ponla a cero según su manual o el guion. Si abrazas juntos la ida y el retorno, sus efectos se compensan.'],
        ['Resistencia: pieza aislada y sin tensión', 'Negra a COM y roja a VΩ. Selector en Ω. Pon una punta en cada borne de la pieza que vas a medir. Si aparece OL en este modo, revisa si hay contacto, si el camino está abierto o si la lectura supera el rango.'],
      ],
    },
    {
      practice: 1, id: 'reostato', title: 'Ajustar el reóstato', icon: 'slider',
      summary: 'Encuentra los bornes y deja la resistencia en 60 Ω.',
      intro: 'El reóstato tiene un recorrido resistivo completo entre A y B. C está unido a un contacto móvil, llamado cursor. Al desplazarlo eliges cuánto recorrido queda entre C y el extremo que uses.',
      lab: 'reostato', refs: ['guion-reostato', 'mesa'],
      steps: [
        ['Prepara la medida con la pieza desconectada', 'En el laboratorio, empieza con el reóstato aislado del circuito y sin alimentación. Negra a COM, roja a VΩ, selector en Ω.'],
        ['Identifica los dos bornes fijos', 'Mide entre A y B y mueve el cursor. La lectura debe mantenerse casi igual. En la hoja de prácticas aparecen 327,3 Ω para una pieza nominal de 330 Ω.'],
        ['Pasa una punta al cursor', 'Deja una punta en A y pasa la otra a C. Para buscar 60 Ω, empieza aproximadamente al 18 % del recorrido desde A, porque 60 dividido entre 330 es aproximadamente 0,18. Si la lectura es demasiado alta, acerca el cursor a A. Si es demasiado baja, aléjalo. Ajusta por lectura, no por distancia.'],
        ['Usa el mismo par al montar', 'Cuando consigas el valor, retira las puntas. Conserva la posición y usa A y C en el circuito. El extremo que queda libre se deja sin conectar en este ejercicio. Antes de alimentar, revisa la tensión y los límites indicados en el guion. Un ajuste casi a cero puede provocar demasiada corriente.'],
      ],
    },
    ...practicas.filter(lesson => lesson.practice === 1),
    ...ampliacion.filter(lesson => lesson.practice === 1),
    ...leccionesGuion.filter(lesson => lesson.practice === 1),
    {
      practice: 2, id: 'ohm', title: 'Tu primer ensayo', icon: 'wave',
      summary: 'Lee una medida real y encuentra la resistencia con V e I.',
      intro: 'En corriente continua, el primer ensayo de la práctica 2 mide tensión y corriente varias veces con el cursor del reóstato fijo. Cada pareja de lecturas permite estimar su resistencia.',
      lab: 'ohm', refs: ['ensayo'],
      steps: [
        ['Lee qué cambia y qué se mantiene', 'En el ensayo de la foto cambia la tensión y se mantiene fijo el cursor del reóstato. El símbolo V marca el voltímetro y A marca la medida de corriente, que en esa hoja se hace con una pinza en la rama.'],
        ['Escribe las unidades', 'La tensión U o V se expresa en voltios (V). La corriente I, en amperios (A). La resistencia R, en ohmios (Ω). Si la corriente está en mA, divide por 1000 para pasarla a A.'],
        ['Divide tensión por corriente', 'Una fila de la hoja tiene 4,20 V y 0,18 A. Al dividir 4,20 entre 0,18 salen 23,33 Ω. Se repite con las demás filas, luego se calcula la media. Pequeñas diferencias entre filas son normales por la resolución de las medidas.'],
        ['Qué verás al pasar a alterna', 'En las fotos de la práctica 3 aparecen una onda en el osciloscopio y un ensayo de una bobina. La bobina responde al cambio de corriente y puede introducir un desfase entre tensión e intensidad. Consulta el ensayo de la bobina y el método de los tres voltímetros de la práctica 3.'],
      ],
    },
    ...leccionesGuion.filter(lesson => lesson.practice === 2),
    ...practicas.filter(lesson => lesson.practice === 2),
    ...ampliacion.filter(lesson => lesson.practice === 2),
    ...practicas.filter(lesson => lesson.practice === 3),
    ...ampliacion.filter(lesson => lesson.practice === 3),
    ...leccionesGuion.filter(lesson => lesson.practice === 4),
  ],
};

export const references = [
  ...referenciasGuiones,
  ...referenciasAmpliacion,
  {id:'hoja-pinza',title:'Tabla de medida con pinza',detail:'Busca los valores de resistencia, tensión y las dos corrientes.',image:'hoja-pinza.webp',alt:'Tabla del ensayo de comparación de corriente.'},
  {id:'tres-amp',title:'Las tres medidas de corriente',detail:'Localiza las ramas del patrón y de la carga inductiva.',image:'tres-amp.webp',alt:'Figura del ensayo con tres amperímetros.'},
{"id": "redes", "title": "Fases y neutro", "detail": "Lee qué dos conductores identifica cada fila antes de comparar las tensiones.", "image": "redes.webp", "alt": "Fases y neutro. Lee qué dos conductores identifica cada fila antes de comparar las tensiones.", "width": 900, "height": 500},
  {"id": "corrientes", "title": "Comparación de corrientes", "detail": "Sigue la bifurcación hacia la resistencia patrón y la incógnita.", "image": "corrientes.webp", "alt": "Comparación de corrientes. Sigue la bifurcación hacia la resistencia patrón y la incógnita.", "width": 900, "height": 456},
  {"id": "serie-real", "title": "Dos reóstatos en la mesa", "detail": "Reconoce las dos cajas con cursor y sigue los cables por sus extremos.", "image": "serie-real.webp", "alt": "Dos reóstatos en la mesa. Reconoce las dos cajas con cursor y sigue los cables por sus extremos.", "width": 900, "height": 426},
  {"id": "generador", "title": "Generador con carga", "detail": "Localiza el interruptor y distingue la medida en vacío de la medida con carga.", "image": "generador.webp", "alt": "Generador con carga. Localiza el interruptor y distingue la medida en vacío de la medida con carga.", "width": 900, "height": 434},
  {"id": "curva", "title": "Curva del generador", "detail": "El eje horizontal representa la corriente y el vertical, la tensión en bornes.", "image": "curva.webp", "alt": "Curva del generador. El eje horizontal representa la corriente y el vertical, la tensión en bornes.", "width": 900, "height": 572},
  {"id": "onda", "title": "Onda del osciloscopio", "detail": "Sigue una cresta y localiza la siguiente para reconocer un período.", "image": "onda.webp", "alt": "Onda del osciloscopio. Sigue una cresta y localiza la siguiente para reconocer un período.", "width": 900, "height": 450},
  {"id": "tres-volt", "title": "Ensayo con tres voltímetros", "detail": "Identifica las medidas parciales y la medida que abarca todo el circuito.", "image": "tres-volt.webp", "alt": "Ensayo con tres voltímetros. Identifica las medidas parciales y la medida que abarca todo el circuito.", "width": 900, "height": 372},
  {"id": "bobina", "title": "Modelo de la bobina", "detail": "El cobre está representado en serie con el paralelo de pérdidas e inductancia.", "image": "bobina.webp", "alt": "Modelo de la bobina. El cobre está representado en serie con el paralelo de pérdidas e inductancia.", "width": 900, "height": 446},
  { id: 'mesa', title: 'Reóstato y pinzas', detail: 'El reóstato es la caja con rejilla y mando negro. Las pinzas son los aparatos rojos con mordaza.', image: 'banco.webp', alt: 'Reóstato con rejilla a la derecha y tres pinzas amperimétricas rojas sobre la mesa.', width: 1000, height: 450 },
  { id: 'panel', title: 'Panel de alimentación', detail: 'A la izquierda están el mando y el visor. A la derecha se ven los bloques rotulados de 230 V y 400 V.', image: 'panel.webp', alt: 'Panel de laboratorio con mando circular, visor VOLT, bornes y bloques de 230 y 400 voltios.', width: 1100, height: 224 },
  { id: 'guion-reostato', title: 'Bornes del reóstato en la hoja', detail: 'Los extremos fijos son a y b. El borne c está unido al cursor. El dibujo avisa del riesgo de alimentar un tramo ajustado casi a cero.', image: 'reostato-hoja.webp', alt: 'Dibujo del reóstato con los bornes a, b y c en dos posiciones extremas del cursor.', width: 620, height: 670 },
  { id: 'ensayo', title: 'Esquema del primer ensayo', detail: 'El círculo V une los dos nodos de medida. El círculo A indica la corriente de la rama del reóstato Rₓ.', image: 'ensayo-esquema.webp', alt: 'Esquema de práctica con fuente continua, voltímetro, amperímetro y resistencia R sub x.', width: 800, height: 404 },
];

export const sources = [
  ['Tektronix · Referencia de tierra y seguridad de las sondas', 'https://www.tek.com/en/documents/technical-brief/floating-oscilloscope-measurements-and-operator-protection'],
  ['OpenStax · Tensión en bornes de un generador', 'https://openstax.org/books/college-physics/pages/21-2-electromotive-force-terminal-voltage'],
  ['OpenStax · Serie y paralelo', 'https://openstax.org/books/university-physics-volume-2/pages/10-2-resistors-in-series-and-parallel'],
  ['OpenStax · Instrumentos de medida', 'https://openstax.org/books/university-physics-volume-2/pages/10-4-electrical-measuring-instruments'],
  ['Fluke · Medir resistencia', 'https://www.fluke.com/en-us/learn/blog/digital-multimeters/how-to-measure-resistance'],
  ['INSST · Riesgo eléctrico', 'https://www.insst.es/materias/riesgos/seguridad-en-el-trabajo/riesgo-electrico'],
];
