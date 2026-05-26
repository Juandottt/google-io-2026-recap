# Charlas vistas — Google I/O 2026

Resumen de cada charla: de qué trata, por qué me sirve como dev junior, idea clave.

---

## Google Keynote
**De qué trata**  
La keynote principal para todo el público. Presentó las novedades de Gemini y cómo Google está integrando IA en todos sus productos. El tema central: la IA está pasando de responder preguntas a ejecutar tareas.
Anuncios principales: Gemini 3.5 Flash (modelo nuevo más rápido y preparado para agentes), Gemini Spark (agente personal always-on que trabaja en segundo plano), Gemini Omni (trabaja con video, imagen y texto), AI Search más conversacional, Antigravity 2.0.
También aparecieron señales importantes para entender el tamaño del cambio: AI Mode en Search superó los mil millones de usuarios mensuales, Gemini 3.5 Flash pasa a ser el motor de varias experiencias agénticas y Google empieza a hablar más de agentes que de chatbots.
**Por qué me sirve**  
Ubica el contexto general del evento. Gemini 3.5 Flash y la Gemini API son el punto de entrada más accesible para experimentar como dev junior.
**Idea clave**  
Google quiere que Gemini esté en todos sus productos y que la IA pase de solo responder a ayudar a hacer tareas reales.

---
## Developer Keynote
**De qué trata**  
Keynote técnica para programadores. Presentó las herramientas y plataformas nuevas para developers. Antigravity 2.0 como IDE agent-first, WebMCP como propuesta para exponer herramientas web a agentes, Chrome DevTools integrado con agentes, y el Antigravity SDK para crear agentes propios.
La parte más importante para developers fue el eje "prompt to production": Google quiere conectar prototipado, desarrollo, debugging, deploy y operación con agentes. También anunció Managed Agents en Gemini API, que permiten crear agentes con herramientas y ejecución de código en entornos aislados.
**Por qué me sirve**  
Muestra el stack de herramientas hacia donde se mueve el desarrollo. Antigravity y la Gemini API son lo más concreto para empezar a explorar.
**Idea clave**  
Google está llevando el desarrollo hacia un modelo donde el programador trabaja junto a agentes que pueden usar herramientas reales, revisar código, probar aplicaciones y ayudar a llevar proyectos a producción.

---

## Defining the agentic AI era
**De qué trata**  
Panel con líderes técnicos de Google: Koray Kavukcuoglu (CTO DeepMind), Jeff Dean (Chief Scientist), Liz Reid (Head of Search) y Josh Woodward (VP Google Labs). Discutieron qué significa realmente la "era agéntica" y cómo está cambiando el trabajo del developer.
Temas principales: trabajo asíncrono (dás una tarea, el agente trabaja, volvés al resultado), herramientas como cuello de botella de los agentes, machine-readable context, software a medida (bespoke software), y cómo el rol del developer se mueve hacia diseño, revisión y orquestación.

**Por qué me sirve**  
Da el marco conceptual más importante del evento. La idea del trabajo asíncrono y del developer como árbitro de calidad es directamente aplicable a cómo uso la IA ahora en mis proyectos.
**Idea clave**  
La era agéntica no es sobre IA reemplazando developers — es sobre IA tomando la ejecución repetitiva para que los developers puedan dedicar su tiempo al diseño, el criterio y las cosas que realmente requieren un humano.

---

## Supercharge your AI coding workflow with Chrome DevTools for agents
**De qué trata**  
Cómo integrar Chrome DevTools con agentes de IA para crear un ciclo cerrado de detección y corrección de errores en apps web. El agente detecta un error, lo inspecciona en DevTools, propone y ejecuta la solución, y verifica el resultado.
```
Coding agent → DevTools for agents → Skills → MCP Server → Chrome
``
Skills disponibles: debugging general, accesibilidad, memory leaks, optimización de performance (LCP). La diferencia entre un prompt malo y uno bueno:
```
Malo:  "improve the performance"
Bueno: "go to localhost, run a performance trace, and act on all findings"
```
**Por qué me sirve**  
La idea del closed feedback loop es directamente aplicable: en lugar de revisar errores manualmente, el agente puede detectar, analizar y proponer correcciones de forma más sistemática. Util cuando construya apps web con agentes integrados.
**Idea clave**  
La IA no solo genera código; también puede ayudar a entender, probar y corregir aplicaciones usando las mismas herramientas de debugging que ya existen.
---

## Agent-first workflows from prompt to production
**De qué trata**  
Cómo llevar el desarrollo con agentes desde una idea inicial hasta producción. Presentó un pipeline completo con tres tipos de agentes sobre Google Cloud:
- **CI Agent** — revisa cambios, ejecuta builds y tests, decide el alcance del pipeline
- **CD Agent** — evalúa riesgos y decide si algo puede desplegarse
- **Remediation Agent** — detecta fallas en producción e investiga la causa raíz

Los agentes se comunican entre ellos (A2A) y con herramientas reales como Cloud Build, Cloud Run, Artifact Registry, GitHub y Slack.

```
Idea → Código → CI Agent → CD Agent → Deploy → Monitoreo → Remediation Agent
```

La descripción oficial de la charla lo resume bien: la velocidad del agentic coding no sirve de mucho si después aparece una pared al desplegar. Por eso el foco no fue solo escribir código, sino cerrar el ciclo completo con Google Cloud, seguridad, escalado y mantenimiento.

**Por qué me sirve**  
Es el ejemplo más concreto de cómo se ven los agentes en un sistema real. Muestra que los agentes en producción no son solo prompts — son servicios desplegados que usan herramientas, toman decisiones y colaboran.

**Idea clave**  
Agentic coding es rápido, pero esa velocidad no sirve si el proyecto se tranca al llegar a producción. Los agentes especializados y conectados a herramientas reales son lo que completa el flujo.

---

## Build next-gen AI experiences with Google AI Studio and Antigravity

**De qué trata**  
Cómo pasar de un prototipo rápido a un proyecto más serio usando dos herramientas complementarias:

- **Google AI Studio** — explorar y prototipar rápido con Gemini
- **Antigravity 2.0** — transformar ese prototipo en un proyecto real con agentes

```
Idea → AI Studio (prototipo) → Antigravity (desarrollo real) → Cloud Run (deploy)
```

Antigravity presentó: subagentes para tareas específicas, Implementation Plan First (el agente planifica antes de tocar código), worktrees, permisos por agente, tareas programadas, testing en navegador y CLI.
También quedó clara una idea práctica: el recap externo de Tosea lo plantea como "generar un artefacto estructurado desde una intención". En dev, ese artefacto puede ser una app, un test, una pantalla o un deploy; en otros productos puede ser una presentación, un dashboard o una mini app. El patrón técnico es parecido: dividir, planificar, generar, verificar y dejar que el humano revise.

**Por qué me sirve**  
AI Studio tiene tier gratuito y es accesible ahora. El patrón de "prototipar en AI Studio, desarrollar en Antigravity" es un flujo que puedo aplicar en mis proyectos actuales. Implementation Plan First es una práctica que puedo adoptar ya: pedirle a la IA que planifique antes de que implemente.

**Idea clave**  
AI Studio es para convertir ideas en prototipos rápido. Antigravity es para llevar esos prototipos a proyectos reales usando agentes que ayudan a planificar, escribir código, probar y automatizar tareas.
