window.rutaDevOps = [
  {
    "id": "linux",
    "title": "Linux y registros del servicio",
    "source": "Ubuntu · The Linux command line",
    "question": "¿Dónde buscarías el motivo de un pedido fallido?",
    "concept": "DevOps reúne a quienes desarrollan y operan un servicio para mejorar su entrega. Empieza por observar cómo se ejecuta. Un proceso realiza el trabajo y puede escribir un registro con hora, identificador de solicitud, resultado y duración. En una terminal, pwd indica la ruta actual y ls muestra su contenido.",
    "example": "En una carpeta de práctica crea pedidos.log con tres líneas separadas. Escribe «10:01 A1 201», «10:02 A2 503» y «10:03 A3 201». Cada registro representa una respuesta de la API que recibe los pedidos.",
    "task": "Ejecuta pwd, ls y cat pedidos.log en una terminal Linux. Después prueba grep '503' pedidos.log. Explica qué dato añadirías para seguir la petición entre servicios.",
    "answer": "La segunda línea corresponde a A2. El estado 503 indica indisponibilidad del servicio. Propaga el identificador A2 entre componentes y registra la duración de cada paso para localizar la demora.",
    "flow": [
      "Proceso",
      "Registro",
      "Diagnóstico"
    ],
    "url": "https://ubuntu.com/os/docs/latest/tutorial/learn-the-command-line/the-linux-command-line-for-beginners/"
  },
  {
    "id": "red",
    "title": "DNS, puertos y HTTP",
    "source": "MDN · Cómo funciona la web",
    "question": "¿Qué diferencia hay entre no conectar y recibir un error?",
    "concept": "DNS permite resolver nombres. La conexión de transporte llega a un puerto y HTTPS protege el intercambio. HTTP define la solicitud y la respuesta. Si recibes un código HTTP, algún componente ya ha respondido, aunque podría tratarse de un intermediario.",
    "example": "En un entorno de práctica, la tienda llama a /pedidos. Un cliente informa que no encuentra el nombre. Otro obtiene 503 desde el balanceador y un tercero recibe 201 con el identificador del pedido.",
    "task": "Dibuja el recorrido desde el navegador hasta la API. Ubica cada resultado y escribe qué evidencia consultarías antes de cambiar la aplicación.",
    "answer": "Para el nombre revisa la configuración DNS. Para el 503, compara el registro del balanceador con el de la API. El 201 indica creación. Comprueba que la respuesta identifique el recurso creado.",
    "flow": [
      "Nombre",
      "Conexión",
      "Respuesta HTTP"
    ],
    "url": "https://developer.mozilla.org/es/docs/Learn_web_development/Getting_started/Web_standards/How_the_web_works"
  },
  {
    "id": "git",
    "title": "Git y revisión de cambios",
    "source": "Pro Git · Capítulos 2 y 3",
    "question": "¿Cómo relacionas una versión con el cambio que la originó?",
    "concept": "Un commit registra una instantánea del proyecto y su historia. Una rama facilita trabajar en una modificación aislada. Revisar una diferencia pequeña ayuda a entender su propósito, sus riesgos y cómo comprobar el resultado.",
    "example": "Una mejora añade el tiempo de procesamiento a cada registro de pedido. El equipo quiere revisar ese cambio de forma independiente de una actualización de dependencias.",
    "task": "En un repositorio de práctica crea una rama con git switch -c tiempos. Modifica un ejemplo de registro, examina git diff y prepara una descripción del cambio con su prueba.",
    "answer": "La revisión debería mostrar solo la nueva duración, su unidad y un ejemplo. Tras integrar, relaciona el identificador del commit con la versión desplegada y conserva la referencia anterior.",
    "flow": [
      "Rama",
      "Revisión",
      "Commit"
    ],
    "url": "https://git-scm.com/book/es/v2"
  },
  {
    "id": "integracion",
    "title": "Integración continua con GitHub Actions",
    "source": "GitHub Docs · GitHub Actions",
    "question": "¿Cómo detectas un cambio que rompe la API?",
    "concept": "Un flujo de integración continua ejecuta comprobaciones ante eventos del repositorio. Los trabajos se ejecutan en máquinas llamadas runners y contienen pasos. Una dependencia entre trabajos permite impedir que un fallo de pruebas produzca una versión candidata.",
    "example": "En cada solicitud de cambio se instala el proyecto y se ejecutan pruebas. Una comprueba que un pedido válido responde 201. Otra espera un rechazo cuando la cantidad es negativa.",
    "task": "Dibuja un flujo con pruebas y empaquetado. Indica el evento que lo inicia, qué trabajo depende del otro y dónde consultarías el paso fallido.",
    "answer": "Usa pull_request para revisar cambios. El trabajo de empaquetado puede declarar needs: pruebas. Si la prueba del pedido negativo falla, examina su salida y corrige el cambio antes de construir el artefacto.",
    "flow": [
      "Cambio",
      "Pruebas",
      "Artefacto"
    ],
    "url": "https://docs.github.com/es/actions/get-started/understand-github-actions"
  },
  {
    "id": "docker",
    "title": "Imágenes y contenedores Docker",
    "source": "Docker · Dockerfile overview",
    "question": "¿Cómo ejecutas el mismo paquete en dos entornos?",
    "concept": "Una imagen reúne archivos e instrucciones para iniciar una aplicación. Un contenedor es una instancia de esa imagen. El Dockerfile describe la construcción. Mantener la configuración del entorno separada permite promocionar la misma imagen entre pruebas y producción.",
    "example": "La tienda empaqueta la API como pedidos:1.4. El entorno de pruebas y el definitivo usan destinos de base de datos distintos. El identificador de contenido de la imagen permite verificar que ambos ejecutan el mismo paquete.",
    "task": "Ordena estas tareas para una API en Node.js. Copiar código, instalar dependencias, elegir imagen base, copiar manifiestos y definir el comando de inicio. Explica qué ocurre al cambiar una línea de código.",
    "answer": "Elige la base, copia los manifiestos, instala las dependencias, copia el código y define el inicio. Si los manifiestos no cambian, Docker puede reutilizar la capa de instalación durante otra construcción.",
    "flow": [
      "Dockerfile",
      "Imagen",
      "Contenedor"
    ],
    "url": "https://docs.docker.com/build/concepts/dockerfile/"
  },
  {
    "id": "compose",
    "title": "Entorno local con Docker Compose",
    "source": "Docker · Compose Quickstart",
    "question": "¿Cómo reproduces la tienda en otra máquina?",
    "concept": "Compose describe servicios, redes y volúmenes en un archivo. Un servicio puede localizar a otro por nombre en la red compartida. Un volumen conserva los datos más allá de la vida de un contenedor. Que un proceso esté iniciado no garantiza que ya acepte solicitudes.",
    "example": "La API y la base de datos se ejecutan en contenedores distintos. La API intenta conectar con localhost y falla porque busca la base dentro de su propio contenedor.",
    "task": "Dibuja dos servicios llamados api y datos. Marca el puerto que verá el navegador, el nombre que usará la API y dónde se conserva el historial de pedidos. Revisa el diseño con docker compose config si tienes un archivo de práctica.",
    "answer": "Publica el puerto de la API para el cliente local. Conecta la API a datos mediante el puerto interno de la base. Usa un volumen para persistencia y contempla una comprobación de disponibilidad al iniciar.",
    "flow": [
      "Cliente local",
      "API",
      "Datos"
    ],
    "url": "https://docs.docker.com/compose/gettingstarted/"
  },
  {
    "id": "cloud",
    "title": "AWS, Azure y Google Cloud",
    "source": "Google Cloud · Comparación de servicios",
    "question": "¿Qué parte de la infraestructura quieres administrar?",
    "concept": "Una máquina virtual ofrece control sobre el sistema operativo. Un servicio administrado de contenedores reduce tareas de operación. Las regiones agrupan ubicaciones geográficas y las zonas permiten distribuir recursos dentro de una región. Elige según disponibilidad, coste y capacidad del equipo.",
    "example": "La tienda puede ejecutarse en máquinas de Amazon EC2, Azure Virtual Machines o Compute Engine. Para los recibos se pueden comparar Amazon S3, Azure Blob Storage y Cloud Storage.",
    "task": "Diseña una tabla con cómputo, almacenamiento y base de datos para dos proveedores. Anota qué tareas quedan en manos del equipo y qué ocurre si una zona deja de funcionar.",
    "answer": "Compara servicios por capacidad y restricciones. Una segunda instancia protege la API ante ciertos fallos si está en otra zona. Verifica también la ruta del tráfico y la disponibilidad de los datos.",
    "flow": [
      "Necesidad",
      "Servicio",
      "Responsable"
    ],
    "url": "https://docs.cloud.google.com/docs/get-started/aws-azure-gcp-service-comparison?hl=es"
  },
  {
    "id": "terraform",
    "title": "Infraestructura como código con Terraform",
    "source": "HashiCorp · Terraform workflow",
    "question": "¿Cómo revisar una modificación antes de aplicarla?",
    "concept": "La configuración describe el estado deseado. Terraform mantiene un estado que asocia recursos declarados con objetos gestionados. Un plan compara la configuración con la información actual y propone operaciones. El equipo puede revisar las diferencias antes de autorizar cambios.",
    "example": "Se pide ampliar de dos a tres instancias. El plan también propone sustituir la base de datos debido a un cambio accidental en una propiedad. El alcance es mayor de lo previsto.",
    "task": "Sobre un plan ficticio con una creación y una sustitución, marca la operación esperada. Escribe cuándo repetirías el plan y qué evidencia conservarías. No necesitas una cuenta en la nube.",
    "answer": "Detén la promoción hasta entender la sustitución. Corrige la configuración, genera otro plan y comprueba que refleja solo el cambio deseado. Conserva el plan revisado y la versión de código relacionada.",
    "flow": [
      "Declarar",
      "Planificar",
      "Revisar"
    ],
    "url": "https://developer.hashicorp.com/terraform/cli/run"
  },
  {
    "id": "kubernetes",
    "title": "Kubernetes y estado deseado",
    "source": "Kubernetes · Deployments",
    "question": "¿Cómo mantiene Kubernetes el número de réplicas?",
    "concept": "Un Pod agrupa uno o más contenedores que comparten recursos. Un Deployment gestiona las versiones y las réplicas mediante ReplicaSets. Los controladores comparan continuamente el estado observado con el deseado. Un Service proporciona un destino estable para los clientes.",
    "example": "La API tiene tres réplicas. Un Pod desaparece y el controlador intenta reemplazarlo. Mientras tanto, dos réplicas deben atender la demanda. El reemplazo necesita recursos disponibles en el clúster.",
    "task": "Calcula la capacidad si cada réplica admite 80 pedidos por segundo y la demanda es de 180. ¿Cuántas réplicas necesitas para perder una sin superar ese límite?",
    "answer": "Con tres réplicas hay capacidad para 240. Tras perder una quedan 160. Cuatro permiten mantener tres activas en ese escenario, siempre que la base de datos y el resto del sistema también tengan margen.",
    "flow": [
      "Deployment",
      "ReplicaSet",
      "Pods"
    ],
    "url": "https://kubernetes.io/docs/concepts/workloads/controllers/deployment/"
  },
  {
    "id": "sondas",
    "title": "Sondas y disponibilidad",
    "source": "Kubernetes · Probes",
    "question": "¿Cuándo retirar tráfico y cuándo reiniciar?",
    "concept": "La sonda de arranque concede tiempo para inicializar. La de preparación indica si el contenedor puede recibir tráfico. La de vitalidad permite detectar un bloqueo que requiere reinicio. Configurar umbrales evita reaccionar de forma excesiva ante fallos breves.",
    "example": "La API tarda 45 segundos en cargar el catálogo. La base de datos puede sufrir interrupciones cortas. Reiniciar todas las réplicas cada vez que la base responde lentamente agravaría la incidencia.",
    "task": "Asigna una sonda al inicio lento, otra a una réplica temporalmente incapaz de servir y otra a un proceso bloqueado. Propón un margen de inicio superior a 45 segundos.",
    "answer": "Una sonda de arranque con periodo de 5 segundos y umbral de 12 fallos ofrece alrededor de 60 segundos. Usa preparación para retirar tráfico y vitalidad para bloqueos internos que un reinicio pueda resolver.",
    "flow": [
      "Arrancar",
      "Estar listo",
      "Responder"
    ],
    "url": "https://kubernetes.io/docs/concepts/workloads/pods/probes/"
  },
  {
    "id": "entrega",
    "title": "Entrega continua y reversión",
    "source": "DORA · Deployment automation",
    "question": "¿Qué hace repetible un despliegue?",
    "concept": "La entrega continua mantiene el software listo para publicarse. La promoción automatizada mueve una versión identificable entre entornos. Puede existir aprobación humana antes de producción. En despliegue continuo, los cambios que superan las comprobaciones se publican automáticamente.",
    "example": "La versión 1.5 añade una columna al registro de pedidos. Si la 1.4 sigue activa durante el cambio, ambas versiones deben poder trabajar con el esquema compartido.",
    "task": "Ordena la ampliación del esquema, el despliegue de la nueva aplicación y la retirada del formato anterior. Señala hasta qué paso sería sencillo volver a la versión 1.4.",
    "answer": "Primero añade una estructura compatible. Despliega y valida la nueva versión. Mantén el formato anterior durante la ventana de reversión. Retíralo cuando ya no haya consumidores y se haya comprobado la migración.",
    "flow": [
      "Preparar",
      "Promover",
      "Verificar"
    ],
    "url": "https://dora.dev/capabilities/deployment-automation/"
  },
  {
    "id": "canario",
    "title": "Despliegue canario",
    "source": "Google SRE · Canarying Releases",
    "question": "¿Cómo reduces el impacto de una versión defectuosa?",
    "concept": "Un despliegue canario dirige una fracción del tráfico a la versión candidata. Compara sus resultados con una referencia simultánea y observa suficiente tráfico antes de ampliar el cambio. Define de antemano qué diferencia justifica frenar o revertir.",
    "example": "En 100 000 solicitudes, el 10 % pasa por la candidata. La versión estable falla en el 0,05 % de sus solicitudes y la nueva en el 0,50 %. El promedio puede ocultar la diferencia entre grupos.",
    "task": "Calcula los errores de cada versión y su tasa combinada. Abre el laboratorio y mueve el tráfico al 25 %. Usa como criterio didáctico detener una candidata que supere el doble de la tasa estable.",
    "answer": "Con el 10 % hay 45 errores de la estable y 50 de la candidata. El total es 95, un 0,095 %. Aunque el conjunto alcance el 99,9 % de éxito, la candidata falla diez veces más y debe detenerse según el criterio.",
    "flow": [
      "Referencia",
      "Candidata",
      "Decisión"
    ],
    "url": "https://sre.google/workbook/canarying-releases/"
  },
  {
    "id": "prometheus",
    "title": "Métricas con Prometheus",
    "source": "Prometheus · Overview",
    "question": "¿Qué está midiendo realmente tu servicio?",
    "concept": "Prometheus recopila series temporales con etiquetas. Un contador acumula eventos y puede reiniciarse al arrancar el proceso. Un indicador instantáneo representa valores que suben y bajan. Un histograma agrupa observaciones como la duración de las solicitudes.",
    "example": "Usa un contador de pedidos por resultado y versión, un indicador del número de trabajos pendientes y un histograma de latencia. Evita una etiqueta por comprador porque generaría demasiadas series.",
    "task": "Calcula la tasa de solicitudes si el contador pasa de 1 000 a 1 600 en un minuto sin reinicios. Explica qué problema habría al comparar únicamente valores acumulados de dos versiones.",
    "answer": "El ritmo medio es de 10 solicitudes por segundo. Dos versiones pueden llevar tiempos diferentes en servicio. Compara tasas de la misma ventana y divide los errores de cada versión por su propio tráfico.",
    "flow": [
      "Eventos",
      "Series",
      "Tasas"
    ],
    "url": "https://prometheus.io/docs/introduction/overview/"
  },
  {
    "id": "grafana",
    "title": "Paneles y alertas con Grafana",
    "source": "Grafana · Grafana and Prometheus",
    "question": "¿Qué ve la persona que atiende una incidencia?",
    "concept": "Un panel necesita contexto para interpretar cada señal. Muestra tráfico, errores, latencia y saturación con las unidades y el intervalo visibles. Añade una marca temporal para los despliegues. Las alertas más útiles describen impacto y una acción concreta.",
    "example": "La latencia mediana sigue en 100 ms y el percentil 95 pasa de 350 ms a 2 segundos. La cola de trabajo aumenta justo después de publicar la versión 1.5.",
    "task": "Dibuja cuatro paneles y selecciona un filtro por versión. Escribe una alerta que ayude a localizar el problema sin atribuir la causa antes de investigarla.",
    "answer": "Compara latencia, errores y tráfico por versión y muestra la cola en la misma ventana. La alerta puede señalar lentitud sostenida en pedidos, enlazar al panel y sugerir revisar dependencias y cambios recientes.",
    "flow": [
      "Señales",
      "Panel",
      "Alerta"
    ],
    "url": "https://grafana.com/docs/grafana/latest/fundamentals/getting-started/first-dashboards/get-started-grafana-prometheus/"
  },
  {
    "id": "slo",
    "title": "SRE y presupuesto de error",
    "source": "Google SRE · Error Budget Policy",
    "question": "¿Cuántos errores admite el objetivo del servicio?",
    "concept": "Un indicador de nivel de servicio o SLI mide lo que experimentan los usuarios. Un objetivo o SLO fija un valor deseado y una ventana. El presupuesto de error es la parte de eventos que puede incumplir el objetivo. Define qué solicitudes entran en el cálculo.",
    "example": "La tienda exige que el 99,9 % de 100 000 solicitudes válidas tenga éxito. En la ventana medida fallaron 95. Este ejemplo usa solicitudes y no minutos de caída.",
    "task": "Calcula el presupuesto inicial, el consumido y el restante. Repite con un objetivo del 99,95 %. Utiliza el laboratorio para comprobar qué sucede con el mismo tráfico.",
    "answer": "El primer objetivo permite 100 fallos. Se consumió el 95 % y quedan 5. El segundo solo permite 50 y se excede en 45. Una ventana de prueba no sustituye la medición del periodo real acordado.",
    "flow": [
      "SLI",
      "SLO",
      "Presupuesto"
    ],
    "url": "https://sre.google/workbook/error-budget-policy/"
  },
  {
    "id": "incidente",
    "title": "Respuesta a incidentes",
    "source": "Google SRE · Incident Response",
    "question": "¿Cómo se coordina una recuperación?",
    "concept": "Separa coordinación, trabajo técnico y comunicación. Registra hechos con hora, hipótesis y resultados. Prioriza recuperar el servicio y comprobar que vuelve a funcionar desde la perspectiva del usuario. Después identifica mejoras concretas y responsables.",
    "example": "A las 10:00 comienza el despliegue. A las 10:04 suben los errores. A las 10:06 se detiene la promoción. A las 10:12 el tráfico vuelve a la estable y a las 10:15 se confirma la recuperación.",
    "task": "Redacta un aviso breve con impacto, acción y hora de la próxima actualización. Calcula cuánto pasó entre la detección y la confirmación de recuperación. Propón dos acciones de seguimiento.",
    "answer": "Transcurrieron 11 minutos. Comunica que algunos pedidos fallaron y que se volvió a la versión estable. Comprueba los pedidos pendientes y asigna una mejora a la detección automática de regresiones.",
    "flow": [
      "Detectar",
      "Mitigar",
      "Aprender"
    ],
    "url": "https://sre.google/workbook/incident-response/"
  },
  {
    "id": "finops",
    "title": "FinOps y coste por pedido",
    "source": "FinOps Foundation · Unit Economics",
    "question": "¿Está mejorando el coste de prestar el servicio?",
    "concept": "FinOps reúne a ingeniería, finanzas y negocio para relacionar gasto y valor. Divide costes comparables entre unidades de trabajo útiles. Documenta qué componentes incluye el cálculo y cómo distribuyes recursos compartidos.",
    "example": "En abril la plataforma cuesta 600 unidades monetarias y completa 30 000 pedidos. En mayo cuesta 750 y completa 50 000. El equipo estudia si el aumento del gasto requiere reducir capacidad.",
    "task": "Calcula el coste por pedido en ambos meses y su variación porcentual. Añade una métrica de fiabilidad que revisarías antes de reducir recursos.",
    "answer": "El coste unitario baja de 0,020 a 0,015, una mejora del 25 %. Revisa también los fallos y la latencia en horas punta. Un ahorro que deja pedidos sin procesar puede perjudicar al negocio.",
    "flow": [
      "Gasto",
      "Pedidos útiles",
      "Coste unitario"
    ],
    "url": "https://framework.finops.org/framework/capabilities/unit-economics/"
  },
  {
    "id": "operacion",
    "title": "Proyecto final de operación",
    "source": "AWS · Operational Excellence Pillar",
    "question": "¿Podría otra persona operar tu servicio mañana?",
    "concept": "Un procedimiento operativo debe indicar cómo publicar, comprobar y revertir una versión. Incluye enlaces a paneles, responsables y criterios explícitos. Practica con un escenario simulado antes de confiar en el procedimiento durante una incidencia.",
    "example": "Prepara una versión de la API de pedidos con pruebas, una imagen identificable, despliegue gradual y un objetivo de éxito. Simula que la candidata multiplica por diez los errores mientras la versión estable mantiene su tasa habitual.",
    "task": "Entrega el diagrama, un flujo de integración, un plan revisable, una política de despliegue y un panel. Pide a otra persona que ensaye la reversión leyendo únicamente tu procedimiento. Calcula el coste por pedido completado.",
    "answer": "La demostración termina cuando se puede identificar la versión activa, justificar la decisión con métricas, recuperar el servicio y verificar los pedidos afectados. Anota dónde faltó información y actualiza el procedimiento.",
    "flow": [
      "Publicar",
      "Operar",
      "Mejorar"
    ],
    "url": "https://docs.aws.amazon.com/pdfs/wellarchitected/latest/operational-excellence-pillar/wellarchitected-operational-excellence-pillar.pdf"
  }
];
