# Ruta Profesional QA y Diseño de sistemas

Ruta profesional interactiva basada en el portafolio oficial de certificaciones ISTQB,
con rueda SVG navegable, checklist persistente y acceso directo a los syllabi oficiales.

[Diseño de sistemas](sistemas.html) propone 18 ejercicios sobre una plataforma de venta de entradas. Cada nivel activa una capa del mapa. El [cuaderno de trabajo](pdfs/sistemas.pdf) está en español y cada página enlaza una fuente en inglés.

## Sitio publicado

[Ruta Profesional QA](https://juanescardonan-stack.github.io/ruta-profesional-qa/) · [Diseño de sistemas](https://juanescardonan-stack.github.io/ruta-profesional-qa/sistemas.html)

## Cómo funciona

- Sitio estático: HTML, CSS y JavaScript sin dependencias, sin build y sin servidor.
- El catálogo completo de certificaciones vive en `js/certifications.js`.
- La portada usa Canvas 2D. `js/globe.js` proyecta el globo con contornos de Natural Earth de dominio público, preparados en `js/land.js` a partir de `world-atlas/land-110m`. Las conexiones son ilustrativas.
- `js/motion.js` controla las ondas, la pausa y las animaciones del checklist. Respeta la preferencia de movimiento reducido y suspende el dibujo cuando la portada sale de la vista.
- El progreso del checklist se guarda con `localStorage`, por navegador y dispositivo.
- Modo claro y oscuro con interruptor en el encabezado. La preferencia se guarda en `localStorage` (clave `ruta-profesional-qa-theme-v1`) y, si no hay elección, sigue la configuración del sistema.
- Los syllabi de QA se abren en `istqb.org`. El único PDF incluido es el cuaderno propio de Diseño de sistemas.
- `js/lecturas.js` contiene los ejercicios y fuentes. `js/sistemas.js` controla el recorrido y guarda las lecturas en `ruta-sistemas-v1`, por separado del checklist de QA. `js/circuito.js` dibuja la portada animada.

## Documentación

- `GUIA.md` — guía de uso, estructura y mantenimiento.
- `pdf-url-review/urls-pdfs.csv` — URL oficial, versión y fecha de revisión de cada certificación.

Fecha de verificación del portafolio: **29 de diciembre de 2026**.

## Aviso

Sitio personal e independiente. ISTQB® es una marca registrada de
International Software Testing Qualifications Board. Este proyecto no
representa una afiliación oficial.
