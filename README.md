# Cuaderno

Guía web interactiva para estudiar Tecnología Eléctrica. El código de la web está en `docs/`. Vite y Tailwind CSS generan el sitio estático en `dist/`. GitHub Actions lo compila y publica en Pages tras cada push a `main`.

## Añadir material

1. Añade los textos de las nuevas lecciones en [el contenido de Tecnología Eléctrica](docs/content/electrica.js). Cada lección tiene un identificador estable, un título, una introducción, pasos y referencias opcionales. `lab` puede apuntar a una simulación de `docs/experiments.js` o quedarse vacío.
2. Añade únicamente los archivos autorizados para publicación a [los recursos del sitio](docs/public/assets/). Una referencia puede tener `image` con nombre de archivo, texto alternativo y dimensiones, o `file` para un documento. Mantén fuera del repositorio los originales completos y materiales privados. Todo lo que se publique en Pages se puede descargar.
3. Para otra asignatura, crea un módulo junto al de Tecnología Eléctrica y regístralo en [el índice de asignaturas](docs/content/index.js). La portada de Izaro muestra todas las asignaturas registradas.
4. Sube los cambios a GitHub. Izaro usa la misma dirección. Su progreso se guarda en el navegador de cada dispositivo.

## Vista local

```sh
npm ci
npm run dev
```

Abre la dirección que imprime Vite. Usa `npm run build` para compilar y `npm run preview` para revisar el resultado.

## Imágenes

Los recortes de laboratorio conservan zonas concretas de las fotografías de prácticas. Se exportaron sin metadatos y no incluyen las fotografías completas. La imagen de la asignatura es una ilustración generada con ImageGen a partir de este encargo: fotografía editorial de un reóstato de rejilla marfil y un multímetro azul, con puntas desconectadas en un banco de laboratorio, luz lateral y fondo azul oscuro.


La portada personal usa [una ilustración de osciloscopio](docs/public/assets/osciloscopio-portada.webp) generada con ImageGen. El encargo fue una fotografía editorial de un osciloscopio analógico con una onda sinusoidal en su pantalla, sobre un banco oscuro, con luz violeta lateral y espacio negativo a la izquierda.
