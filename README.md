# Cuaderno

Guía web interactiva para estudiar Tecnología Eléctrica. El sitio está en `docs/` y GitHub Pages lo publica desde `main`. Funciona sin cuentas, dependencias ni servidor de aplicación.

## Añadir material

1. Añade los textos de las nuevas lecciones en [el contenido de Tecnología Eléctrica](docs/content/electrica.js). Cada lección tiene un identificador estable, un título, una introducción, pasos y referencias opcionales. `lab` puede apuntar a una simulación de `docs/experiments.js` o quedarse vacío.
2. Añade únicamente los archivos autorizados para publicación a [los recursos del sitio](docs/assets/). Una referencia puede tener `image` con nombre de archivo, texto alternativo y dimensiones, o `file` para un documento. Mantén fuera del repositorio los originales completos y materiales privados. Todo lo que se publique en Pages se puede descargar.
3. Para otra asignatura, crea un módulo junto al de Tecnología Eléctrica y regístralo en [el índice de asignaturas](docs/content/index.js). El selector de asignaturas aparece cuando hay dos o más.
4. Sube los cambios a GitHub. Izaro usa la misma dirección. Su progreso se guarda en el navegador de cada dispositivo.

## Vista local

```sh
python3 -m http.server 8000 --directory docs
```

Abre [localhost:8000](http://localhost:8000).

## Imágenes

Los cuatro recortes de laboratorio conservan zonas concretas de las fotografías de prácticas. Se exportaron sin metadatos y no incluyen las fotografías completas. La portada es una ilustración generada con ImageGen a partir de este encargo: fotografía editorial de un reóstato de rejilla marfil y un multímetro azul, con puntas desconectadas en un banco de laboratorio, luz lateral y fondo azul oscuro.
