window.rutaIA = [
  {
    "id": "python",
    "title": "Python para analizar fallos",
    "source": "Python · Estructuras de datos",
    "question": "¿Qué información necesita un asistente de QA?",
    "concept": "Convierte cada fallo en un diccionario con identificador, descripción, componente y resultado esperado. Una lista conserva el orden de ejecución. Un conjunto permite detectar identificadores repetidos. Antes de entrenar, separa los datos de entrada de la etiqueta que quieres predecir.",
    "example": "Usa tres informes ficticios. T1 y T3 dicen «La compra se congela» y T2 dice «El filtro no se aplica». Los tres tienen identificadores distintos, aunque dos podrían corresponder al mismo incidente.",
    "task": "Crea la lista en Python. Cuenta los textos distintos con un conjunto y explica por qué conservarías los tres registros.",
    "answer": "Hay tres informes y dos descripciones distintas. Guarda las repeticiones para medir frecuencia y asigna un identificador de incidente común tras revisar la causa.",
    "flow": [
      "Informes",
      "Diccionarios",
      "Incidentes"
    ],
    "url": "https://docs.python.org/es/3/tutorial/datastructures.html"
  },
  {
    "id": "vectores",
    "title": "Vectores y similitud",
    "source": "Mathematics for Machine Learning · Cap. 3",
    "question": "¿Cómo comparas dos descripciones con números?",
    "concept": "Un vector ordena características numéricas. La similitud coseno divide el producto escalar entre el producto de las longitudes. Compara direcciones y permite reconocer proporciones similares incluso cuando un informe es más largo.",
    "example": "Cuenta las apariciones de «pago» y «error», en ese orden. A tiene (1, 1), B tiene (2, 2) y C tiene (1, 0). El coseno entre A y B es 1. Entre A y C es aproximadamente 0,71.",
    "task": "Calcula los dos productos escalares. Decide qué hacer con un informe que no contiene ninguna de las dos palabras.",
    "answer": "Los productos son 4 y 1. El vector (0, 0) tiene longitud cero, así que el coseno no está definido. Envía ese informe a revisión o amplía el vocabulario.",
    "flow": [
      "Texto",
      "Vector",
      "Similitud"
    ],
    "url": "https://mml-book.github.io/book/mml-book.pdf"
  },
  {
    "id": "particion",
    "title": "Datos de entrenamiento y prueba",
    "source": "scikit-learn · Common pitfalls",
    "question": "¿Tu modelo aprendió a clasificar o memorizó ejemplos?",
    "concept": "El entrenamiento ajusta parámetros, la validación guía las decisiones y la prueba final estima el resultado sobre casos reservados. Hay fuga de información si durante el desarrollo usas datos que no estarían disponibles al hacer una predicción real.",
    "example": "Dos ejecuciones del mismo defecto pueden compartir casi todo el mensaje. Una partición aleatoria por fila puede dejar una copia en entrenamiento y otra en prueba. También sería una fuga usar la solución escrita al cerrar el incidente.",
    "task": "Agrupa los informes por incidente y reserva los más recientes para la prueba. Identifica qué columnas existían cuando se abrió cada caso.",
    "answer": "Mantén juntas las copias y separa por fecha de aparición. Ajusta el vocabulario solo con entrenamiento. Excluye la resolución final y el nombre del equipo que terminó arreglando el fallo.",
    "flow": [
      "Agrupar",
      "Separar",
      "Evaluar"
    ],
    "url": "https://scikit-learn.org/stable/common_pitfalls.html"
  },
  {
    "id": "clasificador",
    "title": "Una primera clasificación con ML",
    "source": "scikit-learn · Feature extraction",
    "question": "¿Merece la pena entrenar un modelo?",
    "concept": "Empieza con una regla que puedas medir. Después representa cada informe con TF-IDF, que combina la frecuencia de un término en el documento con su rareza en la colección. Un clasificador lineal aprende a combinar esas señales para estimar una categoría.",
    "example": "Una regla marca como crítico cualquier texto que contenga «caída». Detecta una caída de servicio y también una caída de rendimiento menor. En cambio, puede omitir «ningún cliente logra pagar».",
    "task": "Propón cuatro informes que desafíen la regla. Compara sus resultados con una cadena de TfidfVectorizer y LogisticRegression entrenada con un histórico etiquetado.",
    "answer": "Evalúa ambas opciones con los mismos informes reservados. Revisa por separado los fallos críticos omitidos y las falsas alarmas. Cuatro ejemplos sirven para explorar errores, pero son insuficientes para decidir un despliegue.",
    "flow": [
      "Texto",
      "TF-IDF",
      "Clasificador"
    ],
    "url": "https://scikit-learn.org/stable/modules/feature_extraction.html"
  },
  {
    "id": "metricas",
    "title": "Precisión, cobertura y umbrales",
    "source": "Google ML · Classification metrics",
    "question": "¿Cuántos incidentes críticos se escapan?",
    "concept": "La precisión indica qué proporción de las alertas es correcta. La cobertura o recall indica qué proporción de los casos realmente críticos se detecta. Un umbral convierte la puntuación del modelo en una decisión. Al bajarlo, aumentan o se mantienen las alertas.",
    "example": "En una muestra de 20 informes hay 8 críticos. Con un umbral de 0,70 se detectan 6 y aparecen 2 falsas alarmas. Quedan 2 críticos sin detectar y 10 descartes correctos.",
    "task": "Calcula precisión, cobertura y exactitud. En el laboratorio de la página baja el umbral a 0,50. ¿Qué gana el equipo y cuánto trabajo adicional recibe?",
    "answer": "Al inicio la precisión es 6/8 y la cobertura también es 6/8. La exactitud es 16/20. Con el segundo umbral detectas un crítico más y recibes dos falsas alarmas adicionales.",
    "flow": [
      "Puntuación",
      "Umbral",
      "Alerta"
    ],
    "url": "https://developers.google.com/machine-learning/crash-course/classification/accuracy-precision-recall?hl=es"
  },
  {
    "id": "redes",
    "title": "Redes neuronales y aprendizaje",
    "source": "PyTorch · Build the Neural Network",
    "question": "¿Qué aprende una red al entrenarse?",
    "concept": "Una capa lineal combina las entradas con pesos y un sesgo. Una activación como ReLU conserva los valores positivos y convierte los negativos en cero. El entrenamiento calcula una pérdida y ajusta los parámetros mediante gradientes. La validación permite vigilar el sobreajuste.",
    "example": "Una neurona recibe dos señales, fallo de pago y bloqueo total. Usa pesos 2 y 3, con sesgo de menos 1. Para (1, 0) la salida después de ReLU es 1. Es una activación interna, no una probabilidad.",
    "task": "Calcula las salidas para (0, 0) y (1, 1). Dibuja la pérdida de entrenamiento bajando y la de validación subiendo. Decide qué versión conservar.",
    "answer": "Las activaciones son 0 y 4. La divergencia puede indicar sobreajuste. Compara el punto de menor pérdida de validación con el clasificador sencillo antes de elegir.",
    "flow": [
      "Entradas",
      "Capa y ReLU",
      "Salida"
    ],
    "url": "https://docs.pytorch.org/tutorials/beginner/basics/buildmodel_tutorial.html"
  },
  {
    "id": "atencion",
    "title": "Transformers y modelos de lenguaje",
    "source": "Vaswani et al. · Attention Is All You Need",
    "question": "¿Cómo cambia el significado de un mensaje según el contexto?",
    "concept": "Un modelo de lenguaje procesa unidades llamadas tokens. En un Transformer la atención relaciona representaciones de distintos tokens mediante consultas, claves y valores. Un modelo generativo autorregresivo calcula una distribución para el próximo token a partir del contexto disponible.",
    "example": "«La compra falla» y «La compra ya no falla» comparten palabras importantes. La negación cambia el estado del defecto. Un resumen fluido todavía puede invertir el significado o añadir una causa inexistente.",
    "task": "Escribe tres pares de informes en los que cambie una negación, una versión o un número. Define qué debe cambiar en el resumen y qué debe permanecer igual.",
    "answer": "Compara hechos concretos, como el estado y la versión afectada. Una explicación de causa requiere evidencia adicional. La atención por sí sola no demuestra por qué ocurrió el defecto.",
    "flow": [
      "Tokens",
      "Atención",
      "Predicción"
    ],
    "url": "https://arxiv.org/pdf/1706.03762"
  },
  {
    "id": "prompts",
    "title": "Instrucciones y salidas verificables",
    "source": "Schulhoff et al. · The Prompt Report",
    "question": "¿Cómo conviertes un informe ambiguo en datos útiles?",
    "concept": "Define la tarea, el contexto permitido, los campos de salida y qué hacer si falta información. Incluye un ejemplo breve. Valida la respuesta con reglas de formato y comprueba por separado que cada dato proceda del informe.",
    "example": "El texto «En Android el botón Pagar no hace nada» permite extraer plataforma y síntoma. No indica la versión, el navegador ni si hubo un cargo. Esos campos deben quedar sin confirmar.",
    "task": "Redacta una instrucción que devuelva plataforma, síntoma, versión y evidencia. Pruébala con un texto completo, otro incompleto y uno contradictorio.",
    "answer": "Usa un valor nulo para datos ausentes y pide una cita breve del texto. Rechaza versiones inventadas aunque la estructura sea válida. Escala las contradicciones a revisión.",
    "flow": [
      "Instrucción",
      "Respuesta",
      "Validación"
    ],
    "url": "https://arxiv.org/pdf/2406.06608"
  },
  {
    "id": "embeddings",
    "title": "Embeddings y búsqueda vectorial",
    "source": "Reimers y Gurevych · Sentence-BERT",
    "question": "¿Cómo encuentras duplicados escritos de otra forma?",
    "concept": "Un embedding representa un texto como un vector aprendido. Un índice vectorial permite buscar representaciones cercanas. La cercanía ayuda a proponer candidatos y requiere validación antes de declarar que dos errores tienen la misma causa.",
    "example": "«Se queda cargando al cobrar» puede parecerse a «El pago nunca termina». También puede aparecer «La pantalla tarda en mostrar el recibo», que describe otro momento del flujo.",
    "task": "Construye cinco pares de duplicados y cinco pares parecidos con causas diferentes. Compara búsqueda literal y vectorial usando los tres primeros resultados.",
    "answer": "Cuenta cuántas consultas recuperan su duplicado conocido entre las tres primeras. Conserva los falsos vecinos como ejemplos difíciles. Registra la versión del modelo que produjo el índice.",
    "flow": [
      "Informe",
      "Índice vectorial",
      "Candidatos"
    ],
    "url": "https://arxiv.org/pdf/1908.10084"
  },
  {
    "id": "rag",
    "title": "RAG con evidencia de requisitos",
    "source": "Lewis et al. · Retrieval-Augmented Generation",
    "question": "¿Qué requisito respalda una prueba sugerida?",
    "concept": "La generación aumentada por recuperación busca fragmentos pertinentes y los incorpora al contexto del modelo. Guarda identificador, versión y procedencia de cada fragmento. La recuperación y la fidelidad de la respuesta se pueden medir por separado.",
    "example": "El requisito R7 de la versión 2 limita el carrito a cinco unidades. La versión anterior permitía diez. Una respuesta que usa la versión anterior puede parecer razonable y generar pruebas equivocadas.",
    "task": "Diseña tres consultas sobre el límite actual, el anterior y una excepción que nadie documentó. Define el fragmento esperado para cada una.",
    "answer": "Filtra por versión antes de ordenar resultados. Verifica que la respuesta cite el fragmento correcto y que se abstenga cuando falta evidencia. Si falla, revisa primero qué recibió el modelo.",
    "flow": [
      "Consulta",
      "Requisitos",
      "Prueba citada"
    ],
    "url": "https://arxiv.org/pdf/2005.11401"
  },
  {
    "id": "automatizacion",
    "title": "De un requisito a Playwright",
    "source": "Playwright · Best practices",
    "question": "¿Cómo validarías una prueba generada por IA?",
    "concept": "Convierte la regla de negocio en una condición observable. Pide al modelo una propuesta y revisa datos iniciales, acciones y resultados. Usa localizadores por rol y nombre accesible, aserciones con reintento y casos independientes.",
    "example": "Para el límite de cinco unidades, prepara un carrito con cuatro. Añade una y comprueba el total. Intenta añadir otra y verifica que la cantidad siga en cinco y aparezca el aviso definido por el producto.",
    "task": "Escribe casos para cuatro, cinco y seis unidades. Sustituye una espera fija por una aserción sobre el texto visible. Ejecuta contra una versión de prueba que permita seis.",
    "answer": "El caso de seis debe fallar ante el defecto introducido. Si pasa, revisa si el resultado esperado se está calculando con la misma lógica que se pretende comprobar.",
    "flow": [
      "Regla",
      "Prueba",
      "Fallo detectable"
    ],
    "url": "https://playwright.dev/docs/best-practices"
  },
  {
    "id": "conducta",
    "title": "Pruebas de comportamiento del modelo",
    "source": "Ribeiro et al. · CheckList",
    "question": "¿Qué errores oculta una buena puntuación global?",
    "concept": "Una prueba mínima aísla una capacidad. Una prueba de invariancia modifica un detalle irrelevante y espera conservar la decisión. Una prueba direccional cambia una señal importante y define cómo debería variar la respuesta.",
    "example": "Compara «Nadie puede pagar» con «Nadie puede pagar.» y después con «Ya todos pueden pagar». La puntuación cambia la forma del texto. La tercera frase cambia el hecho que se comunica.",
    "task": "Crea una matriz con negación, errores tipográficos y cambio de plataforma. Incluye una expectativa clara por fila y varias reformulaciones.",
    "answer": "La puntuación final debería conservar la clasificación. Una negación relevante puede invertirla. Cambiar plataforma debe actualizar ese campo sin inventar cambios de gravedad.",
    "flow": [
      "Capacidad",
      "Variación",
      "Expectativa"
    ],
    "url": "https://aclanthology.org/2020.acl-main.442.pdf"
  },
  {
    "id": "agentes",
    "title": "Agentes y uso de herramientas",
    "source": "Yao et al. · ReAct",
    "question": "¿Cuándo necesita actuar el asistente?",
    "concept": "Un agente puede elegir una herramienta, observar el resultado y decidir el siguiente paso. Define las acciones disponibles, el límite de llamadas y la condición de salida. Una consulta sencilla suele poder resolverse con un flujo fijo.",
    "example": "El asistente recibe un incidente, busca su requisito y consulta el resultado de la última prueba relacionada. Si el requisito ya está identificado, puede omitir la búsqueda. Si no hay coincidencias, debe pedir contexto.",
    "task": "Dibuja las posibles transiciones con un límite de tres llamadas. Simula una búsqueda vacía y dos herramientas que devuelven versiones distintas.",
    "answer": "El agente debe terminar con evidencia suficiente, una solicitud de aclaración o una explicación de por qué se detuvo. Registrar acciones y resultados permite reproducir el fallo.",
    "flow": [
      "Objetivo",
      "Herramienta",
      "Observación"
    ],
    "url": "https://arxiv.org/pdf/2210.03629"
  },
  {
    "id": "mcp",
    "title": "MCP y contexto de pruebas",
    "source": "Model Context Protocol · Architecture",
    "question": "¿Cómo conectas el asistente con tu catálogo de QA?",
    "concept": "Model Context Protocol organiza la comunicación entre una aplicación anfitriona, sus clientes y servidores que ofrecen capacidades. Un recurso expone contenido, una herramienta ejecuta una operación y una plantilla de instrucciones propone una interacción reutilizable.",
    "example": "Un servidor de pruebas expone requisitos ficticios como recursos y una herramienta de solo lectura para consultar resultados por identificador. La aplicación muestra la procedencia junto al resumen.",
    "task": "Especifica entrada y salida de consultar_resultado. Incluye un caso exitoso, un identificador inexistente y una respuesta incompleta. Decide qué mostrar en cada caso.",
    "answer": "Devuelve el identificador, la versión, el estado y el enlace al registro. Distingue un caso inexistente de una prueba fallida. La falta de resultado nunca debe interpretarse como una prueba aprobada.",
    "flow": [
      "Anfitrión",
      "Cliente MCP",
      "Servidor QA"
    ],
    "url": "https://modelcontextprotocol.io/docs/learn/architecture"
  },
  {
    "id": "flujos",
    "title": "Orquestación y revisión humana",
    "source": "Anthropic · Building effective agents",
    "question": "¿Qué decisiones debe conservar el equipo?",
    "concept": "En un flujo predeterminado, el código fija la secuencia. En un agente, el modelo elige parte de esa secuencia. Elige el proceso más sencillo que resuelva la tarea y conserva una revisión explícita para decisiones con consecuencias importantes.",
    "example": "El asistente propone títulos de defectos y busca duplicados. Un analista revisa las coincidencias y aprueba o descarta la propuesta. Así queda documentado por qué se relacionaron dos incidentes.",
    "task": "Compara un flujo de dos pasos con un agente de hasta cuatro llamadas. Mide tareas resueltas, tiempo y correcciones humanas con las mismas entradas.",
    "answer": "Si el agente aporta pocas mejoras y aumenta el tiempo, conserva el flujo fijo. Si gana en informes ambiguos, envía solo esos casos por la ruta más flexible.",
    "flow": [
      "Propuesta",
      "Revisión",
      "Decisión"
    ],
    "url": "https://www.anthropic.com/research/building-effective-agents"
  },
  {
    "id": "evaluacion",
    "title": "Evaluación y regresión de IA",
    "source": "Google · The ML Test Score",
    "question": "¿Cómo decides si una versión nueva mejora la anterior?",
    "concept": "Prepara un conjunto versionado de casos representativos, difíciles y sin respuesta. Define una rúbrica con criterios observables. Combina comprobaciones automáticas con revisión humana y repite los casos variables para estimar su inestabilidad.",
    "example": "La versión A resuelve 86 de 100 informes. B resuelve 90, pero omite dos incidentes críticos que A detectaba. Una métrica agregada favorable puede ocultar una regresión importante.",
    "task": "Define un criterio de lanzamiento antes de comparar los resultados. Separa exactitud del formato, fidelidad de citas y detección de incidentes críticos.",
    "answer": "Si el criterio impide nuevas omisiones críticas, detén el cambio y añade esos dos casos a la batería de regresión. Mantén una muestra independiente para estimar rendimiento futuro.",
    "flow": [
      "Casos reservados",
      "Rúbrica",
      "Decisión"
    ],
    "url": "https://research.google.com/pubs/archive/aad9f93b86b7addfea4c419b9100c6cdd26cacea.pdf"
  },
  {
    "id": "mlops",
    "title": "MLOps y despliegue gradual",
    "source": "Google Cloud · MLOps",
    "question": "¿Cómo vuelves a una versión que funcionaba?",
    "concept": "Versiona el código, los datos, el modelo, las instrucciones y el índice. Una canalización repetible valida esos artefactos antes de desplegar. En modo sombra, la versión candidata procesa solicitudes sin cambiar las respuestas que reciben los usuarios.",
    "example": "Procesa el mismo lote de informes con ambas versiones. Después de validar resultados, dirige una fracción pequeña del tráfico al candidato. Mide latencia, coste por informe y correcciones humanas por categoría.",
    "task": "Diseña tres etapas con condiciones de avance y retroceso. Simula una subida del tiempo de respuesta tras cambiar el índice vectorial.",
    "answer": "Compara con la versión anterior bajo cargas parecidas. Si se supera el límite acordado, restaura el conjunto compatible de modelo, índice e instrucciones y verifica que se recupera el servicio.",
    "flow": [
      "Validar",
      "Desplegar",
      "Observar"
    ],
    "url": "https://docs.cloud.google.com/architecture/mlops-continuous-delivery-and-automation-pipelines-in-machine-learning"
  },
  {
    "id": "proyecto",
    "title": "Proyecto final y monitorización",
    "source": "Google · Machine Learning Technical Debt",
    "question": "¿Cómo demostrarías que el asistente sigue siendo útil?",
    "concept": "Una nueva versión de la aplicación cambia los mensajes de error y puede alterar la distribución de entradas. Vigila la calidad de los datos y del resultado. Un cambio en los datos merece investigación y por sí solo no demuestra que el modelo haya empeorado.",
    "example": "El módulo de pagos cambia sus mensajes a inglés. El asistente comienza a enviar más informes a revisión manual. Compara una muestra etiquetada de ambos idiomas y busca diferencias entre recuperación, clasificación y generación.",
    "task": "Entrega un diagrama, un conjunto ficticio de pruebas, métricas por idioma y una demostración de recuperación ante fallos. Incluye ejemplos de respuestas que el asistente debe rechazar por falta de evidencia.",
    "answer": "Demuestra que cada propuesta tiene una fuente, que los fallos críticos se revisan y que puedes restaurar la versión anterior. Asigna responsables para revisar cambios de datos y actualizar las pruebas.",
    "flow": [
      "Señal",
      "Diagnóstico",
      "Corrección"
    ],
    "url": "https://research.google.com/pubs/archive/43146.pdf"
  }
];
