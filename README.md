# Tech Atlas

[El universo interactivo](index.html) conecta seis rutas. Los íconos de 8 bits muestran el progreso de cada una. La vista de lista abre su portada y Mi progreso permite volver a la primera actividad pendiente. El total incluye las certificaciones de QA y las lecturas principales. El módulo de IA aplicada a QA y las credenciales opcionales de Ciberseguridad e Ingeniería de Datos se registran por separado.

## [Ruta Profesional QA](qa.html)

Ruta profesional interactiva basada en el portafolio oficial de certificaciones ISTQB,
con rueda SVG navegable, checklist persistente y acceso directo a los syllabi oficiales.

[Diseño de sistemas](sistemas.html) propone 18 ejercicios sobre una plataforma de venta de entradas. Cada nivel activa una capa del mapa. El [cuaderno de trabajo](pdfs/sistemas.pdf) está en español y cada página enlaza una fuente en inglés.

[Inteligencia artificial](ia.html) incluye 18 lecturas generales y un laboratorio de regresión. [IA aplicada a QA](ia-qa.html) es un módulo opcional de 18 prácticas con su propio simulador y progreso. Se puede terminar la ruta de IA sin entrar en la especialización.

[DevOps, Cloud y SRE](devops.html) sigue la evolución de una API de pedidos. Incluye un [cuaderno de 18 prácticas](pdfs/devops.pdf) y un simulador de despliegue canario con presupuesto de error. El laboratorio usa datos ficticios y funciona sin una cuenta de nube.

[Ingeniería de Datos](datos.html) incluye un [cuaderno de 24 prácticas](pdfs/datos.pdf), dos laboratorios de reintentos y eventos tardíos, cuatro certificaciones opcionales y un [CSV para el proyecto](assets/pedidos.csv).

[Ciberseguridad](ciberseguridad.html) incluye un [cuaderno de 24 prácticas](pdfs/ciberseguridad.pdf), dos laboratorios con datos ficticios y un registro opcional de certificaciones. Cada uno de los cuatro niveles enciende un anillo del escudo.

## Sitio publicado

[Tech Atlas](https://juanescardonan-stack.github.io/ruta-profesional-qa/) · [Ruta Profesional QA](https://juanescardonan-stack.github.io/ruta-profesional-qa/qa.html) · [Diseño de sistemas](https://juanescardonan-stack.github.io/ruta-profesional-qa/sistemas.html) · [Inteligencia artificial](https://juanescardonan-stack.github.io/ruta-profesional-qa/ia.html) · [DevOps](https://juanescardonan-stack.github.io/ruta-profesional-qa/devops.html) · [Ciberseguridad](https://juanescardonan-stack.github.io/ruta-profesional-qa/ciberseguridad.html) · [Ingeniería de Datos](https://juanescardonan-stack.github.io/ruta-profesional-qa/datos.html)

## Cómo funciona

- Sitio estático: HTML, CSS y JavaScript sin dependencias, sin build y sin servidor.
- El catálogo completo de certificaciones vive en `js/certifications.js`.
- La portada usa Canvas 2D. `js/globe.js` proyecta el globo con contornos de Natural Earth de dominio público, preparados en `js/land.js` a partir de `world-atlas/land-110m`. Las conexiones son ilustrativas.
- `js/motion.js` controla las ondas, la pausa y las animaciones del checklist. Respeta la preferencia de movimiento reducido y suspende el dibujo cuando la portada sale de la vista.
- El progreso del checklist se guarda con `localStorage`, por navegador y dispositivo.
- Modo claro y oscuro con interruptor en el encabezado. La preferencia se guarda en `localStorage` (clave `ruta-profesional-qa-theme-v1`) y, si no hay elección, sigue la configuración del sistema.
- Los syllabi de QA se abren en `istqb.org`. Se incluyen seis cuadernos propios en `pdfs/`.
- `js/curso.js` controla el recorrido de las lecturas y separa el progreso por ruta. El orden de los ejercicios de cada catálogo `js/lecturas*.js` debe coincidir con las páginas de su cuaderno.

## Documentación

- `GUIA.md` — guía de uso, estructura y mantenimiento.
- `pdf-url-review/urls-pdfs.csv` — URL oficial, versión y fecha de revisión de cada certificación.

Fecha de verificación del portafolio: **29 de diciembre de 2026**.

## Aviso

Sitio personal e independiente. ISTQB® es una marca registrada de
International Software Testing Qualifications Board. Este proyecto no
representa una afiliación oficial.
