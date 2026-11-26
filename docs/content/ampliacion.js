export const ampliacion = [
  {
    practice: 1, id: 'fuente-regulable', title: 'Del mando de la fuente a la tabla', icon: 'slider', refs: ['fuente-cc', 'panel'],
    summary: 'Completa la columna del porcentaje y relaciona el ajuste con la tensión.',
    intro: 'En la hoja de introducción aparecen dos salidas regulables de alterna y una de continua. La tabla de continua tiene tres columnas que conviene leer por separado.',
    steps: [
      ['Identifica qué se registra', 'Una columna recoge la tensión medida en voltios. Otra recoge la posición del cursor del mando en una escala de 0 a 250. La tercera convierte esa posición a porcentaje.'],
      ['Convierte la posición sin cambiar la lectura', 'La fila de 20 V marca 130 en la escala. Divide 130 entre 250 y multiplica por 100. La posición es 52 %. Los 20 V siguen siendo el valor medido.'],
      ['Dibuja la relación', 'Coloca el porcentaje del mando en el eje horizontal y la tensión en el vertical. Marca los puntos de la tabla. Los saltos verticales te indican cuánto cambia la tensión para distintos avances del mando.'],
      ['Distingue prueba y extrapolación', 'En la tabla se registran 30 V al 80 %. Si una cuestión pide estimar el valor al 100 %, identifica si te pide una lectura del banco o prolongar tu recta. Prolongar la recta proporciona una estimación. Los límites de uso los indica el guion y los revisa el profesorado.'],
    ],
    exercise: ['La fila de 30 V indica una posición de 200 sobre 250. ¿Qué porcentaje corresponde?', 80, '%', '200 ÷ 250 × 100 = 80 %.'],
  },
  {
    practice: 1, id: 'montajes-medida', title: 'Detecta el voltímetro mal conectado', icon: 'meter', refs: ['montajes-medida', 'fuente-cc'],
    summary: 'Distingue los montajes a, b y c de la hoja de introducción.',
    intro: 'La hoja muestra tres esquemas con fuente, resistencia y dos instrumentos. Sigue el cableado de cada figura antes de mirar la tabla de respuestas.',
    steps: [
      ['Figura a. Sigue el lazo único', 'El voltímetro V está dentro del mismo lazo que el amperímetro y la resistencia. Su resistencia interna es muy alta. La intensidad cae casi a cero y casi toda la tensión de la fuente puede aparecer sobre el voltímetro.'],
      ['Figura b. Rodea los dos puntos de conexión', 'El voltímetro y el amperímetro comparten nodos. El amperímetro tiene una resistencia interna pequeña y deja casi al mismo potencial los bornes del voltímetro. La resistencia de la figura permanece en serie y limita la corriente.'],
      ['Figura c. Comprueba los dos recorridos', 'El amperímetro queda en serie con la carga y el voltímetro abarca la resistencia. Este es el montaje previsto para medir la corriente del circuito y la caída de tensión de la carga.'],
      ['Relaciona los resultados con el modelo ideal', 'Un circuito abierto tiene corriente nula. La tensión entre sus extremos depende del resto del circuito. En un cortocircuito ideal la tensión entre sus extremos es nula y la corriente depende del resto del circuito. Interpreta estas situaciones en el esquema.'],
    ],
    exercise: ['En la figura c se leen 27,45 V en una resistencia nominal de 100 Ω. ¿Qué intensidad esperas, redondeada a centésimas?', 0.27, 'A', '27,45 ÷ 100 = 0,2745 A, que se redondea a 0,27 A.'],
  },
  {
    practice: 2, id: 'extremos-divisores', title: 'Completa las filas de cero e infinito', icon: 'branches', refs: ['limites-divisor', 'corrientes'],
    summary: 'Resuelve las dos últimas filas de los divisores en papel.',
    intro: 'Las últimas filas de las tablas de comparación piden imaginar que la resistencia incógnita Rx vale 0 Ω o que la rama está abierta. El esquema cambia de una forma distinta en serie y en paralelo.',
    steps: [
      ['Serie con Rx = 0 Ω', 'Dibuja un cable en lugar de Rx. Su caída de tensión es cero. Toda la tensión U aparece en Rp, la resistencia equivalente es Rp y la corriente vale U ÷ Rp.'],
      ['Serie con Rx abierta', 'El lazo deja de conducir. Con I = 0, la caída en Rp es cero. La tensión de la fuente aparece entre los extremos de la abertura.'],
      ['Paralelo con Rx abierta', 'Por esa rama circulan 0 A. La corriente total coincide con Ip, y la resistencia equivalente coincide con Rp. Ambas ramas siguen compartiendo los mismos puntos del circuito.'],
      ['Paralelo con Rx = 0 Ω', 'El modelo ideal da resistencia equivalente cero. Con una fuente real, la corriente queda condicionada por las limitaciones de la fuente y el resto del circuito. La fila se resuelve teóricamente.'],
    ],
    exercise: ['En serie, con U = 14 V y Rx abierta, ¿cuántos voltios hay entre los extremos de Rx?', 14, 'V', 'Con I = 0, la caída en Rp es cero y Ux toma los 14 V de la fuente.'],
  },
  {
    practice: 2, id: 'potencia-generador', title: 'Encuentra el máximo de la curva del generador', icon: 'wave', refs: ['potencia-generador', 'tabla-generador'],
    summary: 'Completa la tabla 9 y lee las dos curvas entre vacío y cortocircuito.',
    intro: 'En la práctica piden dos gráficos con I en el eje horizontal. El primero lleva U en el eje vertical y baja. El segundo lleva P y pasa por un máximo.',
    lab: 'curva-potencia',
    steps: [
      ['Parte de la tensión en vacío E y de la resistencia interna Ri', 'El modelo usa U = E − Ri × I. Despeja I = (E − U) ÷ Ri para cada fila en la que la hoja fija U como fracción de E. Después calcula Rc = U ÷ I cuando I sea distinta de cero.'],
      ['Traza dos gráficos con los mismos valores de corriente', 'Para el primero sitúa cada par (I, U). Para el segundo calcula P = U × I para cada fila y sitúa (I, P). Comprueba que las unidades de los tres ejes son amperios, voltios y vatios. Por ejemplo, si E vale 12,50 V, la fila de 7/10 con 11,76 A da 8,75 × 11,76 = 102,90 W. La cifra manuscrita de esa fila requiere revisión.'],
      ['Lee el máximo en la tabla', 'La fila de 5/10 de la tensión en vacío anota 21,22 A y 132,63 W. En el modelo ideal el máximo se produce con Rc = Ri, U = E/2 e I igual a la mitad de la corriente teórica de cortocircuito.'],
      ['Explica por qué los dos extremos dan 0 W', 'En vacío I = 0. En el extremo teórico del cortocircuito U = 0. En ambos casos el producto U × I se hace cero. El simulador representa los puntos del modelo con E = 12,50 V e Icc = 42,48 A para poder explicar la forma de la gráfica.'],
    ],
  },
  {
    practice: 3, id: 'perdidas-bobina', title: 'Comprueba si cuadran las pérdidas de la bobina', icon: 'meter', refs: ['lecturas-bobina', 'bobina'],
    summary: 'Responde las preguntas sobre cobre y núcleo con la tabla real.',
    intro: 'La hoja recoge 3 V y 0,22 A en continua. En alterna figura 1,07 A y se anotan 8 W en la columna del vatímetro. Comprueba qué significan esas cifras antes de despejar el modelo.',
    steps: [
      ['Calcula la resistencia del cobre', 'Con las lecturas de continua, Rs = 3 ÷ 0,22 ≈ 13,64 Ω. La hoja usa 13,63 Ω. Esta es la resistencia serie que representa las pérdidas del devanado.'],
      ['Calcula la potencia del cobre en alterna', 'Con I = 1,07 A y Rs = 13,63 Ω, la pérdida I² × Rs es aproximadamente 15,60 W. La corriente de este cálculo es la eficaz de la misma fila.'],
      ['Comprueba el dato del vatímetro', 'En el modelo, la potencia activa total suma las pérdidas del cobre y del núcleo. Si la fila da 8 W como potencia total, 8 − 15,60 = −7,60 W. Ese resultado es incompatible con las pérdidas de un núcleo pasivo. Revisa la cifra, el rango, el factor de escala y la correspondencia de las lecturas.'],
      ['Identifica qué se puede entregar', 'Indica qué resistencia representa cada pérdida, muestra la sustitución numérica y señala la inconsistencia. Cuando la potencia total se confirme, resta las pérdidas del cobre para obtener la potencia del núcleo y úsala para calcular Rp.'],
    ],
    exercise: ['Usando 1,07 A y 13,63 Ω, ¿cuántos vatios se disipan en el cobre? Redondea a centésimas.', 15.60, 'W', '1,07² × 13,63 = 15,604987 W, aproximadamente 15,60 W.'],
  },
  {
    practice: 3, id: 'comparar-impedancias', title: 'Compara las tres impedancias con números', icon: 'wave', refs: ['comparar-bobina', 'lecturas-tres-pinzas', 'tres-volt', 'lecturas-bobina'],
    summary: 'Cierra la práctica de alterna con una comparación a 160 V y 50 Hz.',
    intro: 'La última pregunta pide cuantificar cuánto se parecen las impedancias obtenidas por los tres métodos. En los tres cálculos usa la tensión y la corriente de la propia bobina.',
    steps: [
      ['Tres amperímetros', 'En paralelo, la tensión común es 160 V si tomas 100 Ω × 1,6 A en el patrón. La columna de la bobina marca 0,88 A. El cociente da |Z| ≈ 181,82 Ω. Con 1,23 A totales, los datos dan un cos φ negativo para una carga que debería ser pasiva. Registra que esa fila requiere revisar las lecturas.'],
      ['Tres voltímetros', 'Con 120 V en el patrón y 100 Ω, I = 1,20 A. La bobina tiene 160 V, así que |Z| ≈ 133,33 Ω. Usa la tensión de la bobina, identificada en la figura.'],
      ['Medida directa en alterna', 'La tabla da 160 V y 1,07 A, por lo que |Z| ≈ 149,53 Ω. El cociente da un módulo de impedancia. El vatímetro corresponde a otra comprobación necesaria para estimar las pérdidas y el desfase.'],
      ['Escribe cuánto difieren', 'La mayor y la menor de estas tres estimaciones se separan unos 48,49 Ω. Entre tres voltímetros y la medida directa hay 16,20 Ω. Acompaña la comparación de los instrumentos y cifras usados, y explica la inconsistencia de la primera fila.'],
    ],
    exercise: ['Con 160 V y 1,07 A, ¿qué módulo de impedancia da la medida directa?', 149.53, 'Ω', '160 ÷ 1,07 ≈ 149,53 Ω.'],
  },
];

