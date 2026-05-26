# Google I/O 2026 — Apuntes personales completos

> **Autor:** Juan Francisco Constantín  
> **Carrera:** Licenciatura en Sistemas — ORT University Uruguay  
> **Objetivo:** Entender tendencias, descubrir herramientas y orientar mi crecimiento como dev junior en la era IA  
> **Última actualización:** Google I/O 2026

---

## Índice

1. [Qué es Google I/O](#1-qué-es-google-io)
2. [Objetivo personal del evento](#2-objetivo-personal-del-evento)
3. [Conceptos clave para entrar preparado](#3-conceptos-clave-para-entrar-preparado)
4. [Temas principales del evento](#4-temas-principales-del-evento)
5. [Keynotes](#5-keynotes)
6. [Charlas prioritarias](#6-charlas-prioritarias)
7. [Conceptos técnicos importantes](#7-conceptos-técnicos-importantes)
8. [Herramientas presentadas](#8-herramientas-presentadas)
9. [Ideas de proyectos](#9-ideas-de-proyectos)
10. [Roadmap post-evento](#10-roadmap-post-evento)
11. [Conclusión](#11-conclusión)

---

## 1. Qué es Google I/O

Google I/O es la conferencia anual de desarrolladores de Google. No es un evento de marketing: es donde Google muestra el estado actual y el futuro de su stack tecnológico para developers, ingenieros y estudiantes.

**Qué pasa en Google I/O:**
- Se presentan novedades de Android, Web, Cloud, IA y herramientas de desarrollo
- Hay keynotes principales (para todo el público) y charlas técnicas detalladas
- Se anuncian nuevas APIs, frameworks, modelos de IA y cambios importantes
- Es una señal clara de hacia dónde va la industria en los próximos 12–18 meses

**Qué mirar este año:**
- Inteligencia artificial y modelos nuevos
- Agentes de IA y agentic workflows
- Herramientas para developers
- Desarrollo web moderno
- Productividad con IA
- Cloud y APIs

**Por qué importa para mí como estudiante:**
- Ver qué tecnologías van a dominar el mercado laboral
- Descubrir herramientas que puedo agregar a mi CV
- Entender cómo la IA está cambiando el trabajo del developer
- Conectar con tendencias reales, no solo con lo que dice el plan de estudios

---

## 2. Objetivo personal del evento

No voy a entender todo lo que se muestre. Y está bien. Mi objetivo no es ese.

**Mis objetivos concretos:**
- Entender qué es lo nuevo que Google está impulsando
- Entender cómo la IA está cambiando la forma de programar
- Descubrir herramientas que pueden servirme como dev junior
- Identificar conceptos que debería estudiar después
- Sacar ideas para aplicar en proyectos propios

La idea es usar Google I/O como una **guía para orientar mi aprendizaje**, no como una clase magistral donde tengo que entender todo de golpe.

---

## 3. Conceptos clave para entrar preparado

### Gemini

Gemini es el modelo de inteligencia artificial de Google. Comparable a ChatGPT o Claude, pero dentro del ecosistema de Google.

Sirve para crear aplicaciones con IA: chatbots, asistentes de estudio, resumen de textos, generación de código, análisis de imágenes, automatización de tareas.

Lo importante: Gemini no es solo una app para conversar. Es una tecnología que los developers pueden integrar en sus propios sistemas usando APIs.

> **Idea clave:** Gemini es el "cerebro de IA" de Google para crear funcionalidades inteligentes en aplicaciones propias.

---

### Google AI Studio

Plataforma web para probar Gemini sin crear una app completa desde cero. Permite escribir prompts, probar respuestas, ajustar instrucciones y generar claves de API para usar Gemini desde código.

Para un dev junior: es el primer lugar para experimentar con IA antes de integrarla en una app real.

> **Idea clave:** Google AI Studio es un laboratorio para prototipar ideas con IA rápidamente.

---

### Firebase

Plataforma de Google para crear aplicaciones más rápido sin construir todo el backend desde cero. Incluye: autenticación de usuarios, base de datos, hosting, funciones serverless, notificaciones y analytics.

Útil para hackathons, MVPs o proyectos rápidos. No reemplaza .NET para apps serias, pero complementa bien para proyectos livianos.

> **Idea clave:** Firebase es un backend listo para usar cuando necesito crear algo rápido.

---

### Chrome DevTools

Herramientas de desarrollo integradas en Google Chrome. Sirven para inspeccionar y debuggear una app web: ver HTML y CSS, revisar errores de JavaScript, analizar requests HTTP, medir performance, probar responsive design.

En Google I/O se habló de cómo estas herramientas se integran con IA y agentes para mejorar el flujo de desarrollo.

> **Idea clave:** Chrome DevTools es la caja de herramientas del navegador para entender qué está pasando en una web.

---

### Antigravity

Google Antigravity es una plataforma de desarrollo orientada a agentes de IA. No es solo un editor de código — es un entorno donde los agentes son parte central del proceso de construcción de software.

Permite que la IA no solo ayude a escribir código, sino también a planificar, modificar archivos, probar, debuggear y avanzar sobre una app de forma más autónoma.

> **Idea clave:** Antigravity apunta a un desarrollo donde los agentes de IA son colaboradores activos del proyecto, no solo asistentes de autocompletado.

---

## 4. Temas principales del evento

### AI-First Development
Construir software pensando en IA desde el principio, no como un agregado. Google está empujando que cada app, API y workflow tenga IA integrada de forma nativa.

### Agentic AI
Agentes de IA que no solo responden preguntas, sino que toman acciones: ejecutan código, navegan interfaces, coordinan tareas complejas. Es el próximo nivel después de los chatbots.

```
Chatbot:   Vos preguntás → IA responde → Fin

Agente:    Vos dás un objetivo
               → IA planifica pasos
               → IA llama herramientas (APIs, buscadores, código)
               → IA evalúa resultados intermedios
               → IA ajusta si algo falla
               → IA entrega el resultado final
```

> La industria está pasando de IA que responde a IA que ayuda a ejecutar tareas.

### AI-Assisted Coding
Herramientas que ayudan a programar: autocompletado inteligente, generación de código, detección de bugs, revisión de PRs. Gemini Code Assist, GitHub Copilot y similares.

### Developer Productivity
Cómo hacer más en menos tiempo usando IA como co-pilot en el flujo de trabajo diario.

### Cloud + AI
Google Cloud combinado con modelos de IA (Gemini, Gemma, Vertex AI). Deploy de modelos, APIs de IA, infra para agentes.

### Modern Web
Nuevas APIs del navegador, mejoras en performance, CSS moderno, WebAssembly, Progressive Web Apps.

### Herramientas para developers
Actualizaciones de Chrome DevTools, Firebase, Google AI Studio, IDEs, extensiones.

---

## 5. Keynotes

### 5.1 Google Keynote

La keynote principal presentó las novedades para todo el público. La idea central fue que Google está entrando en una etapa de IA más agéntica, donde Gemini no solo responde preguntas, sino que puede ayudar a hacer tareas, tomar acciones y trabajar integrado en productos como Search, Gemini App, YouTube, Docs, Chrome y Android.

**Anuncios principales:**

- **Gemini 3.5 Flash** — Nuevo modelo de IA, más rápido y preparado para tareas complejas, programación y agentes
- **Gemini Omni** — Modelo capaz de trabajar con distintos formatos: video, imagen, texto, con edición por lenguaje natural
- **Gemini Spark** — Agente personal dentro de Gemini que trabaja en segundo plano (always-on, 24/7)
- **Google AI Search** — Search con experiencias más conversacionales, agentes de información y respuestas más interactivas
- **Antigravity 2.0** — Plataforma para trabajar con agentes de IA (la parte técnica quedó para la Developer Keynote)
- **TPU 8ª generación** — Hardware nuevo que potencia inferencia de modelos a escala

**IA en productos de Google:**
- Ask YouTube
- Docs Live (creación de documentos por voz)
- Google Pics (edición de fotos con múltiples prompts a la vez)
- Audio Glasses
- Gemini for Science (literature insight, computational discovery, hypothesis generation)
- Daily Brief con Gemini Spark
- AI Mode con Calendar Planner
- Agentic eCommerce: Universal Cart Protocol (UCP) — agente de compras con pagos y carrito universal

> **Idea clave:** Google quiere que Gemini esté integrado en todos sus productos y que la IA pase de solo responder a también ayudar a hacer tareas reales.

---

### 5.2 Developer Keynote

La keynote técnica mostró las principales novedades para programadores. La idea central fue que la IA ya no solo ayuda a escribir código, sino que empieza a funcionar como agentes capaces de planificar, usar herramientas, modificar proyectos, probar apps y ayudar en el deploy.

**Anuncios principales para developers:**

- **Antigravity 2.0** — IDE agent-first con subagentes, worktrees, scheduled tasks, CLI, slash commands
- **Google AI Studio + Gemini API** — Herramientas para crear prototipos con IA e integrar Gemini en apps reales
- **Antigravity SDK** — Para crear y personalizar agentes propios usando la infra de Antigravity
- **WebMCP** — Propuesta para que las páginas web expongan herramientas estructuradas que los agentes puedan usar desde el navegador
- **Chrome DevTools for agents** — Permite que agentes usen DevTools para debuggear, probar y optimizar apps web
- **Modern Web Guidance** — Skills para que los agentes ayuden a crear webs más rápidas, accesibles y seguras
- **Android con IA** — Herramientas para agentes que crean apps Android con Kotlin, Android CLI, ejecución y migraciones

> **Idea clave:** Google está llevando el desarrollo hacia un modelo donde el programador trabaja junto a agentes que pueden usar herramientas reales, revisar código, probar aplicaciones y ayudar a llevar proyectos a producción.

---

## 6. Charlas prioritarias

---

### 6.1 Defining the agentic AI era

**Tipo:** Panel — sin slides  
**Speakers:** Logan Kilpatrick (host), Koray Kavukcuoglu (CTO, Google DeepMind), Jeff Dean (Chief Scientist, Google), Liz Reid (Head of Search), Josh Woodward (VP, Google Labs)

#### Resumen

Panel con los líderes técnicos más importantes de Google. Discutieron qué significa realmente la "era agéntica", cómo Gemini 3.5 Flash y productos como Gemini Spark y Antigravity están habilitando este cambio, y cómo el trabajo diario del developer ya está cambiando. El mensaje central: la IA está pasando de responder preguntas a ejecutar tareas — y eso cambia todo en cómo se construye, usa y diseña software.

#### Qué se discutió

**Gemini 3.5 Flash**  
Modelo lanzado en I/O con mejoras centradas en coding y agentic workflows. El equipo lo usó intensivamente en-house para encontrar los cuellos de botella reales antes del lanzamiento. Disponible desde el día 1 en Search, Gemini App, Antigravity y la API.

**Gemini Spark**  
Agente always-on dentro de la Gemini App, lanzando a suscriptores la semana siguiente a I/O. Corre en segundo plano en tareas programadas, disparadas por triggers, o trabajos largos, y notifica cuando termina. Casos de uso reales: preparar borradores de respuesta a emails importantes, actualizaciones diarias de deportes con tono personalizado, generación de documentos y slide decks como primer borrador.

**Search en la era agéntica**  
Liz Reid describió Search como "AI Search". Con Gemini 3.5 Flash como base, puede razonar entre múltiples backends (deportes, finanzas, local, viajes) y combinar resultados con más inteligencia. Antigravity fue incorporado al núcleo de Search — algo que sorprendió incluso internamente. El resultado: experiencias de búsqueda más personalizadas y agénticas.

**Antigravity**  
Tanto producto para developers como SDK/harness subyacente. Permite construir sistemas multi-agente, incluyendo orquestar cientos de agentes en paralelo. Demo en I/O: pedirle a Antigravity que construya un sistema operativo funcional — cientos de agentes lo produjeron en código funcional. El mismo SDK que usa Search está disponible para developers externos.

**Trabajo asíncrono**  
Tema central del panel. Todos los panelistas describieron cómo están trabajando diferente: hacen más en el teléfono, usan voz, revisan resultados de agentes por la noche. La idea es pasar de la interacción sincrónica (pregunto, espero, recibo respuesta) al trabajo asíncrono (doy un objetivo, el agente trabaja en segundo plano, reviso el resultado después).

**Latencia y velocidad**  
Liz: cuánto tiempo espera un usuario depende de cuánto trabajo le estás sacando de encima. Una pregunta rápida necesita respuesta instantánea. Un planner semanal que va a usar durante semanas puede esperar un minuto. A medida que los modelos mejoran, tareas que antes necesitaban modelos grandes y lentos pueden manejarse con modelos más pequeños y rápidos — liberando los grandes para problemas más difíciles.

**Tool use (uso de herramientas)**  
Jeff Dean: los agentes dependen de herramientas externas (file systems, APIs, databases, search backends) para funcionar. El problema: la mayoría de estas herramientas fueron construidas para velocidad humana. A medida que los agentes se vuelven más rápidos, las herramientas se convierten en el cuello de botella. Herramientas internas de Google fueron reescritas — usando agentes para la reescritura — logrando mejoras de 10–20x en una sola noche de trabajo.

**Contexto machine-readable**  
Josh: los equipos en Google Labs dejaron de escribir PRDs tradicionales. En su lugar, escriben design files (como `.nd` files) que tanto humanos como modelos pueden leer y ejecutar directamente. El producto Stitch usa un archivo `design.nd` que un modelo puede tomar y ejecutar. La idea: el contexto necesita estar estructurado para máquinas, no solo para humanos.

**Cómo está cambiando el rol del developer**  
Múltiples panelistas señalaron que las herramientas de AI coding los hicieron volver a escribir código después de años sin hacerlo. El cambio clave: el costo de entrada a codebases desconocidas está bajando drásticamente. Ya no necesitás conocimiento profundo de un codebase para hacer un cambio significativo — podés describir la idea, pedirle al agente que implemente y mida, y revisar el resultado. Liz: esto está borrando los límites entre roles. PMs ahora pueden iterar en design files, managers pueden hacer queries a datos directamente, y todos vuelven a sentirse builders.

**Interfaces de voz**  
Próxima frontera de interfaces. El dashboard actual de Spark funciona para pocas tareas, pero probablemente no es la forma final. Las interfaces de voz fueron mencionadas como evolución natural. El desafío: diseñar algo que escale a muchas tareas de agente simultáneas sin volverse abrumador.

**Software a medida (bespoke software)**  
Jeff: como el costo de crear software está cayendo dramáticamente, los sistemas pueden construirse customizados para contextos específicos en lugar de generalizados para todos. Los agentes de larga duración pueden crear herramientas, visualizaciones, o aplicaciones completas adaptadas a las necesidades de un solo usuario.

#### Conceptos del panel

**Full-stack AI approach**  
Google construye IA a través de todo el stack: hardware (TPUs), modelos (Gemini), productos (Search, Spark), herramientas para developers (Antigravity SDK) e infraestructura cloud. Los agentes necesitan más que un buen modelo — necesitan inferencia rápida, herramientas confiables, integración en productos e infraestructura escalable.

**Human control**  
Los agentes pueden trabajar de forma independiente, pero los humanos siguen decidiendo qué se aprueba, envía, despliega o confía. Spark puede preparar un borrador de respuesta a un email importante, pero el usuario lo revisa antes de enviarlo.

**Agent orchestration**  
Coordinar múltiples agentes o subagentes para trabajar en distintas partes de una tarea compleja. Las tareas grandes se dividen entre agentes especializados en lugar de manejarse con un único asistente.

```
Agentic workflow:
Goal → Plan → Use tools → Execute steps → Check result → Adjust if needed → Final output

Async agent model:
Traditional chat:  Ask → Wait → Answer
Async agent:       Assign task → Agent works in background → Notification → Review result

Google agentic stack:
TPUs / Infrastructure
        ↓
Gemini 3.5 Flash
        ↓
Antigravity / Spark / Search
        ↓
Agents using tools
        ↓
User gets task done
```

#### Key takeaways

- El shift de chatbot a agente es el tema central de 2026: la IA pasa de responder a hacer.
- Gemini 3.5 Flash fue construido con agentic workflows como prioridad, no como afterthought.
- El trabajo asíncrono es el nuevo default: das una tarea, te vas, volvés a los resultados.
- Las herramientas que usan los agentes — no los modelos — serán el próximo cuello de botella.
- El contexto necesita ser machine-readable, no solo human-readable. Cómo escribís specs y documentación está cambiando.
- El rol del developer se mueve hacia diseño, revisión y orquestación — menos implementación manual, más criterio.
- Las interfaces de voz vienen como evolución natural de cómo los humanos interactúan con agentes.
- Los agentes de larga duración van a habilitar software a medida: cosas construidas a pedido, para vos, no para todos.

**La habilidad más importante del developer en 2026 (Jeff Dean):**  
Aprender a usar herramientas de coding y agentes para ser mucho más productivo y construir cosas increíbles.

> **Idea final:** La era agéntica no es sobre IA reemplazando developers — es sobre IA tomando la ejecución repetitiva para que los developers puedan dedicar su tiempo al diseño, el criterio y las cosas que realmente requieren un humano.

---

### 6.2 Supercharge your AI coding workflow with Chrome DevTools for agents

**Idea general:**  
Cómo usar Chrome DevTools e IA para mejorar el flujo de trabajo de desarrollo web. La novedad: combinar DevTools con agentes de IA para programar, debuggear y entender mejor lo que pasa en una app.

#### Idea central

```
Coding agent → DevTools for agents → Skills → MCP Server / CLI → Puppeteer → Chrome
```

DevTools habilita un **closed feedback loop** para agentes: el agente detecta errores → los inspecciona en DevTools → propone y ejecuta la solución → verifica el resultado.

Ejemplo: un coding agent recibe el prompt "please fix the app error when signing up" → usa DevTools for agents → detecta el error en runtime data → lo corrige.

La solución está en el **Runtime Data**. Los agentes habilitan un loop cerrado de retroalimentación que antes no existía.

#### Skills disponibles

- `chrome-devtools` — Troubleshooting general
- `chrome-devtools-cli` — Acceso desde CLI
- `a11y-debugging` — Debugging de accesibilidad
- `memory-leak-debugging` — Detección de memory leaks
- `debug-optimize-lcp` — Optimización de Largest Contentful Paint

#### Use cases

- Input automation
- Navigation automation
- Emulation
- Performance analysis
- Network inspection
- Debugging

#### Ejemplos prácticos

1. Auto fix complex UI flows
2. Validate one-off bugs
3. Scale your expertise

**Diferencia entre un prompt malo y uno bueno:**

```
❌ Bad:  "improve the performance"

✅ Good: "go to localhost, run a performance trace, and act on all findings"
```

Con un buen prompt, el agente tiene contexto concreto para actuar, no solo una dirección vaga.

#### Configuración

```
MCP Servers: Use chrome-devtools with --<option>
  --channel
  --experimental Screencast
  --category (Emulation / Performance / Network)
  --autoConnect   ← VITAL: conecta DevTools for agents a una instancia de Chrome corriendo
```

Para activar: `chrome://inspect` → habilitar remote debugging.

**Importante:** decidir cuidadosamente a qué le das acceso al agente.

#### Takeaways

- La IA no solo genera código — también puede debuggear y entender apps usando DevTools
- El closed feedback loop es la idea más importante: agente detecta error → DevTools → solución → verificación
- CLI permite persistir las acciones de DevTools del agente como scripts reutilizables
- Primera release estable de Chrome DevTools for agents

> **Idea clave:** La IA no solo sirve para generar código; también puede ayudar a entender, probar y corregir aplicaciones usando las mismas herramientas que ya conocés.

---

### 6.3 Build core skills to thrive as an AI-era developer

> ⚠️ **Esta charla aún no fue vista. Sección para completar después del evento.**

**De qué trata:**  
Qué habilidades necesita un developer en la era de la IA. La idea central no es que la IA reemplaza al programador, sino que cambia la forma de trabajar.

**Lo que se espera:**  
Un buen developer necesita saber usar herramientas de IA, pero también mantener los fundamentos: lógica, debugging, APIs, bases de datos, arquitectura, testing y revisión de código.

**Ideas que probablemente aparezcan (basadas en el consenso de la industria):**
- Los fundamentos siguen siendo críticos
- La IA genera código que parece correcto pero puede estar mal: necesitás criterio para revisarlo
- El developer que sabe leer y evaluar código generado por IA vale más que el que solo lo acepta
- Las habilidades de comunicación y diseño de sistemas van a pesar más que antes

**Qué anotar durante la charla:**
- Si mencionan un framework o metodología concreta
- Cualquier consejo dirigido a devs que recién empiezan
- Si hablan de code review con IA: muy aplicable a proyectos propios

**Ideas clave:**
- [ ] [Completar durante/después de la charla]
- [ ] [Completar durante/después de la charla]

**Herramientas mencionadas:**
- [Completar]

**Qué me llevo como junior:**
- [Completar]

> **Idea esperada:** La IA te potencia, pero solo si tenés criterio técnico para supervisarla.

---

### 6.4 Software engineering at the tipping point

> ⚠️ **Esta charla aún no fue vista. Sección para completar después del evento.**

**De qué trata:**  
Visión macro del momento de cambio que está viviendo la ingeniería de software. "Tipping point" = punto de quiebre. La IA está cambiando cómo se escribe código, cómo se revisa, cómo se hacen pruebas, cómo se diseñan sistemas y cómo trabajan los equipos.

**Cómo entrar a esta charla:**  
Es más reflexiva y menos técnica. No van a mostrar mucho código. Tu trabajo es pensar, no solo anotar herramientas.

**Preguntas para hacerte mientras la ves:**
- ¿Qué parte de mi trabajo como dev va a cambiar más?
- ¿Qué parte NO va a cambiar y sigue valiendo la pena dominar?
- ¿Cómo quiero posicionarme en los próximos 2–3 años?

**Qué anotar:**
- Si mencionan cambios en los equipos de desarrollo
- Si hablan de "vibe coding" o desarrollo completamente generado por IA — escuchar los matices
- Cualquier dato concreto sobre productividad o cambios en el mercado laboral

**Ideas clave:**
- [ ] [Completar durante/después de la charla]
- [ ] [Completar durante/después de la charla]

**Una frase o idea que resuene:**
- [Completar — para usar en LinkedIn o en conversaciones]

> **Idea esperada:** El trabajo del developer está cambiando fuerte: menos tareas repetitivas, más diseño, revisión, criterio y arquitectura.

---

### 6.5 Agent-first workflows from prompt to production

**Speakers:** Richard Seroter, Christina Lin, Denise Kwan  
**Tagline oficial:** *"Agentic coding unlocks unprecedented velocity, but speed means nothing if you hit a deployment wall."*

#### Idea general

La charla mostró cómo llevar el desarrollo con agentes desde una idea inicial hasta una aplicación funcionando en producción. El punto central: el desarrollo agent-first no se queda solo en pedirle código a una IA. La idea es integrar agentes en todo el ciclo de vida del software: desarrollo, debugging, testing, CI/CD, despliegue, monitoreo, optimización y remediación de errores.

**Un agente útil no es un chatbot que responde. Es una parte del sistema de desarrollo que puede actuar sobre código, infraestructura, datos y despliegues.**

#### Flujo completo: Prompt to Production

```
Definir objetivo del agente
        ↓
El agente construye la app/funcionalidad
        ↓
Conecta con herramientas del entorno
        ↓
Prueba el código
        ↓
Ejecuta CI (Cloud Build)
        ↓
Genera el build
        ↓
Deploya en Cloud Run
        ↓
Monitorea
        ↓
Si aparece error → Remediation Agent detecta y corrige
```

#### Enfoque agent-first en cada etapa

**Agent-first debugging**  
Los agentes se integran directamente en el entorno del developer para detectar errores, analizar logs, revisar fallos y entender qué está pasando en la aplicación. El developer ya no revisa solo.

**Agent-first optimization**  
Los agentes pueden mejorar rendimiento, detectar problemas de eficiencia y proponer ajustes continuos. No solo arreglan bugs — también optimizan costos y performance general.

**Agent-first remediation**  
Los agentes detectan fallas en producción, buscan la causa raíz y ayudan a corregir el problema. La idea: acercarse a sistemas self-healing donde un agente actúe como apoyo constante de mantenimiento.

#### Tipos de agentes

**CI Agent**  
Participa en el pipeline de integración continua. Revisa cambios, ejecuta builds, tests y validaciones antes de que algo avance hacia producción. Puede decidir el alcance del cambio (frontend / backend / seguridad) y ejecutar el pipeline correspondiente.

```
Pipeline CI Agent:
GitHub / Slack MSJ
        ↓
Cloud Run Service — CI Agent (Gemini ADK skills)
        ↓
Scope Decision: Frontend | Backend | Security
        ↓
Cloud Build
        ↓
Artifact Registry
        ↓
Result: GitHub PR update + Slack notifications + CD Agent via A2A
```

**CD Agent**  
Después del CI Agent. Evalúa si algo puede desplegarse, analiza riesgos y consulta contexto histórico antes de ejecutar el deploy. No despliega "a ciegas".

```
Pipeline CD Agent:
CI Agent
        ↓
Cloud Run Service — CD Agent (Gemini ADK skills)
        ↓
Decision Engine: Memory Lookup | Risk Scoring
```

**Remediation Agent**  
Agente dedicado 24/7 funcionando como SRE automatizado. Detecta fallas, investiga la causa raíz y ayuda a remediarlas. No solo detecta que algo falló — intenta encontrar por qué y corregirlo.

#### A2A — Agent to Agent

Los agentes no trabajan aislados: pueden comunicarse entre ellos. El CI Agent termina una validación y avisa al CD Agent. El CD Agent evalúa si se puede desplegar. Si hay un problema, puede intervenir el Remediation Agent. También se comunican con GitHub, Slack, Cloud Run, Cloud Build y Artifact Registry.

> A2A permite que varios agentes colaboren como si fueran un equipo automatizado.

#### Herramientas y tecnologías

| Herramienta | Para qué sirve |
|---|---|
| **Google Cloud MCP Servers** | Conectar agentes con herramientas reales de Google Cloud. Le dan "manos" al agente para interactuar con servicios reales. |
| **Cloud Run** | Lugar donde corren los agentes CI y CD como servicios desplegados y escalables. |
| **Cloud Build** | Ejecuta pipelines de build, tests y validaciones. El agente puede dispararlo. |
| **Artifact Registry** | Guarda artefactos del build (imágenes de contenedores, paquetes listos para deploy). |
| **GitHub + Slack** | Canales de interacción: el agente recibe eventos, actualiza PRs, manda notificaciones. |
| **Data Agent Kit** | Permite que un agente consulte datos, descubra schemas y use GenAI sobre datos reales del entorno. |

#### Demo: DinoQuest Insight

Demo usada para mostrar agentes analizando métricas de una app real: win rate, server logs, métricas generales. El objetivo era demostrar cómo un agente puede observar datos de producción, entender qué está pasando y proponer mejoras.

#### Takeaways

- Agentic coding es rápido, pero esa velocidad no sirve si el proyecto se tranca al llegar a producción
- CI/CD puede manejarse con agentes especializados conectados a herramientas reales
- A2A permite pipelines de agentes que colaboran: CI → CD → Remediation
- Las herramientas como MCP Servers son lo que convierte a un agente en algo útil en producción
- Human-in-the-loop sigue siendo esencial: el agente propone, el humano decide en los puntos críticos

> **Idea clave:** Un agente en producción no es solo un prompt: es un sistema capaz de razonar, usar herramientas, colaborar con otros agentes, ejecutar acciones y ser supervisado durante todo el ciclo de vida del software.

---

### 6.6 Build next-gen AI experiences with Google AI Studio and Google Antigravity

**Tagline:** *"Scaling vibe-coded prototypes into production requires a new class of tools."*

#### Idea general

Cómo pasar de un prototipo rápido hecho con IA a algo más serio y cercano a producción. La idea central:

- **Google AI Studio** → explorar y prototipar rápido
- **Google Antigravity** → transformar ese prototipo en un proyecto real con agentes, arquitectura, testing y deploy

```
Las reglas del desarrollo de software están siendo reescritas.
Ya no se trata solo de escribir código manualmente, sino de trabajar con agentes
que pueden planificar, implementar, probar, investigar y automatizar tareas.
```

#### Flujo principal

```
Idea inicial
        ↓
Exploración: Google AI Studio / Colab / Kaggle
        ↓
Desarrollo: Antigravity v2 | Antigravity CLI | Gemini API
        ↓
Deploy: Cloud Run | Gemini Enterprise Agent Platform
```

#### Google AI Studio

Presentado como el camino más rápido desde prompts hacia apps. Sirve para probar ideas, crear prototipos, usar modelos y agentes, conectar datos, generar apps iniciales, exportar código e integrarse con herramientas como Google Sheets.

**Casos de uso mostrados:**

- **Inventario con Google Sheets** — "Create a dashboard and allow integration with Google Sheets for inventory management." → AI Studio genera un dashboard conectado a una planilla con actualización en tiempo real. Deja de necesitar planillas básicas para empezar a tener apps conectadas a datos reales.
- **Marketing / Finding Clients** — Crear herramientas de marketing: go-to-market, optimización de anuncios, estrategia de crecimiento, búsqueda de clientes.
- **Data Analysis** — Agentes como Data Analyst para consultar, entender y transformar información.
- **Agents Focus Group** — Usar varios agentes con perfiles distintos para evaluar un producto o estrategia desde múltiples perspectivas simultáneas.

**Perfiles del Agents Focus Group:**  
Skeptical CDO, Visualist, UX Lead, Status Seeker, Busy Executive, Wellness Pro, Tech Adopter, Value Max, Trendseeker, Brand Loyalist.

En vez de pedirle opinión a una sola IA, se crean varios agentes con perspectivas diferentes. Cada uno analiza el producto desde su rol. Resultado: feedback multidimensional sobre una idea o producto.

> **Idea clave:** AI Studio no solo genera texto — puede ayudar a crear herramientas conectadas a datos reales y simular múltiples perspectivas de evaluación.

#### Google Antigravity 2.0 — Agent-first IDE

Antigravity se presentó como una **plataforma agent-first** para la nueva forma de construir software. No es solo un editor con autocompletado — es un entorno pensado para que los agentes sean parte central del desarrollo.

**Novedades principales:**

| Feature | Descripción |
|---|---|
| **Full-context export desde AI Studio** | Exportar el prototipo de AI Studio a Antigravity con todo el contexto. El agente no arranca "ciego". |
| **Build Mode** | El agente trabaja en modo construcción: planifica, edita archivos, crea features, ejecuta comandos. |
| **Subagents** | Agentes separados para tareas específicas. Cada uno con un objetivo claro, sin dispersarse. |
| **Projects** | Organización por proyectos. |
| **Permissions** | Control de qué puede hacer cada agente (terminal, archivos, navegador, confirmación antes de ejecutar). |
| **Worktree support** | Trabajar en ramas separadas sin romper el proyecto principal. |
| **Scheduled tasks** | Tareas programadas para que el agente ejecute después o de forma recurrente. |
| **Live voice transcription** | Transcripción en vivo para usar voz dentro del flujo de desarrollo. |
| **Slash commands** | `/goal`, `/grill-me`, `/schedule`, `/browser` |
| **Background tasks** | El agente puede ejecutar `npm run dev` en segundo plano mientras sigue trabajando. |
| **Browser testing** | Testing end-to-end: el agente abre la app, hace clicks, completa formularios, revisa errores visuales. |
| **Antigravity CLI** | Usar Antigravity desde la terminal. Persistir acciones como scripts. |

**Slash commands:**

| Comando | Uso posible |
|---|---|
| `/goal` | Definir el objetivo claro del agente antes de empezar |
| `/grill-me` | El agente cuestiona tu idea y te hace preguntas duras |
| `/schedule` | Programar una tarea para después |
| `/browser` | Activar capacidades del navegador |

**Subagents — ejemplo aplicado:**

```
En lugar de una sola conversación gigante:

Subagent 1 → Core Features Researcher
Subagent 2 → Ecosystem and Community Researcher
Subagent 3 → Premium Design
Subagent 4 → Animations Reviewer
Subagent 5 → Testing Agent
```

**Implementation Plan First:**  
Antes de tocar código, el agente hace un plan: qué archivos va a modificar, qué componentes va a crear, qué riesgos hay, qué pasos va a seguir, qué comandos va a ejecutar, cómo va a validar que funciona.

> Primero el agente piensa y planifica. Recién después implementa. Igual que trabajar con un dev senior.

**Artifacts:**  
Salidas o resultados generados por el agente que quedan visibles y separados de la conversación. Pueden ser archivos de código, planes de implementación, documentos, diseños, vistas previas, resultados de testing. No es solo texto en el chat — es algo que podés revisar como objeto separado.

**Permissions:**  
Podés configurar qué pueden hacer los agentes: acceso a terminal, modificación de archivos, acceso al navegador, confirmación antes de ejecutar comandos, comportamiento de seguridad, reglas del proyecto. Los agentes pueden tener poder, pero ese poder debe estar controlado.

**Design previews:**  
La herramienta puede mostrar previews o conceptos visuales de interfaz. Útil para explorar cómo se vería una UI antes de implementarla.

#### Takeaways

- AI Studio explora; Antigravity continúa con contexto completo
- Separar tareas en subagentes mejora la calidad y el control del resultado
- Implementation Plan First evita que el agente ejecute cosas sin haber pensado el problema
- El agente puede correr la app, probarla en navegador y detectar errores — no solo escribir código
- Las permissions son críticas: dar poder a un agente sin control es un problema

> **Idea clave:** AI Studio es para convertir ideas en prototipos rápido. Antigravity es para llevar esos prototipos a proyectos reales usando agentes que ayudan a planificar, escribir código, modificar varios archivos, probar y automatizar tareas.

---

## 7. Conceptos técnicos importantes

### Agentic AI

**Qué es:** IA que puede planificar, usar herramientas, tomar acciones y completar tareas multi-paso de forma autónoma — no solo responder a un único prompt.  
**Por qué importa:** Cambia lo que podés delegar a la IA. En vez de pedir una respuesta, le das un objetivo.  
**Cómo aplicarlo:** Un agente que organice partidos en FulboUY automáticamente. Un asistente de estudio para ORT que lea PDFs y genere resúmenes.

---

### Agentic Workflows

**Qué es:** Flujos de trabajo donde múltiples agentes o un agente con múltiples pasos colaboran para completar tareas. Cada paso puede involucrar tomar decisiones, llamar APIs, ejecutar herramientas.  
**Por qué importa:** Es el puente entre "el modelo me responde texto" y "el modelo hace el trabajo por mí". Multiplica la productividad.  
**Cómo aplicarlo:** Automatizar parte del testing en mis APIs. Generar documentación automáticamente desde el código.

---

### AI-Assisted Development

**Qué es:** Usar IA como compañero de programación. No reemplaza al developer, lo amplifica. Genera código, explica errores, sugiere refactors, escribe tests.  
**Por qué importa:** Como junior, esto nivela el campo: con IA puedo producir más rápido, cometer menos errores y aprender en el proceso.  
**Cómo aplicarlo:** Ya lo uso: Copilot + Claude en mis proyectos. Explorar Gemini Code Assist.

---

### Prompt to Production

**Qué es:** El flujo completo desde escribir un prompt o una idea hasta tener algo funcionando en producción. Incluye generación de código, testing, deploy y monitoreo, todo potenciado por IA.  
**Por qué importa:** Reduce el tiempo entre "tener una idea" y "tenerla funcionando". Para un junior con 4-6 horas/día, esto es enorme.  
**Cómo aplicarlo:** Iterar más rápido en FulboUY y GestorEventos.

---

### Human-in-the-Loop

**Qué es:** Diseño donde la IA ejecuta tareas pero hay puntos de control donde un humano revisa y aprueba antes de continuar.  
**Por qué importa:** Los agentes cometen errores. Human-in-the-loop es el mecanismo de seguridad. Especialmente importante en producción o con datos sensibles.  
**Cómo aplicarlo:** En cualquier agente que construya: siempre tener un paso de revisión humana antes de acciones irreversibles.

---

### MCP — Model Context Protocol

**Qué es:** Protocolo estándar que permite a los modelos de IA conectarse con herramientas externas (bases de datos, APIs, archivos, servicios) de forma estandarizada. Es como un "USB para IA": enchufás una herramienta y el modelo puede usarla.  
**Por qué importa:** Permite construir agentes que interactúan con sistemas del mundo real. Es la base técnica de los agentic workflows.  
**Cómo aplicarlo:** Un agente con MCP que conecte con mi SQL Server para responder preguntas sobre datos. Integrar MCP en FulboUY para automatizar notificaciones.

---

### Tool Use

**Qué es:** El mecanismo por el que los agentes llaman herramientas externas — APIs, databases, search engines, file systems — para completar tareas.  
**Por qué importa:** Los agentes son tan capaces como las herramientas que pueden usar. Herramientas lentas o mal diseñadas se convierten en el cuello de botella.  
**Cómo aplicarlo:** Entender que cuando uso la Gemini API con tool use, el modelo puede llamar funciones definidas por mí.

---

### Machine-Readable Context

**Qué es:** Estructurar documentos y especificaciones para que tanto humanos como modelos de IA puedan leerlos y actuar sobre ellos directamente.  
**Por qué importa:** Si tu contexto está escrito solo para humanos, un agente no puede tomarlo y ejecutarlo. El contexto estructurado multiplica la capacidad del agente.  
**Cómo aplicarlo:** Empezar a escribir mis READMEs, specs de features y comentarios de código de una forma que un modelo pueda entender y actuar.

---

### A2A — Agent to Agent

**Qué es:** Comunicación directa entre agentes. Un agente puede pasarle información o delegar trabajo a otro agente especializado.  
**Por qué importa:** Permite pipelines de agentes donde cada uno tiene una responsabilidad clara: CI Agent → CD Agent → Remediation Agent.  
**Cómo aplicarlo:** Al construir un sistema más complejo, pensar en dividir responsabilidades entre agentes en lugar de cargar todo sobre uno.

---

### Bespoke Software

**Qué es:** Software creado bajo demanda para una persona, contexto o tarea específica — en lugar de generalizado para todos.  
**Por qué importa:** A medida que el costo de crear software baja, cada usuario puede tener herramientas adaptadas exactamente a sus necesidades.  
**Cómo aplicarlo:** Pensar que mis proyectos personales pueden ser más especializados — no tienen que resolver el problema de todos, pueden resolver el mío muy bien.

---

### Developer Productivity

**Qué es:** El conjunto de prácticas, herramientas y hábitos que hacen que un developer produzca más valor en menos tiempo. Con IA, esto se multiplica.  
**Por qué importa:** Como estudiante con 4-6 horas/día, maximizar productividad es crítico. Cada hora cuenta.  
**Cómo aplicarlo:** Shortcuts en el IDE, snippets, templates, automatizar tareas repetitivas con scripts o IA.

---

### Cloud AI

**Qué es:** Infraestructura cloud optimizada para correr, servir y escalar modelos de IA. Incluye APIs de modelos, almacenamiento de vectores, pipelines de ML.  
**Por qué importa:** Para deployar cualquier app con IA necesito entender al menos lo básico de cloud AI. Google Cloud + Vertex AI es el stack de Google.  
**Cómo aplicarlo:** Explorar Google Cloud Free Tier. Deployar algún proyecto pequeño en Cloud Run.

---

### Modern Web Apps

**Qué es:** Apps web que usan las últimas features del navegador: rápidas, accesibles, instalables (PWA), bien optimizadas. Stack: HTML5 moderno, CSS Container Queries, View Transitions API, etc.  
**Por qué importa:** React está bien, pero hay cosas que hoy se pueden hacer con CSS/JS nativo sin frameworks.  
**Cómo aplicarlo:** Mejorar el frontend de FulboUY con features modernas del navegador.

---

## 8. Herramientas presentadas

| Herramienta | Qué es | ¿Cuándo aprenderla? | Mini proyecto posible |
|---|---|---|---|
| **Gemini API** | API para integrar el modelo Gemini en apps propias | **Ahora** — tiene tier gratuito | Integrar en GestorEventos para sugerencias inteligentes |
| **Google AI Studio** | Playground web para experimentar con Gemini | **Ahora** — gratuito y accesible | Prototipar un asistente de estudio antes de codificarlo |
| **Antigravity** | IDE agent-first para desarrollo con agentes | **Mediano plazo** — explorar después de I/O | Migrar un proyecto existente para usarlo |
| **Antigravity CLI** | Antigravity desde la terminal | **Mediano plazo** | Automatizar tareas de build o testing |
| **Chrome DevTools for agents** | DevTools integrado con agentes de IA | **Mediano plazo** — útil al trabajar con agentes web | Debuggear el flujo de un agente simple |
| **Firebase** | Backend-as-a-Service de Google | **Mediano plazo** — útil para proyectos rápidos | Versión simplificada de EdificioReservas con Firebase |
| **Gemini Spark** | Agente personal always-on en la Gemini App | **Ahora** — como usuario, probar la semana siguiente a I/O | Automatizar una tarea recurrente personal |
| **Google Cloud MCP Servers** | Conectar agentes con Google Cloud | **Después** — requiere base de cloud | Agente que interactúe con una DB en Cloud |
| **Data Agent Kit** | Agente para consultar datos y descubrir schemas | **Después** | Análisis de datos de mis proyectos |
| **Cloud Run** | Servicio para deployar contenedores en Google Cloud | **Mediano plazo** | Deployar ReservasEdificio API |
| **WebMCP** | Estándar para exponer herramientas web a agentes | **Después** — tecnología emergente | Exponer endpoints de FulboUY como herramientas para agentes |
| **Gemma** | Modelo open source de Google, corre localmente | **Después** — requiere más setup | Modelo local para análisis de código offline |

---

## 9. Ideas de proyectos

### Asistente de estudio con IA para ORT
App donde cargo apuntes o PDFs de materias y un agente con Gemini genera resúmenes, preguntas de repaso y explicaciones.

- **Stack:** React 18 + TailwindCSS, ASP.NET Core API, Gemini API, SQL Server
- **Dificultad:** Media
- **Valor CV/LinkedIn:** ⭐⭐⭐⭐ — combina IA + backend + frontend + caso de uso real y personal

---

### Chatbot para portfolio personal
Asistente que responda preguntas sobre mis proyectos, skills y experiencia usando información de mi CV. Un chatbot personalizado sobre quién soy como developer.

- **Stack:** React 18, Gemini API o Claude API, RAG básico con datos del CV
- **Dificultad:** Media
- **Valor CV/LinkedIn:** ⭐⭐⭐⭐⭐ — creativo, técnico y muy diferenciador en una entrevista

---

### Agente para GitHub — generador de changelogs
Agente que lea commits de un repositorio, resuma los cambios y genere un changelog automático.

- **Stack:** C# o Node.js, Gemini API, GitHub API
- **Dificultad:** Media
- **Valor CV/LinkedIn:** ⭐⭐⭐⭐ — agentes son el tema del momento; demuestra iniciativa técnica

---

### Mejora de FulboUY con IA
Agregar a FulboUY un feature de sugerencia inteligente de equipos o predicción de partidos basado en historial de jugadores, usando Gemini API.

- **Stack:** Stack actual: .NET 8 + React 18 + Gemini API integrada en el backend
- **Dificultad:** Media (construye sobre lo que ya existe)
- **Valor CV/LinkedIn:** ⭐⭐⭐⭐⭐ — mejora un proyecto existente con IA, concreto y demostrable

---

### Dashboard con APIs de Google
Dashboard personal que consuma 2-3 APIs públicas de Google (Maps para ubicaciones de canchas en FulboUY, Calendar para GestorEventos) y muestre datos relevantes.

- **Stack:** React 18, Google Maps API, Calendar API, ASP.NET Core como proxy
- **Dificultad:** Baja-Media
- **Valor CV/LinkedIn:** ⭐⭐⭐ — muestra integración con APIs reales y datos en tiempo real

---

### Agente de CI/CD simple
Un agente que monitoree un repositorio de GitHub, detecte si los tests fallan en un PR y proponga una corrección automática usando Gemini API.

- **Stack:** C# o Node.js, GitHub API, Gemini API, GitHub Actions
- **Dificultad:** Media-Alta
- **Valor CV/LinkedIn:** ⭐⭐⭐⭐⭐ — conecta directamente con lo visto en la charla 6.5, muy diferenciador

---

## 10. Roadmap post-evento

### Core stack — La base que no se negocia

| Skill | Por qué importa | Prioridad |
|---|---|---|
| **.NET / ASP.NET Core** | Stack principal de backend. Base de todo el trabajo actual. | 🔴 Alta |
| **React 18** | Frontend principal. Dominar hooks, estado global y performance. | 🔴 Alta |
| **SQL avanzado** | Queries complejos, optimización, índices. Necesario en cualquier trabajo real. | 🔴 Alta |
| **RESTful APIs** | Diseño correcto de endpoints, status codes, versionado. | 🟡 Media-Alta |
| **Git avanzado** | Branches, merge strategies, rebase, PRs. Trabajo en equipo lo requiere. | 🟡 Media-Alta |

Sin esto, la IA no me salva. Necesito entender lo que estoy construyendo para poder supervisarlo.

---

### AI layer — El diferenciador del developer moderno

| Skill | Por qué importa | Prioridad |
|---|---|---|
| **AI coding tools (Copilot/Gemini)** | Multiplica la productividad. Integrarlos de forma sistemática. | 🔴 Alta |
| **Prompt engineering** | Saber pedirle cosas correctamente a la IA marca una diferencia enorme. | 🟡 Media |
| **Gemini API** | API accesible con tier gratuito para integrar IA en proyectos propios. | 🟡 Media |
| **AI Agents básicos** | Entender cómo construir uno, aunque sea simple. El futuro del desarrollo. | 🟡 Media |
| **MCP** | Protocolo base para conectar modelos con herramientas. Emergente y valioso. | 🟢 Mediano plazo |

---

### Infra básica — Para que las cosas funcionen de verdad

| Skill | Por qué importa | Prioridad |
|---|---|---|
| **Docker** | Ya tengo base. Profundizar: volúmenes, redes, producción. | 🟡 Media |
| **CI/CD con GitHub Actions** | Automatizar builds, tests y deploy. Ya tengo base. | 🟡 Media |
| **Cloud Run básico** | Deployar un proyecto en Google Cloud. Visible en la charla 6.5. | 🟢 Mediano plazo |
| **Deploy real** | Llevar una app de dev a producción. Railway, Render, o Cloud Run. | 🟡 Media |

La diferencia entre una demo y un proyecto serio está en poder desplegarlo y mantenerlo.

---

## 11. Conclusión

Google I/O 2026 confirmó algo que ya se venía sintiendo: **el desarrollo de software está cambiando de forma estructural**, no solo en herramientas sino en la forma de pensar los proyectos.

La IA está pasando de ser un asistente de autocompletado a ser un colaborador activo en el ciclo de vida del software. Los agentes pueden planificar, ejecutar, testear, deployar y monitorear. Los developers que entiendan esto y sepan orquestar estas capacidades van a producir mucho más valor.

Pero hay algo que el evento dejó en claro repetidamente: **los fundamentos no desaparecen**. Saber diseñar una API REST, entender cómo funciona una base de datos relacional, saber estructurar código limpio y testeable, trabajar con Git en equipo — eso no lo reemplaza ninguna herramienta. La IA amplifica al developer que ya tiene bases sólidas.

**Mi takeaway de este evento:**  
No correr detrás de cada nueva herramienta. Elegir estratégicamente 1-2 que se conecten con mi stack actual (.NET, React, SQL) y construir algo concreto con ellas. Convertir lo aprendido en un proyecto del portfolio.

El aprendizaje no termina cuando termina el evento. Empieza ahí.

---

> 📅 *Google I/O 2026*  
> 👤 *Juan Francisco Constantín — Licenciatura en Sistemas, ORT University Uruguay*  
> 🔗 *linkedin.com/in/juan-constantin | github.com/Juandottt*
