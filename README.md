# Cuaderno

Guía web interactiva para estudiar Tecnología Eléctrica. El código de la web está en `docs/`. Vite y Tailwind CSS generan el sitio estático en `dist/`. GitHub Actions lo compila y publica en Pages tras cada push a `main`.

## Añadir material

1. Añade los textos de las nuevas lecciones en [el contenido de Tecnología Eléctrica](docs/content/electrica.js). Cada lección tiene un identificador estable, un título, una introducción, pasos y referencias opcionales. `lab` puede apuntar a una simulación de `docs/experiments.js` o quedarse vacío.
2. Añade únicamente los archivos autorizados para publicación a [los recursos del sitio](docs/public/assets/). Una referencia puede tener `image` con nombre de archivo, texto alternativo y dimensiones, o `file` para un documento. Mantén fuera del repositorio los originales completos y materiales privados. Todo lo que se publique en Pages se puede descargar.
3. Para otra asignatura, crea un módulo junto al de Tecnología Eléctrica y regístralo en [el índice de asignaturas](docs/content/index.js). La portada muestra todas las asignaturas registradas.
4. Sube los cambios a GitHub. El enlace de estudio permanece disponible. El progreso se guarda en el navegador de cada dispositivo.

## Vista local

```sh
npm ci
npm run dev
```

Abre la dirección que imprime Vite. Usa `npm run build` para compilar y `npm run preview` para revisar el resultado.

## Imágenes

Los recortes de laboratorio conservan zonas concretas de las fotografías de prácticas. Se exportaron sin metadatos y no incluyen las fotografías completas. La portada usa una [ilustración de mesa de estudio](docs/public/assets/mesa-de-estudio.webp) generada con ImageGen a partir de una fotografía editorial de un cuaderno cuadriculado sobre madera clara, un lápiz burdeos y luz natural de ventana.
