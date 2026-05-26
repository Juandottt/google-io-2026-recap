# Conceptos clave — Google I/O 2026

Conceptos que aparecieron en las charlas y que vale la pena entender como dev junior.

---

## Gemini

El modelo de inteligencia artificial de Google. No es solo una app para conversar: es una tecnología que los developers pueden integrar en sus propios sistemas usando la Gemini API. Tiene tier gratuito y es el punto de entrada más accesible al ecosistema de IA de Google.

---

## Google AI Studio

Plataforma web para probar Gemini sin construir una app desde cero. Sirve para escribir prompts, ajustar instrucciones, probar respuestas y generar claves de API. Para un dev junior es el primer lugar para experimentar con IA antes de integrarla en algo real.

---

## Firebase

Backend-as-a-Service de Google. Incluye autenticación, base de datos en tiempo real, hosting, funciones serverless y más. Útil para hackathons, MVPs o prototipos rápidos. No reemplaza un backend serio en .NET, pero complementa bien para proyectos donde la prioridad es velocidad.

---

## Chrome DevTools

Herramientas de desarrollo integradas en Chrome para inspeccionar HTML/CSS, revisar errores de JavaScript, analizar requests HTTP y medir performance. En I/O se presentó la integración con agentes: el agente puede usar DevTools para detectar errores, analizarlos y proponer correcciones dentro de un ciclo cerrado.

---

## Antigravity

Plataforma de desarrollo orientada a agentes de Google. No es solo un editor con autocompletado — es un entorno donde los agentes pueden planificar, modificar archivos, ejecutar comandos, probar apps en el navegador y trabajar de forma más autónoma. Presentó subagentes, worktrees, tareas programadas, slash commands y control de permisos.

---

## Agentic AI

IA que puede planificar, usar herramientas, tomar acciones y completar tareas de múltiples pasos de forma autónoma, sin necesitar un prompt por cada acción.

```
Chatbot:  Preguntás → IA responde → Fin

Agente:   Dás un objetivo
              → IA planifica pasos
              → IA llama herramientas (APIs, archivos, código)
              → IA evalúa resultados intermedios
              → IA ajusta si algo falla
              → IA entrega el resultado final
```

---

## Agentic Workflows

Flujos de trabajo donde uno o varios agentes colaboran para completar una tarea. Cada paso puede involucrar tomar decisiones, llamar APIs, ejecutar herramientas o comunicarse con otros agentes. Es el puente entre "el modelo me responde texto" y "el modelo hace el trabajo por mí".

---

## AI-Assisted Development (AI-Assisted Coding)

Usar IA como compañero de programación. No reemplaza al developer, lo amplifica. Genera código, explica errores, sugiere refactors, escribe tests. La clave es que el developer mantiene el criterio para revisar, evaluar y aprobar lo que genera la IA.

---

## Prompt to Production

El flujo completo desde escribir una idea o un prompt hasta tener algo funcionando en producción. Incluye generación de código, testing, CI/CD, deploy y monitoreo, todo potenciado por agentes. Lo central: la velocidad entre "tener una idea" y "verla funcionando" está bajando.

---

## Structured Artifacts

Resultado concreto que produce un agente a partir de una intención: una app, una mini interfaz, un dashboard, una presentación, una spec, un plan de implementación o un reporte. Google I/O mostró este patrón en varias formas: generative UI en Search, Artifacts en Antigravity y flujos donde agentes producen planes, screenshots, recordings o cambios verificables.

La idea importante es que el agente no debería entregar solo texto. Debería entregar algo revisable, testeable y útil para tomar una decisión.

---

## Human-in-the-Loop

Diseño donde la IA ejecuta tareas pero hay puntos de control donde un humano revisa y aprueba antes de continuar. Es el mecanismo de seguridad en sistemas agénticos. Especialmente importante antes de acciones irreversibles como deploys o modificaciones en producción.

---

## MCP — Model Context Protocol

Protocolo estándar que permite a los modelos de IA conectarse con herramientas externas (bases de datos, APIs, archivos, servicios) de forma estandarizada. Es como un "USB para IA": definís una herramienta y el modelo puede usarla. Es la base técnica que hace posibles los agentic workflows.

---

## A2A — Agent to Agent

Comunicación directa entre agentes. Un agente puede pasarle información o delegar trabajo a otro agente especializado. Permite pipelines donde cada agente tiene una responsabilidad clara y colaboran como un equipo automatizado.

```
CI Agent → CD Agent → Remediation Agent
```

---

## Bespoke Software

Software creado bajo demanda para una persona, contexto o tarea específica, en lugar de generalizado para todos. A medida que el costo de crear software baja con la IA, los sistemas pueden construirse adaptados exactamente a las necesidades de un solo usuario o equipo.

---

## Machine-Readable Context

Estructurar documentación y especificaciones para que tanto humanos como modelos de IA puedan leerlos y actuar sobre ellos directamente. Si el contexto está escrito solo para humanos, un agente no puede tomarlo y ejecutarlo. El contexto estructurado multiplica la capacidad del agente.
