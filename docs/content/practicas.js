// Each worked example states whether the readings are from a sheet or illustrative.
export const practicas = [
  {
    practice: 1, id: 'redes', title: 'Leer las redes de la mesa', icon: 'bench', refs: ['redes','panel'],
    summary: 'Compara las filas fase–neutro y fase–fase de tu primera hoja.',
    intro: 'En tu hoja aparecen dos tablas de redes trifásicas. Antes de mirar el número, lee qué dos letras encabezan la medida. Estudia esta parte en las fotos. Las medidas en el banco requieren supervisión docente.',
    steps: [
      ['Descifra una fila', 'L1, L2 y L3 son las tres fases. N es el neutro. La fila L1–N compara una fase con el neutro. L1–L2 compara dos fases distintas.'],
      ['Agrupa las seis lecturas', 'En cada tabla marca primero las tres combinaciones que incluyen N. Calcula su media. Haz lo mismo con las tres combinaciones entre fases. Conserva ambas medias en voltios.'],
      ['Comprueba la relación', 'En una red trifásica equilibrada, la tensión entre fases es aproximadamente √3 veces la tensión fase–neutro. Divide la medida mayor por la menor. El cociente carece de unidades.'],
      ['Interpreta el mando regulable', 'La posición del mando es un ajuste. La tensión se lee en voltios. En la hoja de continua aparece 10 V en la posición 70 de una escala de 250. Su posición relativa es 70 ÷ 250 × 100 = 28 %.'],
    ],
    exercise: ['En la hoja aparecen 242,7 V y 139,73 V. ¿Cuál es su cociente?',1.74,'','Divide 242,7 entre 139,73. El resultado está cerca de √3.'],
  },
  {
    practice: 1, id: 'ensayo-pinza',title:'Contrastar la pinza con el amperímetro',icon:'meter',refs:['hoja-pinza','mesa'],
    summary:'Práctica 1 · Explica por qué la tabla indica 0,10 A y 0,09 A.',
    intro:'La hoja propone ajustar 300 Ω y comparar dos medidas de la misma corriente. En tu tabla figuran 297 Ω y 31,35 V. Esos dos valores permiten anticipar el orden de magnitud.',
    steps:[
      ['Prepara el dibujo','Traza fuente, amperímetro y reóstato en un único lazo. Coloca el voltímetro entre los extremos del reóstato. Dibuja la mordaza alrededor de un solo cable de la rama.'],
      ['Distingue las dos configuraciones','Para ajustar el reóstato, la pieza está aislada y el multímetro está en Ω. Para el ensayo alimentado, el voltímetro está en V⎓ y el amperímetro en A⎓ con su entrada de corriente adecuada. Los cambios de cableado se hacen con la fuente desconectada.'],
      ['Predice la lectura','Con R = 297 Ω y U = 31,35 V la corriente prevista es U ÷ R ≈ 0,106 A. Esto equivale a unos 106 mA. Comprueba las unidades de la pantalla.'],
      ['Interpreta la diferencia','La hoja recoge 0,10 A y 0,09 A. La diferencia es 0,01 A. Revisa el cero de la pinza, que abrace solo un conductor y la resolución de los instrumentos antes de atribuir una causa.'],
    ],exercise:['La diferencia entre las dos lecturas es 0,01 A. ¿Cuántos miliamperios son?',10,'mA','0,01 A × 1000 = 10 mA.'],
  },
  {
    practice: 2, id: 'divisor-corriente',title:'Dos ramas y tres corrientes',icon:'branches',refs:['corrientes','mesa'],
    summary:'Práctica 2 · Obtén una resistencia desconocida por comparación.',
    intro:'El apartado 2 compara una resistencia patrón Rp con una resistencia desconocida Rx. Están en paralelo. El dibujo contiene una lectura antes de la bifurcación y una en cada rama.',
    steps:[
      ['Sigue los dos nodos', 'Traza con el dedo el conductor que llega a los dos extremos de entrada de Rp y Rx. Localiza después el retorno común. Las dos resistencias están sometidas a la misma tensión U.'],
      ['Pon nombre a las lecturas', 'I es la corriente antes de que el cable se divida. Ip pasa solo por el patrón. Ix pasa solo por la incógnita. Si usas pinzas, cada mordaza mide un conductor de la rama correspondiente.'],
      ['Comprueba la primera ley de Kirchhoff', 'Para cada fila suma Ip + Ix y compárala con I. Usa amperios en los tres valores. Una diferencia pequeña puede deberse al redondeo. Si es grande, revisa qué columna es la corriente total.'],
      ['Calcula la incógnita y la equivalente', 'Como U = Rp × Ip = Rx × Ix, resulta Rx = Rp × Ip ÷ Ix. Obtén U a partir de la rama conocida. Para el conjunto, Req = U ÷ I. Con dos resistencias positivas en paralelo, Req debe ser menor que cualquiera de ellas.'],
    ],exercise:['Ejemplo de estudio. Rp = 300 Ω, Ip = 0,02 A e Ix = 0,06 A. ¿Cuánto vale Rx?',100,'Ω','U = 300 × 0,02 = 6 V. Por tanto Rx = 6 ÷ 0,06 = 100 Ω.'],
  },
  {
    practice: 2, id: 'divisor-tension',title:'Dos resistencias y tres tensiones',icon:'meter',refs:['serie-real','ensayo'],
    summary:'Práctica 2 · Reconstruye el divisor de tensión de la tabla 5.',
    intro:'Ahora el patrón y la incógnita van uno detrás del otro. Por los dos pasa la misma corriente. Puedes encontrar Rx usando el patrón y las tensiones de la tabla.',
    steps:[
      ['Marca tres puntos en el papel','Dibuja A antes del patrón, B en la unión entre resistencias y C después de la incógnita. El recorrido es A → Rp → B → Rx → C.'],
      ['Asigna los voltímetros','La medida entre A y B da Up. Entre B y C da Ux. Entre A y C da U, la tensión del conjunto. Cada voltímetro abarca el elemento cuya tensión quieres conocer.'],
      ['Lee la primera fila','En la fotografía figuran Up = 13,05 V, Ux = 0,85 V y U = 13,94 V. La suma parcial es 13,90 V. Anota los 0,04 V de diferencia entre suma y lectura total.'],
      ['Recupera la corriente y Rx','Con el valor medido del patrón, I = Up ÷ Rp. Después Rx = Ux ÷ I y Req = Rp + Rx. Distingue el valor nominal de la placa del valor medido que empleas en tu cálculo.'],
    ],exercise:['Si tomas Rp = 326 Ω, Up = 13,05 V y Ux = 0,85 V, ¿cuánto vale Rx?',21.23,'Ω','Rx = 326 × 0,85 ÷ 13,05 = 21,23 Ω.'],
  },
  {
    practice: 2, id: 'generador',title:'El generador en vacío y con carga',icon:'branches',refs:['generador','curva'],
    summary:'Práctica 2 · Completa una fila del ensayo y lee su gráfica.',
    intro:'La fuente real se modela con una fuente ideal E y una resistencia interna Ri en serie. La hoja te pide observar cómo cambia la tensión U cuando el generador entrega corriente a una carga.',
    steps:[
      ['Encuentra la fila en vacío','Con el interruptor Q abierto, la rama de carga queda interrumpida. La corriente ideal es cero. La tensión en bornes aproxima E. En la hoja fotografiada se lee 8,75 V.'],
      ['Lee una fila con carga','La fila con U = 3,87 V e I = 1,94 A corresponde a una carga conectada. La diferencia E − U es la tensión que cae en la resistencia interna.'],
      ['Completa las columnas','Calcula por separado Ri = (E − U) ÷ I, Rc = U ÷ I y P de carga = U × I. Para esta fila, Rc ≈ 1,99 Ω y P ≈ 7,51 W. La fila en vacío no sirve para dividir por I.'],
      ['Traza las curvas','Coloca I en el eje horizontal y U en el vertical. U = E − Ri × I es una recta descendente. Para la potencia de carga representa U × I frente a I. En el modelo su máximo ocurre cuando Rc = Ri. El punto de cortocircuito se obtiene extrapolando sobre papel.'],
    ],exercise:['En esa fila, ¿cuánto vale la resistencia interna?',2.52,'Ω','(8,75 − 3,87) ÷ 1,94 = 2,52 Ω.'],
  },
  {
    practice: 3, id: 'osciloscopio',title:'Leer la onda del osciloscopio',icon:'wave',refs:['onda'],
    summary:'Práctica 3 · Convierte las divisiones de la pantalla en tiempo y tensión.',
    intro:'En la fotografía se repite una curva amarilla. Cada cuadrícula grande es una división. Las escalas horizontal y vertical indican cuánto vale cada división.',
    steps:[
      ['Escoge dos puntos equivalentes','Busca dos crestas consecutivas o dos cruces por cero en el mismo sentido. La distancia horizontal entre ellos es un período completo. Entre una cresta y el valle contiguo hay medio período.'],
      ['Pasa de divisiones a segundos','Multiplica las divisiones horizontales por la escala de tiempo por división. Si obtienes milisegundos, divide entre 1000 antes de calcular la frecuencia f = 1 ÷ T.'],
      ['Lee la altura de la onda','Cuenta las divisiones verticales entre máximo y mínimo y multiplícalas por V/div. Obtienes Vpp, tensión pico a pico. Para una senoide centrada en cero, Vp = Vpp ÷ 2 y Vef = Vp ÷ √2.'],
      ['Anota qué valor comparas','El multímetro en alterna suele indicar valor eficaz. En tu tabla escribe si cada lectura es pico, pico a pico o eficaz antes de compararlas.'],
    ],exercise:['Ejemplo de lectura. Entre dos crestas hay 4 divisiones y cada una vale 5 ms. ¿Qué frecuencia resulta?',50,'Hz','T = 4 × 5 ms = 20 ms = 0,020 s. Entonces f = 50 Hz.'],
  },
  {
    practice: 3, id: 'tres-amperimetros',title:'El método de los tres amperímetros',icon:'branches',refs:['tres-amp','mesa'],
    summary:'Práctica 3 · Interpreta las tres pinzas de la figura 1.',
    intro:'El patrón resistivo y la bobina comparten dos nodos. La hoja mide por separado la corriente del patrón, la de la bobina y la que llega al conjunto.',
    steps:[
      ['Dibuja dónde se divide el cable','Marca el punto de entrada y las dos ramas. Escribe IT antes de la bifurcación, IR en el patrón e IZ en la bobina. Busca esas tres posiciones en la foto del esquema.'],
      ['Recupera la tensión común','El patrón es resistivo, por lo que U = Rp × IR. Si usas el valor nominal de 100 Ω y la lectura de 1,6 A del patrón, U = 160 V. Sustituye el nominal por el valor medido cuando así lo pida la tabla.'],
      ['Calcula el desfase','Las corrientes de las ramas se suman como fasores. Usa cos φ = (IT² − IR² − IZ²) ÷ (2 × IR × IZ). IR está en fase con la tensión común. El ángulo entre las dos ramas es por tanto el de la bobina.'],
      ['Encuentra las potencias','Para la bobina, S = U × IZ, P = S × cos φ y Q = √(S² − P²) si es inductiva. Para el conjunto, añade la potencia U × IR del patrón a la potencia activa de la bobina.'],
    ],exercise:['Ejemplo de estudio. IR = 3 A, IZ = 4 A e IT = 5 A. ¿Cuánto vale cos φ?',0,'','5² − 3² − 4² = 0. Las dos corrientes del ejemplo están desfasadas 90°.'],
  },
  {
    practice: 3, id: 'tres-voltimetros',title:'El método de los tres voltímetros',icon:'meter',refs:['tres-volt','serie-real'],
    summary:'Práctica 3 · Obtén el factor de potencia de la carga monofásica.',
    intro:'Tu hoja coloca una resistencia patrón en serie con una carga inductiva. Las tres lecturas son tensiones eficaces. En alterna importa también el desfase entre ellas.',
    steps:[
      ['Nombra cada lectura','UR abarca el patrón resistivo, UZ la carga y UT todo el conjunto. Identifica esas parejas de nodos en el esquema antes de copiar las cifras. El montaje con tensión se realiza en el laboratorio bajo supervisión.'],
      ['Calcula la corriente común','I = UR ÷ Rp. Con Rp = 100 Ω y UR = 120 V circulan 1,2 A. El módulo de la impedancia de la carga es UZ ÷ I.'],
      ['Reconstruye el triángulo de tensiones','Usa cos φ = (UT² − UR² − UZ²) ÷ (2 × UR × UZ). Las tres tensiones deben proceder del mismo ensayo. Un valor fuera de −1 a 1 indica lecturas incompatibles.'],
      ['Completa las potencias de la carga','S = UZ × I en VA. P = S × cos φ en W. Para una carga inductiva, Q = √(S² − P²) en var. Si piden potencia activa total, añade a P la potencia del patrón, UR × I.'],
    ],exercise:['En la hoja aparecen UR = 120 V, UZ = 160 V y UT = 210 V. ¿Cuánto vale cos φ? Redondea a dos decimales.',0.11,'','(210² − 120² − 160²) ÷ (2 × 120 × 160) ≈ 0,107.'],
  },
  {
    practice: 3, id: 'bobina',title:'La bobina en continua y alterna',icon:'wave',refs:['bobina','tres-volt'],
    summary:'Práctica 3 · Separa cobre, pérdidas y reactancia en el modelo de la hoja.',
    intro:'Tu figura 3 representa una resistencia de cobre Rs en serie con dos ramas en paralelo, Rp y jXL. Cada ensayo permite identificar una parte distinta del modelo.',
    steps:[
      ['Empieza por el ensayo en continua','Con la corriente estabilizada, calcula Rs = Udc ÷ Idc. Es la resistencia del cobre. Guarda ese valor para el ensayo en alterna.'],
      ['Ordena las lecturas en alterna','Reúne la tensión eficaz U, la corriente eficaz I y la potencia activa P de la misma fila. Calcula S = U × I y Q = √(S² − P²) para la carga inductiva.'],
      ['Separa las pérdidas','La pérdida en el cobre es Pcobre = I² × Rs. La potencia activa de la rama paralela es Pp = P − Pcobre. La rama inductiva ideal absorbe la potencia reactiva Q.'],
      ['Obtén la tensión de la rama paralela','En el modelo sinusoidal, la potencia aparente de ese paralelo tiene módulo √(Pp² + Q²). Divide por la corriente total I para hallar su tensión eficaz Vx. Así tienes en cuenta el desfase al descontar la caída en el cobre.'],
      ['Completa el modelo','Para Pp y Q positivas, Rp = Vx² ÷ Pp y XL = Vx² ÷ Q. Si piden inductancia, L = XL ÷ (2πf), en henrios. Usa la frecuencia del ensayo, 50 Hz en la hoja.'],
    ],exercise:['Ejemplo de estudio. Si Rs = 4 Ω y la corriente eficaz es 0,5 A, ¿qué potencia se disipa en el cobre?',1,'W','Pcobre = 0,5² × 4 = 1 W.'],
  },
];
