# Google I/O 2026 — Apuntes personales

**Autor:** Juan Francisco Constantín — Licenciatura en Sistemas, ORT University Uruguay  
**Evento:** Google I/O 2026 — mayo 2026

---

## Qué es Google I/O

Google I/O es la conferencia anual de desarrolladores de Google. La tomo como una señal técnica de hacia dónde Google está empujando su stack para developers, ingenieros y estudiantes. Se presentan novedades de Android, Web, Cloud, IA y herramientas de desarrollo, y funciona como una buena brújula para entender tendencias de los próximos 12-18 meses.

## Por qué lo seguí

Como estudiante de sistemas trabajando en proyectos propios con .NET y React, quería entender cómo la IA está cambiando la forma de construir software. No para aprender todo de golpe, sino para orientar mi aprendizaje con señales reales de la industria.

## Charlas que prioricé

- **Google Keynote** — anuncios generales: Gemini 3.5 Flash, Gemini Spark, AI Search
- **Developer Keynote** — novedades técnicas: Antigravity 2.0, WebMCP, Chrome DevTools for agents
- **Defining the agentic AI era** — panel con líderes de Google sobre qué significa este cambio
- **Supercharge your AI coding workflow with Chrome DevTools for agents** — debugging con agentes
- **Agent-first workflows from prompt to production** — CI/CD con agentes en Google Cloud
- **Build next-gen AI experiences with Google AI Studio and Antigravity** — de prototipo a producción

## Ideas principales que me llevé

La IA está pasando de responder preguntas a ejecutar tareas. Google lo resumió como el paso de "prompts a acción": agentes que pueden planificar, usar herramientas, modificar código, probar apps y deployar. Eso cambia cómo se construye software, pero no reemplaza los fundamentos: entender arquitectura, SQL, testing y code review se vuelve más valioso porque es el criterio con el que supervisás lo que genera la IA.

El shift central del evento: de chatbot a agente. De interacción sincrónica a trabajo asíncrono. De escribir código manualmente a orquestar sistemas que lo generan, prueban y despliegan.

También me quedó claro que muchas novedades están en distintos estados de madurez: Gemini 3.5 Flash, Antigravity 2.0 preview y el nuevo AI Mode de Search ya fueron anunciados oficialmente; otras funciones, como Information Agents, Gemini Spark o varios flujos de agentes, están en rollout limitado, beta o "coming this summer". Para este recap prioricé fuentes oficiales y separé las ideas confirmadas de las lecturas externas.

## Conceptos que quiero seguir estudiando

- **Gemini API** — tier gratuito, accesible para proyectos propios
- **MCP (Model Context Protocol)** — estándar para conectar modelos con herramientas externas
- **Agentic workflows** — cómo diseñar flujos donde los agentes hacen trabajo real
- **Cloud Run** — deploy de contenedores en Google Cloud
- **Prompt engineering** — cómo pedirle cosas correctamente a la IA

## Próximos pasos

1. Explorar Google AI Studio con la Gemini API (gratuita)
2. Integrar Gemini en algún proyecto existente (FulboUY o GestorEventos)
3. Estudiar MCP y hacer un prototipo simple de agente
4. Probar un flujo chico de "agent-first": plan, implementación, test y revisión humana

## Fuentes principales

- [100 things we announced at Google I/O 2026](https://blog.google/innovation-and-ai/technology/ai/google-io-2026-all-our-announcements/)
- [Building the agentic future: Developer highlights from I/O 2026](https://blog.google/innovation-and-ai/technology/developers-tools/google-io-2026-developer-highlights/)
- [A new era for AI Search](https://blog.google/products-and-platforms/products/search/search-io-2026/)
- [Everything new in our Google AI subscriptions, fresh from I/O 2026](https://blog.google/products-and-platforms/products/google-one/google-ai-subscriptions/)
- [Transitioning Gemini CLI to Antigravity CLI](https://developers.googleblog.com/en/an-important-update-transitioning-gemini-cli-to-antigravity-cli/)
- [Agent-first workflows from prompt to production](https://io.google/2026/explore/technical-session-46)

---

## Estructura de este repo

```
docs/
├── conceptos-clave.md    ← Gemini, MCP, Agentic AI, y más
├── charlas-vistas.md     ← Resumen de cada charla
└── herramientas.md       ← Herramientas presentadas y cuándo aprenderlas
resources/
└── links.md              ← Links útiles
```

---

> Los fundamentos no desaparecen con la IA. La amplificación solo funciona si ya tenés una base sólida.
