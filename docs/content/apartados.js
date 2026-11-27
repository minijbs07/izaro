// Additional instructions tied to the report fields. Existing lesson URLs stay stable.
export const apartados = {
  mesa: {
    steps: [
      ['Ubica las fuentes de la mesa y las móviles', 'El guion distingue las salidas integradas de las fuentes móviles. Identifica qué equipo corresponde al ensayo antes de usarlo. Revisa también dónde se guardan los instrumentos y las cargas. El vatímetro mide potencia activa. Una pinza de corriente sola mide amperios.'],
    ],
  },
  redes: {
    steps: [
      ['Rellena las dos tablas completas', 'Para cada red, separa tres lecturas fase–neutro y tres fase–fase. Si la red equilibrada está rotulada por su tensión entre fases, los pares nominales esperados son aproximadamente 230 y 133 V, o 400 y 231 V. Escribe las medidas del banco y compara el cociente de sus medias con √3.'],
    ],
    quiz: [
      ['En una red de 400 V entre fases, ¿qué valor nominal esperas entre fase y neutro?', ['400 V', '230 V aproximadamente', '133 V aproximadamente'], 1, '400/√3 ≈ 231 V.'],
    ],
  },
  'fuente-regulable': {
    steps: [
      ['Completa también las dos tablas de alterna', 'El apartado 3 separa las redes regulables de 0–250 V CA y 0–24 V CA. En cada tabla anota las tensiones eficaces medidas para 20 %, 40 %, 60 %, 80 % y 100 %. Escribe qué gama se usó y compara las dos curvas. No sustituyas una lectura por una fracción del rótulo máximo.'],
    ],
    quiz: [
      ['¿Qué anotas en la fila del 40 % de la red de 0–24 V CA?', ['La lectura en voltios eficaces de esa red', 'El 40 % de 250 V', 'El valor del cursor de continua'], 0, 'Las dos tablas de alterna usan la misma escala de posición y registran tensiones de salidas distintas.'],
    ],
  },
  reostato: {
    steps: [
      ['Completa las tres filas del óhmetro', 'Escribe RAB, RAC y RCB. Deja el cursor quieto entre las dos lecturas variables. RAC + RCB debería quedar cerca de RAB, con diferencias por contactos y resolución. Dibuja el extremo fijo elegido y el borne del cursor para el ajuste de 60 Ω.'],
    ],
  },
  'ensayo-pinza': {
    steps: [
      ['Lleva la secuencia del informe a las cuatro casillas', 'Primero se calibra el reóstato según el guion a unos 300 Ω. Luego registra la tensión DC del ensayo autorizado y la intensidad con cada instrumento. El voltímetro se dibuja en paralelo con la carga. El amperímetro se intercala en la rama. La pinza abraza solo un cable de esa rama y se pone a cero según su modelo.'],
    ],
    quiz: [
      ['¿Qué puede ocurrir si el amperímetro se pone directamente entre + y − de la fuente?', ['Puede provocar un cortocircuito', 'Mide la tensión con más precisión', 'Actúa como una carga de 300 Ω'], 0, 'La entrada de corriente tiene resistencia baja. El amperímetro va en serie en el camino que quieres medir.'],
    ],
  },
  ohm: {
    steps: [
      ['Indica cómo dibujar el resultado', 'Usa las cuatro parejas de tensión e intensidad para dibujar I en función de U. Consulta el ejercicio de la figura 2 para leer la pendiente y responder a las dos preguntas sobre K.'],
    ],
  },
  'divisor-corriente': {
    steps: [
      ['Pasa de la tabla 3 a la 4', 'Con tensión fija, registra tres ajustes de Rx y sus tres intensidades. Calcula U = Rp × Ip, Rx = U/Ix, Req = Rp × Rx/(Rp + Rx) y el residuo I − (Ip + Ix). También puedes contrastar Req con U/I usando la intensidad total que mediste. No redondees las corrientes antes de calcular las resistencias.'],
      ['Responde a las tres cuestiones de la p. 5', 'Con dos ramas de resistencia positiva, cada corriente de rama tiene módulo menor que la total. Si aumentas solo R₂ a tensión fija, I₁ se mantiene e I₂ disminuye. Como la tensión de ambos brazos es igual, R₂/R₁ = I₁/I₂ y Req es menor que ambas resistencias.'],
    ],
    guideLab:'tabla-paralelo',
    quiz: [
      ['Si solo aumenta R₂ y mantenemos la tensión, ¿qué pasa con las corrientes?', ['Disminuyen las dos', 'I₁ se mantiene e I₂ disminuye', 'I₂ aumenta'], 1, 'Cada rama tiene la misma tensión de la fuente. Solo cambia U/R₂.'],
    ],
  },
  'divisor-tension': {
    steps: [
      ['Pasa de la tabla 5 a la 6', 'En cada uno de los tres ajustes registra Up, Ux y U. Escribe el residuo U − (Up + Ux). Calcula I = Up/Rp, Rx = Ux/I y Req = Rp + Rx. Para contrastar el resultado puedes usar U/I, que emplea la medida total y puede diferir por el redondeo.'],
      ['Responde a las tres cuestiones de la p. 7', 'En esta serie, |V₁| es menor que |EDC| si las dos resistencias son positivas. Si solo baja R₂ y EDC se mantiene, V₁ sube y V₂ baja. La relación es R₂/R₁ = V₂/V₁ y Req = R₁ + R₂ supera a las dos resistencias.'],
    ],
    guideLab:'tabla-serie',
    quiz: [
      ['Si solo baja R₂ a tensión total fija, ¿qué ocurre?', ['Sube V₁ y baja V₂', 'Suben ambas', 'Las dos tensiones son fijas'], 0, 'V₁ = EDC × R₁/(R₁ + R₂) y V₂ es la tensión restante.'],
    ],
  },
  generador: {
    steps: [
      ['Rellena las tablas 7 y 8', 'El informe indica un reóstato de carga de 10 Ω. De la fila con Q abierto obtén E. Para las tres filas con Q cerrado usa la misma E en Ri = (E − U)/I. Haz la media de esas tres Ri. Registra también Rc = U/I y P = U × I en cada fila con corriente.'],
      ['Pasa a la figura 6', 'Marca primero (0,E) y después los puntos medidos con carga. La pendiente aproximada de la recta es −Ri. Esa figura muestra la zona medida. Las figuras 7 y 8 extienden el modelo hasta cortocircuito teórico.'],
    ],
    guideLab:'tabla-generador',
  },
  'potencia-generador': {
    steps:[
      ['Resuelve las dos preguntas de la p. 11', 'En α, vacío, R tiende a ∞. En β, máxima potencia, R = Ri. En γ, cortocircuito teórico, R = 0. En β, I = E/(2Ri) y P = E²/(4Ri). Para entregar el máximo numérico, lee además U, I, R y P en la fila o en el punto del gráfico que estás usando.'],
      ['Redacta la conclusión', 'Explica con una pareja (U,I) cómo cae la tensión al aumentar la corriente. Distingue los puntos medidos de la prolongación calculada y señala el máximo de la curva P(I) en vatios.'],
    ],
    quiz:[['En el máximo, ¿qué par de corriente y potencia da el modelo?', ['E/Ri y E²/Ri', 'E/(2Ri) y E²/(4Ri)', '0 y E²/(2Ri)'],1,'La carga vale Ri, de modo que I = E/(2Ri) y P = I² × Ri.']],
  },
  'tres-amperimetros': {
    refs: ['p3-fasores-i'],
    steps:[
      ['Completa cada fila de la tabla 2', 'En Rp anota fdp = 1, Q = 0, ángulo 0°, P = S = U × IR e impedancia Rp. En la carga usa |Z| = U/IZ, S = U × IZ, P = S cos φ y Q positivo si es inductiva. En TOTAL usa |Zeq| = U/IT, ST = U × IT, PT = PR + PZ, QT = QZ y fdpT = PT/ST.'],
      ['Dibuja el argumento de la corriente total', 'Con U como referencia de 0°, IR está en el eje real e IZ se atrasa φ: IZ = IZ cos φ − j IZ sen φ. Suma la parte real de IR y la de IZ, conserva la parte imaginaria y usa atan2(imaginaria, real) para el ángulo de IT. El argumento negativo de IT y el desfase de impedancia positivo describen la misma carga desde referencias distintas.'],
    ],
    guideLab:'tres-i',
  },
  'tres-voltimetros': {
    refs: ['p3-fasores-u'],
    steps:[
      ['Completa cada fila de la tabla 4', 'La corriente I es igual en las tres filas. En Rp, S = P = UR × I, Q = 0, ángulo 0° y fdp = 1. En la carga, S = UZ × I y |Z| = UZ/I. En TOTAL, S = UT × I, P = PR + PZ, Q = QZ, |Zeq| = UT/I y fdp = P/S.'],
      ['Dibuja el argumento de la tensión total', 'Toma la corriente I como referencia. UR está sobre el eje real. Para la carga inductiva UZ está a +φ, así que Utotal = (UR + UZ cos φ) + j UZ sen φ. Calcula el ángulo total con atan2 y comprueba que el módulo de la suma es UT.'],
    ],
    guideLab:'tres-u',
  },
  bobina: {
    steps:[
      ['Une las figuras 3, 4a y 4b con las tablas', 'La figura 4a y la tabla 5 dan Rs con la medida en continua del guion, indicada a 3 V. La figura 4b y la tabla 6 añaden U, I y el vatímetro a 160 V y 50 Hz en el banco docente. En la figura 3 dibuja los valores de Rs, Rp y XL cuando los datos sean coherentes.'],
      ['Completa todas las columnas de la tabla 7', 'Con U e I eficaces calcula S y fdp = P/S. Calcula Q para carga inductiva y resta I²Rs de P. Vx = V − Rs·I es una resta fasorial. Con I como referencia, la componente real de V es P/I y la imaginaria Q/I. Por tanto |Vx| = √((P/I − Rs·I)² + (Q/I)²). Usa ese módulo en Rp y XL, y calcula L a partir de XL.'],
    ],
    guideLab:'modelo-bobina',
  },
};
