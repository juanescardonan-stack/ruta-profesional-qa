window.rutaCiberseguridad = [
  {
    "id": "activos",
    "title": "Qué necesita protección",
    "source": "NIST · CSF 2.0 en español",
    "question": "¿Qué se perdería si falla la tienda?",
    "concept": "La confidencialidad limita quién puede ver información. La integridad protege la exactitud de los datos. La disponibilidad permite usar un servicio cuando se necesita. Empieza por asociar cada activo a un proceso y a la persona que puede tomar decisiones sobre él.",
    "example": "En una tienda ficticia llamada Luma, una dirección de envío requiere confidencialidad. Un cambio incorrecto en el importe afecta la integridad. Un catálogo inaccesible afecta la disponibilidad.",
    "task": "Dibuja una tabla con catálogo, pedidos y direcciones. Añade responsable, consecuencia de un fallo y una medida de protección por fila.",
    "answer": "El equipo comercial puede gestionar el catálogo, operaciones los pedidos y atención al cliente las direcciones. Para cada activo documenta quién aprueba accesos y cómo comprobarías una recuperación.",
    "flow": [
      "Activo",
      "Consecuencia",
      "Protección"
    ],
    "url": "https://nvlpubs.nist.gov/nistpubs/CSWP/NIST.CSWP.29.spa.pdf"
  },
  {
    "id": "redes",
    "title": "Redes y límites de confianza",
    "source": "NIST · SP 800-41 Rev. 1",
    "question": "¿Qué componentes necesitan comunicarse?",
    "concept": "Una red puede dividirse en zonas con propósitos distintos. Un cortafuegos aplica reglas al tráfico entre ellas. Para justificar una comunicación identifica origen, destino, servicio, necesidad de negocio y responsable. Mantén una política explícita para los flujos sin justificación.",
    "example": "La tienda cuenta con una web pública, una aplicación interna y una base de datos. Los compradores consultan el catálogo mediante la aplicación. La base de datos contiene también información de facturación.",
    "task": "Traza el recorrido de una consulta desde el navegador hasta el catálogo. Señala dónde termina cada conexión y quién administra cada límite.",
    "answer": "El navegador se comunica con la web, la web con la aplicación y esta con la base de datos. El comprador no necesita una conexión directa a la base. Registra las excepciones con fecha de revisión.",
    "flow": [
      "Zona pública",
      "Aplicación",
      "Datos internos"
    ],
    "url": "https://nvlpubs.nist.gov/nistpubs/legacy/sp/nistspecialpublication800-41r1.pdf"
  },
  {
    "id": "cifrado",
    "title": "TLS y certificados digitales",
    "source": "OWASP · Transport Layer Security",
    "question": "¿Qué garantiza una conexión HTTPS?",
    "concept": "TLS protege la confidencialidad e integridad de los datos en tránsito. El navegador valida el certificado del servidor, su vigencia, la cadena de confianza y el nombre del sitio. Para mantener el servicio, asigna responsables a la emisión y renovación de certificados.",
    "example": "Luma utiliza un dominio para la tienda y otro para los recibos. El equipo renueva el certificado de la tienda y olvida el segundo. El catálogo funciona, pero los clientes reciben advertencias al abrir sus recibos.",
    "task": "Crea un inventario con nombre, servicio, vencimiento, responsable y evidencia de renovación. Define cómo confirmarías que el certificado actualizado se sirve a los usuarios.",
    "answer": "Incluye ambos dominios, una alerta anticipada y una comprobación tras renovar. Un navegador debe aceptar la conexión sin excepciones. HTTPS por sí solo no determina quién puede abrir cada recibo.",
    "flow": [
      "Identidad",
      "Canal protegido",
      "Renovación"
    ],
    "url": "https://cheatsheetseries.owasp.org/cheatsheets/Transport_Layer_Security_Cheat_Sheet.html"
  },
  {
    "id": "identidad",
    "title": "Identidad y permisos",
    "source": "NIST · SP 800-63B-4",
    "question": "¿Quién entra y qué puede hacer?",
    "concept": "Autenticar significa comprobar la identidad de quien solicita acceso. Autorizar significa decidir si puede realizar una acción concreta sobre un recurso. El principio de mínimo privilegio limita los permisos a los necesarios para cada función durante el tiempo requerido.",
    "example": "Una persona del equipo de devoluciones necesita conocer el estado de una compra y solicitar un reintegro. La aprobación de reintegros excepcionales corresponde a otra función.",
    "task": "Prepara una matriz con las acciones consultar, solicitar y aprobar. Asigna permisos al comprador, al equipo de devoluciones y a supervisión. Incluye una baja de personal.",
    "answer": "El comprador consulta sus propios pedidos. Devoluciones tramita solicitudes dentro de su ámbito. Supervisión aprueba las excepciones. Al terminar la relación laboral se retiran los accesos y se conserva la evidencia.",
    "flow": [
      "Identidad",
      "Permiso",
      "Revisión"
    ],
    "url": "https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-63B-4.pdf"
  },
  {
    "id": "mfa",
    "title": "Autenticación multifactor",
    "source": "CISA · Phishing-Resistant MFA",
    "question": "¿Cómo proteges el acceso cuando cambia un dispositivo?",
    "concept": "La autenticación multifactor combina factores de categorías diferentes, como posesión y conocimiento. Las opciones resistentes al phishing, como las llaves de seguridad compatibles con FIDO, vinculan la autenticación al servicio. La recuperación de acceso también requiere un proceso fiable.",
    "example": "Una supervisora cambia de teléfono. La empresa necesita restablecer el acceso a su cuenta sin compartir códigos personales ni mantener activo el dispositivo anterior.",
    "task": "Redacta una guía de incorporación y recuperación con un método alternativo previamente registrado, un canal oficial de asistencia y una notificación a la titular.",
    "answer": "Ofrece un segundo autenticador autorizado. Cuando se pierde un dispositivo, sigue la verificación de identidad del servicio, retira el factor anterior, registra el reemplazo y confirma el cambio con la titular.",
    "flow": [
      "Registro",
      "Acceso",
      "Recuperación"
    ],
    "url": "https://www.cisa.gov/sites/default/files/2023-01/fact-sheet-implementing-phishing-resistant-mfa-508c.pdf"
  },
  {
    "id": "riesgo",
    "title": "Decidir qué riesgo tratar",
    "source": "NIST · SP 800-30 Rev. 1",
    "question": "¿Dónde invertirías primero un presupuesto limitado?",
    "concept": "Un escenario de riesgo conecta un activo, un evento y sus consecuencias. Considera la probabilidad y el impacto con una escala definida. El riesgo inherente describe el escenario antes de los controles considerados. El residual describe lo que queda después.",
    "example": "Luma teme perder pedidos durante una interrupción. Una copia frecuente reduce la información que podría perderse. Un ensayo de restauración ayuda a estimar cuánto tardaría el equipo en recuperar la operación.",
    "task": "Abre el laboratorio de presupuesto. Compara dos combinaciones con el mismo coste. Identifica qué escenario sigue teniendo la mayor puntuación y quién debería aceptar el riesgo restante.",
    "answer": "Documenta por qué elegiste esos controles y qué supuesto cambiaría tu decisión. El índice del laboratorio sirve para comparar alternativas ficticias. Una evaluación real necesita datos, contexto y revisión del responsable.",
    "flow": [
      "Escenario",
      "Control",
      "Riesgo residual"
    ],
    "url": "https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-30r1.pdf"
  },
  {
    "id": "owasp",
    "title": "Cómo usar OWASP Top 10",
    "source": "OWASP · Top 10:2025",
    "question": "¿Cómo conviertes una categoría de riesgo en un requisito?",
    "concept": "OWASP Top 10 resume grandes categorías de riesgos de aplicaciones web. Úsalo para orientar conversaciones de diseño y definir controles concretos. Para cada requisito establece un responsable y la evidencia que permitirá comprobarlo en una revisión.",
    "example": "El equipo de soporte necesita mostrar recibos al titular de cada compra. El riesgo de control de acceso incorrecto se traduce en una regla de negocio sobre quién puede ver cada documento.",
    "task": "Escribe un requisito de acceso, uno de configuración y uno de registro para el servicio de recibos. Define cómo demostrarías el cumplimiento sin incluir información privada.",
    "answer": "La aplicación comprueba la relación entre titular y pedido. La configuración se revisa antes de publicar. El registro identifica la decisión y el momento sin guardar el contenido del recibo.",
    "flow": [
      "Categoría",
      "Requisito",
      "Evidencia"
    ],
    "url": "https://top10.owasp.org/2025/"
  },
  {
    "id": "amenazas",
    "title": "Modelado de amenazas",
    "source": "OWASP · Threat Modeling",
    "question": "¿Qué preguntas harías antes de lanzar una función?",
    "concept": "Un modelo de amenazas representa componentes, flujos, datos y límites de confianza. Pregunta qué se está construyendo, qué podría salir mal, qué medidas reducen el riesgo y cómo verificar que son suficientes. Actualiza el modelo al cambiar el diseño.",
    "example": "Luma incorpora una empresa de reparto. El proveedor necesita el destino y una referencia de entrega, pero el equipo debe decidir cuánto tiempo conservar esa información y cómo confirmar una entrega.",
    "task": "Dibuja el flujo de envío. Marca dónde cambia el responsable de los datos. Anota dos consecuencias posibles de compartir información incompleta o excesiva.",
    "answer": "Una dirección incompleta impide entregar. Compartir el historial de compras expone información innecesaria. Define los campos mínimos, la retención y el mecanismo para corregir datos erróneos.",
    "flow": [
      "Flujo",
      "Límite",
      "Medida"
    ],
    "url": "https://cheatsheetseries.owasp.org/cheatsheets/Threat_Modeling_Cheat_Sheet.html"
  },
  {
    "id": "api",
    "title": "Autorización en APIs",
    "source": "OWASP · API Security Top 10",
    "question": "¿Qué debe verificar la API antes de entregar un pedido?",
    "concept": "La autorización por objeto evalúa si la identidad autenticada puede realizar la operación solicitada sobre el registro concreto. El servidor aplica la política de forma consistente. Una interfaz que oculta botones solo modifica la experiencia visual.",
    "example": "Un comprador puede consultar sus pedidos. Un transportista puede actualizar entregas asignadas. Atención al cliente puede consultar las compras vinculadas a una solicitud de soporte aprobada.",
    "task": "Sobre papel, cruza tres roles con tres acciones. Señala qué condición adicional necesita cada permiso y qué ocurre si falta información para decidir.",
    "answer": "Para leer se requiere titularidad o una relación autorizada. Para actualizar una entrega se requiere asignación vigente. Si la aplicación no puede verificar la relación, deniega la operación y registra la decisión.",
    "flow": [
      "Sujeto",
      "Objeto y acción",
      "Decisión"
    ],
    "url": "https://api-security.owasp.org/editions/2023/en/0xa1-broken-object-level-authorization/"
  },
  {
    "id": "datos",
    "title": "Protección de bases de datos",
    "source": "OWASP · Database Security",
    "question": "¿Qué datos debería ver cada proceso?",
    "concept": "Una aplicación puede utilizar identidades diferentes para lectura, actualización y mantenimiento. Las vistas y permisos limitan los datos accesibles. Las copias de respaldo y exportaciones requieren una clasificación y protección acordes con su contenido.",
    "example": "El panel comercial necesita ingresos por día y categoría. El servicio de reparto necesita direcciones vigentes. Ambos consumen datos procedentes del sistema de pedidos.",
    "task": "Diseña una vista agregada para el panel y una vista operativa para reparto. Enumera los campos necesarios y quién aprueba una excepción temporal.",
    "answer": "El panel recibe fecha, categoría y total agregado. Reparto recibe referencia, destino y estado de sus entregas. Limita los accesos especiales por duración y revisa también las copias exportadas.",
    "flow": [
      "Finalidad",
      "Vista limitada",
      "Permisos"
    ],
    "url": "https://cheatsheetseries.owasp.org/cheatsheets/Database_Security_Cheat_Sheet.html"
  },
  {
    "id": "secretos",
    "title": "Ciclo de vida de los secretos",
    "source": "OWASP · Secrets Management",
    "question": "¿Cómo se mantiene una integración sin exponer credenciales?",
    "concept": "Un secreto de aplicación permite autenticarse ante otro servicio. Un gestor centralizado ayuda a restringir acceso, controlar versiones y registrar el uso. Define responsables para emisión, renovación y retirada. Mantén los valores fuera del código y de la documentación.",
    "example": "La aplicación de Luma necesita conectarse al proveedor de reparto. Desarrollo, pruebas y producción usan identidades separadas y cada entorno recibe únicamente su configuración.",
    "task": "Crea una ficha de inventario sin valores reales. Incluye finalidad, propietario, consumidor, ubicación de gestión, caducidad y evidencia de retirada.",
    "answer": "La ficha puede referenciar un alias del gestor y la fecha del último cambio. Comprueba la integración tras renovar y confirma la retirada de la versión antigua conforme al procedimiento aprobado.",
    "flow": [
      "Emitir",
      "Renovar",
      "Retirar"
    ],
    "url": "https://cheatsheetseries.owasp.org/cheatsheets/Secrets_Management_Cheat_Sheet.html"
  },
  {
    "id": "ssdf",
    "title": "Desarrollo seguro desde el diseño",
    "source": "NIST · SSDF 1.1",
    "question": "¿Qué evidencia debe acompañar una publicación?",
    "concept": "El marco SSDF organiza prácticas para preparar la organización, proteger el software, producir software seguro y responder a vulnerabilidades. Integra responsabilidades en la entrega habitual. Los criterios de aceptación deben ser observables y repetibles.",
    "example": "Luma modifica el módulo de devoluciones. El equipo necesita relacionar la regla de aprobación con una revisión de diseño, un cambio de código, pruebas y el artefacto publicado.",
    "task": "Define una lista de verificación para el cambio. Incluye responsable de aprobación, pruebas con datos sintéticos, versión liberada y mecanismo de respuesta posterior.",
    "answer": "Vincula el requisito con una revisión y sus resultados. Identifica el artefacto aprobado, documenta cómo revertirlo y asigna a alguien la revisión de avisos de seguridad posteriores.",
    "flow": [
      "Diseño",
      "Entrega",
      "Seguimiento"
    ],
    "url": "https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-218.pdf"
  },
  {
    "id": "confianza",
    "title": "Arquitectura Zero Trust",
    "source": "NIST · SP 800-207",
    "question": "¿Cuándo debe revisarse una decisión de acceso?",
    "concept": "Zero Trust centra la protección en los recursos. La ubicación de red por sí sola no confiere confianza. Una decisión puede considerar identidad, estado del dispositivo, recurso solicitado y señales de contexto. Un cambio relevante puede requerir una nueva evaluación.",
    "example": "Una analista consulta estadísticas agregadas desde un equipo gestionado. Después solicita una exportación con datos personales para una tarea excepcional.",
    "task": "Separa las dos operaciones. Define qué información requiere la política para autorizar cada una, quién aprueba la excepción y qué ocurre al vencer.",
    "answer": "Las estadísticas pueden estar disponibles para su rol habitual. La exportación requiere una finalidad justificada y una autorización temporal. Al vencer, la política vuelve a limitar el acceso.",
    "flow": [
      "Contexto",
      "Política",
      "Acceso limitado"
    ],
    "url": "https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-207.pdf"
  },
  {
    "id": "nube",
    "title": "Responsabilidad en la nube",
    "source": "AWS · Responsabilidad compartida",
    "question": "¿Quién protege cada parte de un servicio en la nube?",
    "concept": "El reparto de tareas entre proveedor y cliente depende del servicio contratado. Un servicio gestionado puede asumir el mantenimiento del sistema subyacente. El cliente sigue tomando decisiones sobre datos, identidades y configuración dentro del alcance contratado.",
    "example": "Luma compara una base de datos en una máquina virtual con un servicio de base de datos gestionado. El equipo necesita saber quién programa las actualizaciones y quién comprueba la recuperación.",
    "task": "Construye una tabla para infraestructura física, sistema operativo, permisos, retención y ensayos de recuperación. Marca los puntos que requieren consultar las condiciones del servicio.",
    "answer": "El proveedor gestiona las instalaciones físicas. En una máquina virtual el cliente administra normalmente el sistema invitado. En ambos casos el equipo debe verificar permisos y que la restauración satisface sus necesidades.",
    "flow": [
      "Servicio",
      "Responsable",
      "Verificación"
    ],
    "url": "https://aws.amazon.com/es/compliance/shared-responsibility-model/"
  },
  {
    "id": "contenedores",
    "title": "Contenedores y Kubernetes",
    "source": "Kubernetes · Application Security Checklist",
    "question": "¿Qué condiciones debe cumplir una carga antes de operar?",
    "concept": "Una carga de trabajo necesita una identidad con permisos limitados, una imagen identificable y recursos acotados. La configuración declarativa permite revisar esas decisiones en equipo. Las restricciones deben ser compatibles con la función del servicio.",
    "example": "Un proceso genera recibos y solo necesita leer los pedidos pendientes y guardar documentos. El servicio se publica en varias réplicas y debe consumir recursos de forma predecible.",
    "task": "Redacta criterios de aprobación para identidad, versión de imagen, permisos de ejecución y límites de recursos. Incluye el registro de cualquier excepción.",
    "answer": "Asigna una identidad propia, identifica el contenido aprobado de la imagen y evita privilegios innecesarios. Establece límites con mediciones representativas. Toda excepción debe indicar motivo y fecha de revisión.",
    "flow": [
      "Imagen",
      "Identidad",
      "Ejecución"
    ],
    "url": "https://kubernetes.io/docs/concepts/security/application-security-checklist/"
  },
  {
    "id": "registros",
    "title": "Registro y monitorización",
    "source": "OWASP · Logging Cheat Sheet",
    "question": "¿Cómo reconstruirías una decisión sin copiar datos privados?",
    "concept": "Un registro útil indica cuándo ocurrió el evento, qué componente lo produjo, qué acción se solicitó y cuál fue el resultado. Un identificador de correlación relaciona eventos. Restringe quién consulta los registros y define cuánto tiempo se conservan.",
    "example": "Una devolución excepcional requiere aprobación. El equipo necesita distinguir solicitud, decisión y ejecución. El recibo completo y las credenciales no son necesarios para correlacionar las tres etapas.",
    "task": "Escribe tres registros ficticios con hora, referencia de caso y resultado. Diseña una alerta para solicitudes que permanecen pendientes más allá del plazo acordado.",
    "answer": "Conserva una referencia común y una marca de tiempo coherente. La alerta debe indicar el proceso afectado, su duración y el responsable. Excluye valores secretos y contenido personal innecesario.",
    "flow": [
      "Evento",
      "Correlación",
      "Alerta"
    ],
    "url": "https://cheatsheetseries.owasp.org/cheatsheets/Logging_Cheat_Sheet.html"
  },
  {
    "id": "parches",
    "title": "Gestión de actualizaciones",
    "source": "NIST · SP 800-40 Rev. 4",
    "question": "¿Cómo priorizas un aviso del proveedor?",
    "concept": "Un programa de mantenimiento parte de un inventario fiable de activos y versiones. Evalúa la aplicabilidad del aviso, el impacto operativo y las medidas disponibles. Planifica una prueba de compatibilidad, una implementación gradual y una verificación posterior.",
    "example": "El proveedor publica una actualización para el componente que genera recibos. La tienda usa dos versiones y solo una aparece en el aviso. La integración con el sistema contable debe seguir funcionando.",
    "task": "Prepara un plan con alcance, entorno de prueba, ventana de actualización, responsable y condición para detener la publicación. Usa exclusivamente el inventario ficticio.",
    "answer": "Actualiza los activos aplicables tras comprobar compatibilidad. Registra la versión instalada y una prueba funcional. Si un equipo queda pendiente, documenta su responsable, plazo y tratamiento temporal.",
    "flow": [
      "Inventario",
      "Actualización",
      "Comprobación"
    ],
    "url": "https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-40r4.pdf"
  },
  {
    "id": "incidentes",
    "title": "Respuesta a incidentes",
    "source": "NIST · SP 800-61 Rev. 3",
    "question": "¿Qué decisiones tomas durante los primeros minutos?",
    "concept": "Prepara roles, canales y procedimientos antes del incidente. Durante la respuesta confirma el alcance, conserva la evidencia relevante, coordina la mitigación y comunica los hechos verificados. La recuperación incluye comprobar que el servicio vuelve a ser fiable.",
    "example": "El equipo recibe informes de pedidos duplicados a las 10:04. A las 10:09 confirma que afectan a una región. A las 10:15 detiene temporalmente el proceso automatizado de esa región.",
    "task": "Escribe una actualización a las 10:16. Incluye impacto confirmado, medida temporal, responsable y hora del próximo informe. Separa claramente las hipótesis.",
    "answer": "Se han confirmado duplicados en una región y se ha pausado allí el proceso automático. Operaciones reconcilia pedidos y comunicará avances a las 10:30. La causa continúa bajo investigación.",
    "flow": [
      "Confirmar",
      "Coordinar",
      "Recuperar"
    ],
    "url": "https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-61r3.pdf"
  },
  {
    "id": "gestion",
    "title": "ISO/IEC 27001 y el SGSI",
    "source": "BSI · Guía de implantación ISO/IEC 27001",
    "question": "¿Cómo se convierte una política en un sistema de gestión?",
    "concept": "Un sistema de gestión de seguridad de la información define alcance, responsabilidades, evaluación de riesgos, tratamiento, objetivos y mejora continua. ISO/IEC 27001 establece requisitos para ese sistema. La guía enlazada orienta la implantación y no sustituye el texto de la norma.",
    "example": "Luma quiere incluir el proceso de pedidos, desde la compra hasta la entrega. Parte de la operación depende de proveedores externos y de equipos internos con funciones distintas.",
    "task": "Redacta un alcance de tres líneas y un objetivo medible. Indica quién revisa el resultado, con qué frecuencia y qué evidencia conservarías.",
    "answer": "Incluye procesos, ubicaciones, interfaces y dependencias pertinentes. Un objetivo posible es revisar cada trimestre todos los permisos excepcionales. Conserva el registro de decisiones y da seguimiento a los pendientes.",
    "flow": [
      "Alcance",
      "Objetivo",
      "Mejora"
    ],
    "url": "https://groupsite.bsigroup.com/siteassets/pdf/en/insights-and-media/insights/brochures/27001_implementation_guide.pdf"
  },
  {
    "id": "perfiles",
    "title": "Perfiles del NIST CSF 2.0",
    "source": "NIST · SP 1301",
    "question": "¿Cómo comparas la situación actual con la deseada?",
    "concept": "Las funciones del CSF 2.0 son Gobernar, Identificar, Proteger, Detectar, Responder y Recuperar. Un perfil actual describe resultados logrados. El perfil objetivo refleja prioridades acordadas. Compara ambos para definir acciones con responsables.",
    "example": "Luma conserva respaldos a diario. El perfil objetivo exige además demostrar que una copia puede restaurarse dentro del tiempo acordado. Tener una copia reciente cubre solo una parte del resultado.",
    "task": "Elige tres funciones y documenta para cada una situación actual, objetivo, brecha, evidencia y próximo paso. Prioriza por impacto en la operación.",
    "answer": "Para Recuperar, programa un ejercicio con tiempo medido. Para Detectar, valida el aviso de copia fallida. Para Gobernar, identifica quién acepta desviaciones y revisa el plan.",
    "flow": [
      "Perfil actual",
      "Brecha",
      "Perfil objetivo"
    ],
    "url": "https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.1301.pdf"
  },
  {
    "id": "proveedores",
    "title": "Riesgo de terceros",
    "source": "NIST · SP 800-161 Rev. 1",
    "question": "¿Qué ocurre cuando un proveedor deja de prestar servicio?",
    "concept": "La gestión de la cadena de suministro abarca selección, operación y salida. Evalúa qué procesos dependen del proveedor, qué información recibe, cómo comunica incidentes y qué alternativas existen. Acordar una obligación también requiere definir una forma de verificarla.",
    "example": "Un único transportista gestiona todos los envíos de Luma. Una interrupción de su servicio impediría emitir etiquetas nuevas, aunque el catálogo y el pago continuaran funcionando.",
    "task": "Crea una ficha del proveedor con datos compartidos, tiempos acordados, canal de notificación, alternativa y plan de finalización. Propón una prueba del mecanismo de contingencia.",
    "answer": "Simula una jornada con el proveedor alternativo usando envíos ficticios. Comprueba los campos necesarios y cómo evitar duplicados. Al finalizar la relación, revisa accesos y tratamiento de los datos restantes.",
    "flow": [
      "Selección",
      "Seguimiento",
      "Salida"
    ],
    "url": "https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-161r1-upd1.pdf"
  },
  {
    "id": "continuidad",
    "title": "Continuidad, RTO y RPO",
    "source": "NIST · SP 800-34 Rev. 1",
    "question": "¿Cuánto tiempo y cuántos datos puedes perder?",
    "concept": "El análisis de impacto identifica procesos esenciales y dependencias. El objetivo de tiempo de recuperación o RTO limita cuánto debe tardar la restauración. El objetivo de punto de recuperación o RPO expresa la antigüedad máxima tolerada del estado de datos recuperable.",
    "example": "La tienda fija un RTO de 60 minutos y un RPO de 15. La interrupción ocurre a las 10:00. El último estado recuperable es de las 09:40 y el servicio se valida a las 10:50.",
    "task": "Evalúa los dos objetivos por separado. Usa el laboratorio de recuperación para probar qué sucede si el último estado válido corresponde a las 09:50.",
    "answer": "Se tarda 50 minutos, dentro del RTO. Al inicio se pierden potencialmente 20 minutos de cambios y se incumple el RPO. Con un estado válido de las 09:50 la brecha sería de 10 minutos.",
    "flow": [
      "Interrupción",
      "Restauración",
      "Validación"
    ],
    "url": "https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-34r1.pdf"
  },
  {
    "id": "recuperacion",
    "title": "Ensayo de recuperación",
    "source": "NIST · SP 800-184",
    "question": "¿Cuándo puedes declarar recuperado un servicio?",
    "concept": "Un ensayo comprueba personas, instrucciones, datos y dependencias. Define condiciones de éxito antes de comenzar. Después de restaurar, valida la consistencia de los pedidos y el funcionamiento de los procesos conectados. Documenta tiempos reales y decisiones pendientes.",
    "example": "La API responde a las 10:35, pero la conciliación de pagos tarda otros quince minutos. El equipo había definido la recuperación como la capacidad de procesar y conciliar pedidos correctamente.",
    "task": "Diseña tres comprobaciones de aceptación. Señala cuándo termina el cronómetro y cómo registrarías una discrepancia entre un pago y un pedido.",
    "answer": "Comprueba lectura de pedidos, creación de una compra ficticia y conciliación. La recuperación se confirma a las 10:50 si se cumplen todos los criterios. Asigna cada discrepancia a un responsable antes de cerrar el ejercicio.",
    "flow": [
      "Restaurar",
      "Conciliar",
      "Aceptar"
    ],
    "url": "https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-184.pdf"
  },
  {
    "id": "proyecto",
    "title": "Plan de seguridad de 90 días",
    "source": "NIST · SP 1300",
    "question": "¿Cómo justificarías el plan ante dirección?",
    "concept": "Resume los activos prioritarios, los escenarios que afectan al negocio y las medidas propuestas. Distingue las medidas ya verificadas de las que siguen en planificación. Para cada riesgo residual identifica quién puede decidir si se acepta o requiere más tratamiento.",
    "example": "Luma dispone de tres meses para mejorar el control de permisos y demostrar que puede recuperar los pedidos. El equipo también debe mantener la actividad diaria de la tienda.",
    "task": "Entrega una página con tres hitos, responsables, recursos, evidencias y fechas de revisión. Adjunta las decisiones de ambos laboratorios y explica las limitaciones de sus supuestos.",
    "answer": "El primer mes delimita el alcance y los permisos. El segundo aplica las mejoras acordadas. El tercero ensaya la restauración y revisa resultados con dirección. Cada hito debe indicar cómo se demostrará su cumplimiento.",
    "flow": [
      "Priorizar",
      "Ejecutar",
      "Demostrar"
    ],
    "url": "https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.1300.pdf"
  }
];