export const referenciasAmpliacion = [
  { id: 'fuente-cc', image: 'fuente-cc.webp', title: 'Tabla de continua regulable', detail: 'Compara las columnas de voltios, posición de 0 a 250 y porcentaje.' },
  { id: 'montajes-medida', image: 'montajes-medida.webp', title: 'Las figuras a, b y c', detail: 'Sigue los cables desde cada círculo V y A antes de mirar los valores.' },
  { id: 'limites-divisor', image: 'limites-divisor.webp', title: 'Filas límite del divisor de tensión', detail: 'Busca las dos filas donde Rx vale cero o infinito.' },
  { id: 'potencia-generador', image: 'potencia-generador.webp', title: 'La curva de potencia', detail: 'El producto U × I es cero en los extremos y alcanza un máximo entre ambos.' },
  { id: 'tabla-generador', image: 'tabla-generador.webp', title: 'Tabla 9 del generador', detail: 'Localiza la fila de media tensión y los dos extremos teóricos.' },
  { id: 'lecturas-bobina', image: 'lecturas-bobina.webp', title: 'Lecturas de la bobina en continua y alterna', detail: 'Compara las lecturas de continua para calcular Rs con las mediciones de 160 V y 50 Hz.' },
  { id: 'comparar-bobina', image: 'comparar-bobina.webp', title: 'Pregunta final sobre las tres impedancias', detail: 'La hoja pide cuantificar la diferencia a 160 V y 50 Hz.' },
  { id: 'lecturas-tres-pinzas', image: 'lecturas-tres-pinzas.webp', title: 'Lecturas de los tres amperímetros', detail: 'Distingue la corriente del patrón, la de la bobina y la total.' },
].map(ref => ({ ...ref, alt: ref.title }));
