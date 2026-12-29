# Guía de uso de las rutas de aprendizaje

## 1. Abrir el sitio

1. Entra en la carpeta `Ruta Profesional QA`.
2. Abre `index.html` para explorar Tech Atlas. Selecciona un ícono y pulsa «Explorar la ruta» o entra desde la lista de Rutas. «Inicio» regresa al universo. Para acceder directamente a QA abre `qa.html`.
3. El sitio funciona directamente en Chrome o Edge. No necesita servidor, npm, instalación ni conexión para la interfaz.

La conexión a internet es necesaria para los syllabi de QA y las fuentes externas. El cuaderno propio de Diseño de sistemas se puede abrir desde la carpeta local.

Desde la barra superior puedes cambiar a `sistemas.html`. Elige un nivel en la figura, abre la guía de cada tema y marca su número al terminar el ejercicio. El botón Continuar busca la primera lectura pendiente. Reiniciar una ruta conserva el progreso de la otra.

En `ia.html` encontrarás la ruta general de inteligencia artificial y un laboratorio para ajustar una recta de regresión. El módulo opcional `ia-qa.html` tiene otro cuaderno y un simulador de alertas. Sus lecturas se guardan con las claves independientes `ruta-ia-v1` y `ruta-ia-qa-v1`. El progreso es local a cada navegador.

En `devops.html` puedes seguir 18 prácticas de DevOps, Cloud y SRE. El progreso se guarda en `ruta-devops-v1`. Desde el simulador cambia el porcentaje de tráfico, la tasa de error de la versión candidata y el objetivo de éxito. Restaurar el ejemplo conserva tus lecturas.

En `datos.html`, elige uno de los cuatro niveles y abre «Ver ejercicio» para consultar la muestra y la solución. Las prácticas 8 y 17 enlazan a los laboratorios. La práctica 24 incluye un CSV descargable. Las lecturas y las credenciales se guardan por separado en `ruta-datos-v1` y `ruta-datos-certificados-v1`.

En `ciberseguridad.html` hay cuatro niveles de seis lecturas. El simulador de presupuesto muestra cómo cambia una puntuación ficticia de riesgo al combinar controles. El ensayo de recuperación compara la antigüedad del respaldo y el tiempo de recuperación con objetivos independientes. Las lecturas se guardan en `ruta-ciberseguridad-v1` y las credenciales en `ruta-ciberseguridad-certificados-v1`. Reiniciar las lecturas conserva las credenciales.

En una pantalla pequeña, toca el nombre de la ruta en el encabezado para cambiar de sección.

## 2. Cómo funciona la ruta profesional QA

- Pasa el cursor por cada certificación de la rueda para resaltarla y ver su código, versión y estado.
- Haz clic en un segmento de la rueda para abrir su syllabus.
- Debajo de la rueda encontrarás el mismo contenido organizado por `Foundation`, `Core Advanced`, `Core Expert` y `Testing Specialist`.
- Al marcar una casilla, únicamente su segmento cambia a verde.
- Al desmarcarla, el segmento recupera su color original.
- No existe estado “en progreso”. Solo hay pendiente (color original) y completada (verde).
- El botón `Borrar progreso` desmarca todo después de pedir confirmación. No cambia el tema claro/oscuro.
- El interruptor `Modo oscuro` del encabezado alterna el tema. Tu elección se recuerda en este navegador; si nunca lo tocas, el sitio sigue la preferencia de tu sistema operativo.

El progreso se guarda con `localStorage` en el navegador y equipo donde abriste el archivo. Si abres el sitio en otro navegador, otro equipo, una ventana privada o desde una ruta distinta, ese contexto tendrá su propio progreso.

## 3. Estructura de la carpeta

```text
Ruta Profesional QA/
├── index.html
├── qa.html
├── sistemas.html
├── ia.html
├── ia-qa.html
├── devops.html
├── datos.html
├── ciberseguridad.html
├── GUIA.md
├── css/
│   ├── rutas.css
│   ├── ia.css
│   ├── devops.css
│   ├── datos.css
│   ├── ciberseguridad.css
│   ├── sistemas.css
│   └── styles.css
├── js/
│   ├── theme.js
│   ├── globe.js
│   ├── land.js
│   ├── motion.js
│   ├── circuito.js
│   ├── curso.js
│   ├── rutas.js
│   ├── datos.js
│   ├── pipeline.js
│   ├── credenciales.js
│   ├── lecturas-datos.js
│   ├── lecturas-ciberseguridad.js
│   ├── ciberseguridad.js
│   ├── escudo.js
│   ├── lecturas-devops.js
│   ├── despliegue.js
│   ├── infra.js
│   ├── lecturas-ia.js
│   ├── lecturas-qa-ia.js
│   ├── niveles-ia.js
│   ├── nudo.js
│   ├── regresion.js
│   ├── alertas.js
│   ├── lecturas.js
│   ├── sistemas.js
│   ├── certifications.js
│   └── app.js
├── assets/
│   └── README.md
├── pdf-url-review/
│   ├── README.md
│   └── urls-pdfs.csv
└── pdfs/
    ├── README.md
    ├── sistemas.pdf
    ├── ia.pdf
    ├── ia-qa.pdf
    ├── devops.pdf
    ├── datos.pdf
    ├── ciberseguridad.pdf
    ├── foundation/
    ├── core-advanced/
    ├── core-expert/
    └── testing-specialist/
```

