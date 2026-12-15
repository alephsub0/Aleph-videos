
<!-- Encabezado -->
[![Colaboradores][contributors-shield]][contributors-url]
[![Forks][forks-shield]][forks-url]
[![Estrellas][stars-shield]][stars-url]
[![Issues][issues-shield]][issues-url]

<!-- Título -->
<br />
<div align="center">

<h1 align="center">Aleph Videos</h1>

<p align="center">
    Colección de videos educativos y de divulgación matemática de Alephsub0.
    <br />
    <a href="https://github.com/alephsub0/Aleph-videos/issues">Reportar un problema</a>
    ·
    <a href="https://alephsub0.github.io/Aleph-videos/">Ver galería de videos</a>
</p>

</div>

<!-- Cuerpo -->
## Sobre el proyecto

Aleph Videos reúne videos educativos y de divulgación matemática producidos como parte del [Proyecto Alephsub0](https://www.alephsub0.org/about/).

Los videos se elaboran mediante Manimate y Manim Community, utilizando LaTeX/TikZ para las representaciones matemáticas y ElevenLabs para la narración en español latinoamericano.

El proceso comprende la planificación de escenas, la elaboración y revisión del guion, la generación de audio, la sincronización de animaciones y el renderizado final.

### Construido con

![Python Badge](https://img.shields.io/badge/Python-3776AB?logo=python&logoColor=fff&style=for-the-badge)
![Manim Badge](https://img.shields.io/badge/Manim-343434?style=for-the-badge)
![LaTeX Badge](https://img.shields.io/badge/LaTeX-008080?logo=latex&logoColor=fff&style=for-the-badge)
![ElevenLabs Badge](https://img.shields.io/badge/ElevenLabs-000000?style=for-the-badge)
![FFmpeg Badge](https://img.shields.io/badge/FFmpeg-007808?logo=ffmpeg&logoColor=fff&style=for-the-badge)

## Descripción

Este repositorio contiene exclusivamente los videos terminados y aprobados para su publicación.

La galería destaca el video cuando solo hay uno publicado. Al añadir más videos, la cuadrícula muestra tres tarjetas por fila en escritorio, dos en pantallas medianas y una en móviles. También se puede explorar la colección en una lista agrupada por temas.

Al mantener el puntero sobre una miniatura se reproduce un avance silencioso de cinco segundos. La galería omite el avance si el navegador indica una preferencia por el movimiento reducido o el ahorro de datos.

La miniatura y el botón «Ver video» abren el reproductor integrado. Desde allí se puede abrir el MP4 original en otra pestaña. El botón de la cabecera permite alternar entre el modo claro y el oscuro y guarda la preferencia en el navegador.

El código fuente, los guiones de producción, los recursos de trabajo y las configuraciones se mantienen en un repositorio privado independiente.

### Contenido del repositorio

- `videos/`: archivos MP4 de los videos publicados.
- `index.html`: galería web para explorar y reproducir los videos.
- `videos.json`: datos de cada video y filtros de la galería.
- `assets/`: logotipos e imágenes de vista previa.

Cada entrada de `videos.json` incluye `titulo`, `descripcion`, `archivo`, `fecha`, `poster`, `duracion_segundos`, `orientacion` (`horizontal` o `vertical`), `categorias` y `etiquetas`. La duración visible se calcula a partir de `duracion_segundos`.

Para que cada video aparezca una sola vez en la lista por temas, usa una categoría principal en `categorias`. La colección actual se organiza en Aprendizaje automático, Cálculo multivariable y Computación cuántica. En `etiquetas`, añade conceptos específicos o sinónimos que faciliten la búsqueda, como «dendrograma» y «clustering» para el video de agrupamiento jerárquico. El buscador también consulta el título y la descripción.

## Créditos

**Andrés Merino** (aemerinot@gmail.com)

- Docente-Investigador en la Pontificia Universidad Católica del Ecuador.
- Fundador del [Proyecto Alephsub0](https://www.alephsub0.org/about/).

[![LinkedIn][linkedin-shield]][linkedin-url-aemt]

<!-- MARKDOWN LINKS & IMAGES -->
[contributors-shield]: https://img.shields.io/github/contributors/alephsub0/Aleph-videos.svg?style=for-the-badge
[contributors-url]: https://github.com/alephsub0/Aleph-videos/graphs/contributors

[forks-shield]: https://img.shields.io/github/forks/alephsub0/Aleph-videos.svg?style=for-the-badge
[forks-url]: https://github.com/alephsub0/Aleph-videos/forks

[stars-shield]: https://img.shields.io/github/stars/alephsub0/Aleph-videos?style=for-the-badge
[stars-url]: https://github.com/alephsub0/Aleph-videos/stargazers

[issues-shield]: https://img.shields.io/github/issues/alephsub0/Aleph-videos.svg?style=for-the-badge
[issues-url]: https://github.com/alephsub0/Aleph-videos/issues
[linkedin-shield]: https://img.shields.io/badge/linkedin-%230077B5.svg?style=for-the-badge&logo=linkedin&logoColor=white
[linkedin-url-aemt]: https://www.linkedin.com/in/andrés-merino-010a9b12b/
