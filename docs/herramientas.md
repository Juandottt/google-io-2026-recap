# Herramientas presentadas — Google I/O 2026

Para cada herramienta: qué es, para qué sirve, y si conviene investigarla ahora o después.

---

## Gemini API
**Qué es:** API para integrar el modelo Gemini en aplicaciones propias. Permite enviar prompts, recibir respuestas, usar herramientas (tool use), trabajar con imágenes y más.
**Para qué sirve:** Agregar funcionalidades de IA a proyectos propios — chatbots, asistentes, sugerencias, análisis de texto, generación de contenido.
**Qué cambió en I/O 2026:** Google presentó Managed Agents en Gemini API: con una llamada se puede crear un agente que razona, usa herramientas y ejecuta código en un entorno Linux aislado. Esto conecta la API con el mismo enfoque de Antigravity.
**Cuándo aprenderla:** Ahora. Tiene tier gratuito, documentación clara y es el punto de entrada más accesible al ecosistema de Google AI.
---

## Google AI Studio
**Qué es:** Plataforma web para experimentar con Gemini sin necesidad de escribir código primero. Permite probar prompts, ajustar instrucciones del sistema, ver cómo responde el modelo y generar claves de API.
**Para qué sirve:** Prototipar ideas con IA rápidamente. Antes de construir una app, podés validar si el modelo hace lo que necesitás.
**Qué cambió en I/O 2026:** Google mostró AI Studio como punto de entrada para crear prototipos, exportarlos hacia Antigravity y trabajar con integraciones de Workspace. También anunció soporte nativo para crear apps Android desde prompts.
**Cuándo aprenderla:** Ahora. Es gratuito y el primer paso lógico antes de integrar Gemini en código real.

---
## Firebase
**Qué es:** Backend-as-a-Service de Google. Incluye autenticación, base de datos en tiempo real (Firestore), hosting estático, funciones serverless (Cloud Functions), y más.
**Para qué sirve:** Crear el backend de una app sin construirlo desde cero. Útil para hackathons, MVPs y prototipos donde la prioridad es llegar rápido a algo funcional.
**Cuándo aprenderla:** Mediano plazo. No reemplaza .NET para proyectos serios, pero complementa bien para proyectos rápidos o para el portfolio si se necesita backend sin mucho setup.

---
## Chrome DevTools for agents
**Qué es:** Integración de Chrome DevTools con agentes de IA. Permite que el agente inspeccione la app en el navegador, detecte errores, analice performance y proponga correcciones dentro de un ciclo cerrado.
**Para qué sirve:** Debuggear y optimizar apps web con ayuda de agentes. El agente detecta el error, lo analiza con datos reales del runtime y ejecuta la solución.
**Cuándo aprenderla:** Mediano plazo. Útil cuando se trabaja con agentes integrados en el desarrollo de apps web. Requiere tener primero una base de trabajo con agentes.

---
## Antigravity
**Qué es:** Plataforma de desarrollo orientada a agentes de Google. IDE agent-first con subagentes, worktrees, permisos por agente, tareas programadas, testing en navegador y CLI. No es solo un editor — es un entorno donde los agentes son parte central del flujo.
**Para qué sirve:** Transformar prototipos en proyectos reales usando agentes que planifican, escriben código, modifican archivos, ejecutan comandos y prueban apps.
**Qué cambió en I/O 2026:** Antigravity 2.0 se presentó como app de escritorio standalone, CLI y SDK. Incluye subagentes dinámicos, tareas programadas, Artifacts para revisar lo que hizo el agente e integraciones con AI Studio, Android y Firebase.
**Dato importante:** Google anunció que Gemini CLI y Gemini Code Assist IDE extensions dejarán de servir requests para usuarios Pro, Ultra y free tier el 18 de junio de 2026, como parte de la transición hacia Antigravity CLI.
**Cuándo aprenderla:** Mediano plazo. Vale explorarla después de I/O para entender el modelo de trabajo. El CLI es el punto de entrada más accesible.

---

## Google APIs (Maps, Calendar, etc.)
**Qué es:** Conjunto de APIs públicas de Google para integrar funcionalidades como mapas, calendario, autenticación y más en aplicaciones propias.
**Para qué sirve:** Agregar datos y funcionalidades de Google a proyectos propios. Útil para demos y proyectos de portfolio que muestren integración con servicios reales.
**Cuándo aprenderla:** Mediano plazo. Vale explorar las que se conecten con proyectos existentes (Maps para FulboUY, Calendar para GestorEventos).
---

## AI coding tools (Gemini Code Assist, GitHub Copilot)
**Qué es:** Herramientas integradas en el IDE que ayudan a programar: autocompletado inteligente, generación de código, explicación de errores, sugerencias de refactor.
**Para qué sirve:** Multiplicar la productividad en el desarrollo diario. No reemplazan el criterio técnico — lo complementan.
**Cuándo aprenderlas:** Ahora. Ya están disponibles y son el punto de entrada más inmediato al desarrollo asistido por IA.

---

## Cloud Run
**Qué es:** Servicio de Google Cloud para deployar contenedores de forma escalable sin gestionar servidores. Los agentes de CI/CD presentados en I/O corrían sobre Cloud Run.
**Para qué sirve:** Llevar un proyecto de desarrollo a producción en Google Cloud. Es el equivalente cloud a correr una app en un servidor propio, pero sin la gestión de infraestructura.
**Cuándo aprenderlo:** Mediano plazo. Vale explorarlo cuando se esté listo para deployar un proyecto real. Tiene tier gratuito limitado.

---

## AI Mode in Search
**Qué es:** Evolución de Google Search hacia una experiencia más conversacional y agéntica, impulsada por Gemini 3.5 Flash como modelo por defecto en AI Mode.
**Para qué sirve:** Buscar con preguntas más largas, contexto multimodal y flujos donde Search puede generar respuestas, interfaces, comparaciones o acciones guiadas.
**Qué cambió en I/O 2026:** Google anunció una nueva Search box con IA, Personal Intelligence en más países, Information Agents para monitoreo 24/7 y generative UI/mini apps para ciertos casos.
**Cuándo aprenderlo:** Ahora como tendencia, después como herramienta técnica. Para un dev junior sirve para entender cómo cambia la forma en que los usuarios descubren información y software.

---

## Google AI Ultra / pricing para agentes
**Qué es:** Planes pagos de Google AI pensados para más uso de Gemini, Antigravity y herramientas creativas.
**Para qué sirve:** Entender el costo real de usar agentes a volumen. Los agentes hacen muchas llamadas al modelo, por eso el pricing empieza a importar más que en un chatbot simple.
**Qué cambió en I/O 2026:** Google anunció un plan AI Ultra de USD 100/mes con 5x más uso que Pro en Gemini app y Antigravity, y mantiene un tier superior de USD 200/mes.
**Cuándo aprenderlo:** Después. No es prioridad pagar nada ahora, pero sí entender que producción con IA requiere pensar en costos, límites y monitoreo.

---

## WebMCP
**Qué es:** Propuesta de Google para que las páginas web expongan herramientas estructuradas que los agentes puedan usar desde el navegador, sin necesitar una API separada.
**Para qué sirve:** Hacer que apps web sean "consumibles" por agentes de forma estandarizada. Tecnología emergente.
**Cuándo aprenderlo:** Después. Está en etapa temprana. Vale estar al tanto de la evolución, pero no es una prioridad inmediata.