La rueda está reconstruida como SVG generado por HTML/JavaScript. La imagen original no se usa como fondo plano.

## 4. Fuentes y vigencia

Toda la investigación se hizo únicamente con el sitio oficial `https://istqb.org/`.

Fecha de verificación: **29 de diciembre de 2026**.

Cambios importantes incorporados:

- CTAL-AT v2.0, CT-AI v2.0, CT-GenAI v1.1, CT-QDO v1.0 y CT-FT v1.0.
- CTAL-ATT aparece con una etiqueta de retiro: los exámenes en inglés se mantienen hasta el 6 de mayo de 2027 y los demás idiomas hasta el 6 de noviembre de 2027.
- El 10 de noviembre de 2026 ISTQB publicó CT-STA v1.0 (Security Test Analyst), CT-DAT v1.0 (Digital Accessibility Testing), CT-UT v2.0, CT-GaMe v2.0 y CTEL-TM v2.0.
- CTEL-TM v2.0 es una sola certificación Expert de Test Management. Reemplaza en la rueda a los tres módulos anteriores (CTEL-TM-OTM, CTEL-TM-SM y CTEL-TM-MTT), cuyos exámenes en inglés terminan el 10 de noviembre de 2027 y en otros idiomas el 10 de mayo de 2028.
- CT-SEC aparece en retiro, con esas mismas dos fechas. La reemplazan CT-STE y CT-STA.
- CT-MBT, CT-GT y CT-ATLaS se retiran el 1 de enero de 2027, sin certificación sucesora. El último día para presentar sus exámenes es el 31 de diciembre de 2026.
- Los dos hitos Expert de Improving the Test Process (CTEL-ITP-ATP y CTEL-ITP-ITPI) comparten un mismo syllabus.

Revisa `pdf-url-review/urls-pdfs.csv` para ver la URL, fecha, estado y decisión de redistribución de cada certificación.

## 5. Acceso a los PDFs

Cada segmento de la rueda y cada botón de la lista de QA abre directamente el syllabus oficial alojado en `istqb.org`.

En Diseño de sistemas, los enlaces de las guías apuntan a `pdfs/sistemas.pdf#page=N`. Si el visor ignora el número de página, busca el número de la lectura en el cuaderno. Al modificar `js/lecturas.js`, conserva los identificadores para mantener el progreso y actualiza el PDF en el mismo orden.

## 6. Criterio de licencias

Aunque algunos syllabi pueden autorizar su copia con atribución, este proyecto se configuró para no redistribuir ninguno. Esto reduce el tamaño del ZIP y garantiza que siempre se abra la versión hospedada por ISTQB.

`pdf-url-review/urls-pdfs.csv` conserva la URL oficial, versión, fecha de revisión y el criterio identificado para cada certificación. La clasificación es una lectura práctica y conservadora de los avisos de copyright, no asesoría legal.

## 7. Actualizar URLs o versiones

1. Entra en <https://istqb.org/certifications/> y abre la ficha oficial.
2. Confirma el código, versión y syllabus vigente.
3. Actualiza la fila correspondiente en `pdf-url-review/urls-pdfs.csv`.
4. Repite los cambios de `version`, `pdfUrl`, `pageUrl` y `pdfFileName` en `js/certifications.js`.
5. Confirma que el nuevo enlace siga siendo un PDF oficial de ISTQB.
6. Abre `qa.html` y prueba el segmento y el botón del PDF.

No copies una URL desde una web distinta: este proyecto usa ISTQB como única fuente oficial.

## 8. Agregar una certificación nueva

La rueda y el checklist se generan desde `js/certifications.js`:

1. Copia una ficha existente dentro del grupo correcto.
2. Cambia todos sus campos y usa un `id` único sin espacios.
3. Añade una fila equivalente a `pdf-url-review/urls-pdfs.csv`.
4. Define `localPdf: null` para que el sitio use siempre la URL oficial.
5. Recarga `qa.html` y comprueba que el segmento, la casilla y el enlace correspondan a la misma certificación.

El campo opcional `wheelWeight` da más ancho a un segmento de la rueda (por ejemplo, `2` ocupa el doble).

Si ISTQB cambia la cantidad de sectores, puede ser necesario ajustar los ángulos y radios en `js/app.js`.

## 9. Solución de problemas

- **La rueda aparece sin estilo:** confirma que `css/styles.css` siga en su carpeta y que no cambiaste su nombre.
- **No aparece el checklist:** confirma que `js/certifications.js` y `js/app.js` sigan en `js/`.
- **Un PDF oficial no abre:** revisa su fila en `pdf-url-review/urls-pdfs.csv`; ISTQB puede haber cambiado la URL.
- **Un PDF no abre:** revisa su fila en `pdf-url-review/urls-pdfs.csv`; ISTQB puede haber actualizado la URL o el archivo.
- **El progreso no se conserva:** usa GitHub Pages para compartir el progreso entre páginas, evita modo privado y abre siempre el mismo `index.html` con el mismo navegador.
- **Quieres mover la carpeta:** puedes hacerlo; después abre el nuevo `index.html`. El navegador puede tratar la nueva ruta como un sitio distinto y comenzar con progreso vacío.

## 10. Reconocimientos

La estructura, nombres de certificación, syllabi y paleta de la rueda se basan en materiales oficiales de ISTQB. ISTQB® es una marca registrada de International Software Testing Qualifications Board. Este sitio es un recurso personal e independiente y no representa una afiliación oficial.
