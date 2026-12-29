window.rutaIA = [
  {
    "id": "inteligencia",
    "title": "¿Qué es la inteligencia artificial?",
    "source": "Poole y Mackworth · Artificial Intelligence",
    "question": "¿Qué decisiones puede tomar una máquina?",
    "concept": "Un agente percibe su entorno y elige acciones para alcanzar un objetivo. Puede seguir reglas escritas, buscar una solución entre alternativas o aprender patrones de ejemplos. El primer paso consiste en definir la tarea, las entradas disponibles y cómo medir el resultado.",
    "example": "Un bibliotecario quiere ordenar devoluciones. Una regla asigna cada libro a su estante. Un buscador calcula un recorrido corto entre estantes. Un modelo aprendido estima qué títulos tendrán más demanda.",
    "task": "Elige una tarea cotidiana y describe dos soluciones, una basada en reglas y otra en ejemplos. Define un resultado observable para compararlas.",
    "answer": "Para clasificar mensajes puedes partir de palabras clave o entrenar con mensajes etiquetados. Mide aciertos sobre mensajes nuevos y el tiempo que ahorra cada opción.",
    "flow": [
      "Percepción",
      "Decisión",
      "Acción"
    ],
    "url": "https://artint.info/2e/html2e/ArtInt2e.Ch1.S1.html"
  },
  {
    "id": "python",
    "title": "Python y preparación de datos",
    "source": "Python · Estructuras de datos",
    "question": "¿Cómo conviertes observaciones en una colección útil?",
    "concept": "Una lista conserva una secuencia. Un diccionario asocia claves con valores. Un conjunto permite distinguir elementos únicos. Antes de calcular, documenta qué representa cada fila, las unidades y los valores que faltan.",
    "example": "Tres estaciones registran 18, 20 y un dato ausente. En Python puedes representarlos como [18, 20, None]. La expresión [x for x in datos if x is not None] conserva los valores observados, incluido un posible cero.",
    "task": "Guarda las temperaturas en datos. Calcula la media de los valores presentes con sum y len. Repite la operación cuando todos los valores sean None.",
    "answer": "La primera media es 19 grados. Si la lista filtrada queda vacía, informa que faltan observaciones. Reemplazar ausencias por cero alteraría la media.",
    "flow": [
      "Registros",
      "Limpieza",
      "Resumen"
    ],
    "url": "https://docs.python.org/es/3/tutorial/datastructures.html"
  },
  {
    "id": "vectores",
    "title": "Vectores, distancias y probabilidad",
    "source": "Mathematics for Machine Learning · Caps. 3 y 6",
    "question": "¿Cómo expresas parecido e incertidumbre?",
    "concept": "Un vector representa una observación con coordenadas numéricas. La distancia euclídea mide separación. La frecuencia relativa de un resultado en un conjunto de observaciones permite estimar su probabilidad bajo condiciones comparables.",
    "example": "Una estación mide 20 grados y 60 % de humedad. Otra mide 23 grados y 64 %. La distancia con esos valores es la raíz de 3 al cuadrado más 4 al cuadrado. Las escalas elegidas influyen en esa comparación.",
    "task": "Calcula la distancia. Si llovió en 6 de 20 días comparables, estima la frecuencia de lluvia. Explica qué cambiaría al expresar la humedad entre 0 y 1.",
    "answer": "La distancia es 5 y la frecuencia es 0,30. Con humedad entre 0 y 1 la distancia baja a casi 3 y la temperatura domina. Examina las escalas antes de elegir vecinos.",
    "flow": [
      "Variables",
      "Distancia",
      "Frecuencia"
    ],
    "url": "https://mml-book.github.io/book/mml-book.pdf"
  },
  {
    "id": "datos",
    "title": "Entrenamiento, validación y prueba",
    "source": "scikit-learn · Common pitfalls",
    "question": "¿Cómo sabes si el modelo generaliza?",
    "concept": "El entrenamiento ajusta parámetros. La validación sirve para comparar variantes. Reserva la prueba final para estimar el rendimiento sobre datos que no guiaron esas decisiones. Una fuga ocurre cuando usas información inaccesible en el momento real de predecir.",
    "example": "Para pronosticar la demanda de bicicletas de mañana puedes usar el historial y la previsión meteorológica disponible hoy. La temperatura real de mañana todavía se desconoce.",
    "task": "Divide un año de datos por fecha. Decide con qué meses ajustarías las transformaciones, elegirías el modelo y medirías el resultado final.",
    "answer": "Un ejemplo usa enero a septiembre para entrenar, octubre y noviembre para validar y diciembre para la prueba. Ajusta la normalización con entrenamiento. Un único diciembre puede representar mal otras estaciones.",
    "flow": [
      "Entrenar",
      "Comparar",
      "Medir"
    ],
    "url": "https://scikit-learn.org/stable/common_pitfalls.html"
  },
  {
    "id": "regresion",
    "title": "Regresión lineal y error",
    "source": "Google ML · Regresión lineal",
    "question": "¿Cómo predices una cantidad?",
    "concept": "Una recta estima un valor mediante una pendiente y un término independiente. El error absoluto mide la distancia entre predicción y observación. Su promedio, el MAE, conserva las unidades del resultado. Durante el ajuste buscamos parámetros que reduzcan una pérdida.",
    "example": "Una tienda vende 14, 17 y 23 cafés durante tres franjas consecutivas. El modelo predice 10 más 4 por el número de franja. Para las franjas 1, 2 y 3 predice 14, 18 y 22.",
    "task": "Calcula el MAE para pendientes 4 y 3 sin cambiar el término independiente. Después usa el laboratorio de la ruta para comparar las rectas.",
    "answer": "La pendiente 4 produce errores 0, 1 y 1. El MAE es 2/3. Con pendiente 3 las predicciones son 13, 16 y 19, y el MAE es 2. Comprueba después con otras franjas.",
    "flow": [
      "Franja",
      "Recta",
      "Ventas estimadas"
    ],
    "url": "https://developers.google.com/machine-learning/crash-course/linear-regression?hl=es"
  },
  {
    "id": "clasificacion",
    "title": "Clasificación y métricas",
    "source": "Google ML · Clasificación",
    "question": "¿Qué significa acertar en un problema con clases desiguales?",
    "concept": "Un clasificador asigna categorías. La exactitud cuenta aciertos entre todos los casos. La precisión mide qué proporción de las predicciones positivas fue correcta. La cobertura mide qué proporción de los positivos reales se detectó.",
    "example": "Entre 100 imágenes de fauna hay 10 zorros. El modelo señala 12 imágenes, 8 de ellas con zorro. Compara con una regla que responda siempre que no aparece ninguno.",
    "task": "Calcula verdaderos positivos, falsas alarmas, omisiones y descartes correctos. Elige una métrica si perder una aparición importa más que revisar fotos extra.",
    "answer": "Hay 8 aciertos positivos, 4 falsas alarmas, 2 omisiones y 86 descartes correctos. La precisión es 8/12 y la cobertura es 8/10. La regla trivial acierta el 90 % pero pierde todos los zorros.",
    "flow": [
      "Imagen",
      "Categoría",
      "Métricas"
    ],
    "url": "https://developers.google.com/machine-learning/crash-course/classification/accuracy-precision-recall?hl=es"
  },
  {
    "id": "grupos",
    "title": "Aprendizaje sin etiquetas",
    "source": "scikit-learn · Clustering",
    "question": "¿Cómo descubres grupos sin conocer sus nombres?",
    "concept": "K-means parte de centros iniciales, asigna cada punto al centro más cercano y recalcula los centros con la media de sus grupos. Repite el proceso hasta estabilizarse o alcanzar un límite. La escala y el número de grupos modifican el resultado.",
    "example": "Tienes cuatro canciones con duraciones de 2, 3, 8 y 9 minutos. Empieza con dos centros en 2 y 9. La distancia en una dimensión es la diferencia absoluta.",
    "task": "Asigna cada canción, actualiza los centros y repite. Explica si estos grupos bastan para identificar géneros musicales.",
    "answer": "Los nuevos centros son 2,5 y 8,5 y las asignaciones se mantienen. Has agrupado por duración. Para inferir género necesitas otras señales y contrastar el resultado con ejemplos conocidos.",
    "flow": [
      "Puntos",
      "Centros",
      "Grupos"
    ],
    "url": "https://scikit-learn.org/stable/modules/clustering.html"
  },
  {
    "id": "redes",
    "title": "Redes neuronales y gradientes",
    "source": "PyTorch · Build the Neural Network",
    "question": "¿Qué ocurre entre una entrada y una predicción?",
    "concept": "Una neurona combina entradas con pesos y un sesgo. Una activación como ReLU convierte los valores negativos en cero. Durante el entrenamiento, la retropropagación calcula cómo cambia la pérdida respecto a los parámetros y el optimizador los actualiza.",
    "example": "Una neurona recibe (2, 1), usa pesos (3, −2) y sesgo −1. La suma ponderada es 3. ReLU conserva ese valor. Si la entrada cambia a (0, 1), el valor previo a la activación pasa a −3.",
    "task": "Calcula ambas salidas. Si un peso vale 3, su gradiente es 2 y la tasa de aprendizaje es 0,1, aplica un paso de descenso de gradiente.",
    "answer": "Las salidas son 3 y 0. Resta al peso el producto de la tasa por el gradiente. El nuevo valor es 2,8. Una tasa excesiva puede saltarse una buena solución.",
    "flow": [
      "Entradas",
      "Activación",
      "Ajuste"
    ],
    "url": "https://docs.pytorch.org/tutorials/beginner/basics/buildmodel_tutorial.html"
  },
  {
    "id": "vision",
    "title": "Visión artificial y transferencia",
    "source": "PyTorch · Transfer Learning",
    "question": "¿Cómo adaptas una red entrenada a un problema nuevo?",
    "concept": "Una red convolucional aprende filtros para patrones locales y combina esos patrones en representaciones más complejas. La transferencia reutiliza representaciones aprendidas en otro conjunto. Puedes congelar las primeras capas y entrenar una nueva salida.",
    "example": "Quieres separar fotos de flores y hojas con pocos ejemplos. Una red preentrenada ofrece rasgos visuales útiles. Si todas las flores están sobre fondo blanco, el modelo podría aprender esa pista accidental.",
    "task": "Diseña un conjunto de validación que cambie fondos, iluminación y ejemplares. Compara entrenar solo la salida con ajustar también las últimas capas.",
    "answer": "Mantén todas las fotos de una planta en la misma partición. Si cambiar el fondo hunde el rendimiento, amplía la variedad de escenas y repite la evaluación.",
    "flow": [
      "Imagen",
      "Rasgos",
      "Nueva clase"
    ],
    "url": "https://docs.pytorch.org/tutorials/beginner/transfer_learning_tutorial.html"
  },
  {
    "id": "refuerzo",
    "title": "Aprendizaje por refuerzo",
    "source": "Hugging Face · Deep RL Course",
    "question": "¿Cómo aprende un agente de las consecuencias?",
    "concept": "El agente observa un estado, elige una acción y recibe una recompensa junto con el siguiente estado. Una política define cómo elige. Explorar permite descubrir alternativas y explotar aprovecha lo aprendido. El retorno combina recompensas a lo largo del tiempo.",
    "example": "Un robot virtual recibe 10 puntos al llegar a una meta y pierde uno por cada movimiento. Un camino tarda cuatro movimientos y otro siete. Para este ejercicio todas las recompensas tienen el mismo peso temporal.",
    "task": "Calcula el retorno de cada camino. Imagina que además se premia visitar repetidamente una misma casilla. ¿Qué comportamiento inesperado podría aparecer?",
    "answer": "Los retornos son 6 y 3. Un premio repetible mayor que el coste de moverse puede favorecer ciclos. Limita el episodio y comprueba que la política resuelve el objetivo real.",
    "flow": [
      "Estado",
      "Acción",
      "Recompensa"
    ],
    "url": "https://huggingface.co/learn/deep-rl-course/en/unit1/introduction"
  },
  {
    "id": "transformers",
    "title": "Transformers y lenguaje",
    "source": "Vaswani et al. · Attention Is All You Need",
    "question": "¿Cómo usa el modelo el contexto de una palabra?",
    "concept": "Un token es una unidad de texto. La atención compara consultas con claves y combina valores según sus pesos. Las representaciones dependen del contexto y de la posición. En generación autorregresiva se estima el siguiente token a partir de los anteriores.",
    "example": "En «el banco está junto al árbol» y «el banco aprobó el crédito» la palabra banco admite interpretaciones distintas. Las palabras cercanas aportan pistas y a veces la ambigüedad persiste.",
    "task": "Escribe dos contextos nuevos para una palabra ambigua. Señala las pistas de cada interpretación y elimina una hasta que necesites más contexto.",
    "answer": "Una respuesta adecuada puede pedir aclaración. La probabilidad de una continuación refleja patrones aprendidos y no certifica la veracidad de lo que se genera.",
    "flow": [
      "Tokens",
      "Atención",
      "Contexto"
    ],
    "url": "https://arxiv.org/pdf/1706.03762"
  },
  {
    "id": "generacion",
    "title": "IA generativa y prompting",
    "source": "Schulhoff et al. · The Prompt Report",
    "question": "¿Cómo consigues que una respuesta sea útil y verificable?",
    "concept": "Una buena instrucción especifica tarea, material disponible, formato y criterios de éxito. Un ejemplo muestra el tipo de resultado que esperas. Si faltan datos, define cómo expresar incertidumbre en vez de rellenar huecos.",
    "example": "Quieres extraer eventos de un mensaje que dice «El taller es el jueves en la biblioteca». Se conocen el lugar y el día de la semana. No hay hora ni una fecha de calendario inequívoca.",
    "task": "Redacta una instrucción para extraer lugar, fecha y hora. Incluye un ejemplo resuelto y prueba con mensajes completos, incompletos y contradictorios.",
    "answer": "Comprueba que la respuesta conserve el jueves como referencia textual y deje sin confirmar fecha exacta y hora. Evalúa por separado el formato y la fidelidad al texto.",
    "flow": [
      "Instrucción",
      "Generación",
      "Verificación"
    ],
    "url": "https://arxiv.org/pdf/2406.06608"
  },
  {
    "id": "embeddings",
    "title": "Embeddings y búsqueda semántica",
    "source": "Reimers y Gurevych · Sentence-BERT",
    "question": "¿Cómo encontrar documentos que usan otras palabras?",
    "concept": "Un embedding codifica un texto en un vector aprendido. Un índice permite recuperar documentos cercanos al vector de una consulta. La similitud coseno compara la dirección de dos vectores de longitud no nula. El rendimiento depende del idioma y del dominio.",
    "example": "Al buscar «cómo ahorrar agua», una guía titulada «Reducir el consumo hídrico» puede ser relevante aunque comparta pocas palabras. Un texto sobre ahorrar dinero podría aparecer por coincidencia literal.",
    "task": "Prepara cinco consultas para una biblioteca y anota los documentos relevantes antes de buscar. Compara búsqueda por términos y por vectores en los tres primeros resultados.",
    "answer": "Cuenta consultas con al menos un resultado útil entre los tres primeros. Revisa también las búsquedas de códigos exactos, donde las coincidencias literales pueden funcionar mejor.",
    "flow": [
      "Consulta",
      "Vector",
      "Vecinos"
    ],
    "url": "https://arxiv.org/pdf/1908.10084"
  },
  {
    "id": "rag",
    "title": "RAG y respuestas con fuentes",
    "source": "Lewis et al. · Retrieval-Augmented Generation",
    "question": "¿Cómo conectas un modelo con una biblioteca actualizada?",
    "concept": "La generación aumentada por recuperación selecciona fragmentos de documentos y los añade al contexto del modelo. Guarda la procedencia y la versión de cada fragmento. Evalúa por separado la selección de documentos y el uso que la respuesta hace de ellos.",
    "example": "El folleto de un museo anuncia que cierra a las 18 h. Una circular reciente amplía los viernes hasta las 20 h. Una consulta sobre un viernes requiere interpretar ambos documentos y su vigencia.",
    "task": "Redacta preguntas sobre un viernes, un martes y una festividad sin horario publicado. Especifica qué evidencia debe citar la respuesta en cada caso.",
    "answer": "El viernes debe usar la circular y el martes el folleto general. Para la festividad conviene indicar que falta información. Si una respuesta falla, revisa los fragmentos recuperados antes de cambiar la instrucción.",
    "flow": [
      "Pregunta",
      "Fragmentos",
      "Respuesta citada"
    ],
    "url": "https://arxiv.org/pdf/2005.11401"
  },
  {
    "id": "agentes",
    "title": "Agentes y herramientas",
    "source": "Yao et al. · ReAct",
    "question": "¿Cuándo conviene delegar una secuencia de acciones?",
    "concept": "Un agente elige una acción, observa el resultado y decide si necesita otra herramienta. Define las capacidades disponibles, las condiciones de salida y un límite de pasos. Para tareas previsibles puedes usar un flujo fijo con menos incertidumbre.",
    "example": "Un asistente organiza una visita cultural consultando un catálogo y los horarios. Si la exposición está cerrada ofrece alternativas. Presenta un borrador sin hacer reservas.",
    "task": "Diseña un flujo de tres llamadas como máximo. Simula un catálogo vacío, una respuesta incompleta y un horario incompatible. Identifica cuándo pedir aclaraciones.",
    "answer": "Registra las llamadas y sus resultados. Termina con una propuesta verificable, una pregunta concreta o una explicación de la limitación. Evita repetir una consulta idéntica sin datos nuevos.",
    "flow": [
      "Objetivo",
      "Acción",
      "Observación"
    ],
    "url": "https://arxiv.org/pdf/2210.03629"
  },
  {
    "id": "mcp",
    "title": "MCP e integración de contexto",
    "source": "Model Context Protocol · Architecture",
    "question": "¿Cómo usa una aplicación herramientas de distintas fuentes?",
    "concept": "Model Context Protocol define cómo una aplicación anfitriona conecta clientes con servidores de capacidades. Un recurso aporta contenido, una herramienta permite ejecutar una operación y una plantilla de instrucciones ofrece una interacción reutilizable.",
    "example": "Una aplicación de lectura consulta un servidor de biblioteca. El catálogo está disponible como recurso. Una herramienta busca ejemplares por título y una plantilla ayuda a comparar dos obras.",
    "task": "Define la entrada y la salida de buscar_libros. Escribe respuestas de ejemplo para coincidencias múltiples, ausencia de resultados y servicio no disponible.",
    "answer": "Cada resultado debería incluir identificador, título y procedencia. Distingue una lista vacía de un error de conexión. El modelo debe comunicar la diferencia sin inventar registros.",
    "flow": [
      "Anfitrión",
      "Cliente MCP",
      "Servidor"
    ],
    "url": "https://modelcontextprotocol.io/docs/learn/architecture"
  },
  {
    "id": "sesgos",
    "title": "Sesgos y evaluación responsable",
    "source": "Google ML · Evaluación de sesgos",
    "question": "¿A quién representa el resultado promedio?",
    "concept": "Los datos pueden reflejar diferencias en cobertura, etiquetado o condiciones de captura. Desglosa las métricas por grupos relevantes y registra el tamaño de cada muestra. Un promedio alto puede ocultar un rendimiento bajo en un entorno menos frecuente.",
    "example": "Un reconocedor de voz acierta 90 de 100 frases grabadas en silencio y 10 de 20 con ruido. La exactitud combinada es de 100 sobre 120. Una persona que usa el sistema en la calle tendrá una experiencia distinta.",
    "task": "Calcula las dos tasas y la diferencia en puntos porcentuales. Diseña una segunda recogida de datos para aislar el efecto del ruido.",
    "answer": "Las tasas son 90 % y 50 %, con una brecha de 40 puntos. Compara las mismas frases y hablantes bajo condiciones distintas y amplía la muestra antes de generalizar.",
    "flow": [
      "Muestra",
      "Subgrupos",
      "Brechas"
    ],
    "url": "https://developers.google.com/machine-learning/crash-course/fairness/evaluating-for-bias?hl=es"
  },
  {
    "id": "mlops",
    "title": "MLOps y proyecto final",
    "source": "Google Cloud · MLOps",
    "question": "¿Cómo llevas una solución de IA a producción?",
    "concept": "Versiona datos, código, modelos, instrucciones e índices. Repite las evaluaciones antes del despliegue. En modo sombra, la versión candidata procesa consultas sin modificar las respuestas al público. Supervisa calidad, latencia y coste una vez publicada.",
    "example": "Construye un asistente para una biblioteca ficticia con diez documentos. Conserva una búsqueda literal como referencia. Compara sus resultados con búsqueda semántica y con generación apoyada en fragmentos.",
    "task": "Entrega un diagrama, veinte consultas con evidencia esperada y una comparación de resultados. Incluye preguntas sin respuesta y una estrategia para volver a la versión anterior.",
    "answer": "Documenta los errores por categoría, la latencia y el coste por consulta. Define condiciones de retirada antes de publicar y demuestra que puedes restaurar una combinación compatible de modelo e índice.",
    "flow": [
      "Evaluación",
      "Despliegue",
      "Seguimiento"
    ],
    "url": "https://docs.cloud.google.com/architecture/mlops-continuous-delivery-and-automation-pipelines-in-machine-learning"
  }
];
