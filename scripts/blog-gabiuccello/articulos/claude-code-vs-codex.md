---
{
  "slug": "claude-code-vs-codex",
  "par": "claude-code-vs-codex",
  "fecha": "2027-01-11",
  "orden": 1,
  "minutos": 7,
  "tema": "Construir con IA",
  "keyword": "claude code vs codex",
  "title": "Claude Code vs Codex: diferencias y cuál conviene usar",
  "h1": "Claude Code vs Codex: diferencias reales y cuál conviene usar",
  "pregunta": "¿Qué diferencias hay entre Claude Code y Codex?",
  "description": "Comparo Claude Code y Codex con sus documentaciones oficiales: dónde corren, qué planes los incluyen, cómo se configuran y por qué yo construyo con Claude.",
  "intro": "Si estás mirando Claude Code vs Codex para elegir uno, lo primero es que se parecen mucho: los dos leen tu proyecto, escriben código, corren comandos y prueban lo que hicieron. Cambia que uno vive en Claude y el otro en ChatGPT, qué planes los incluyen y cómo se configuran los controles automáticos. Yo uso Claude Code, y es por esos controles, pero Codex también sirve y hay casos en los que te conviene más.",
  "corto": [
    "Claude Code es de Anthropic y Codex es de OpenAI. Los dos construyen software a partir de pedidos en lenguaje común.",
    "Codex está disponible desde el plan gratis de ChatGPT, mientras que Claude Code necesita un plan pago de Claude o una cuenta de API.",
    "Los dos tienen hooks, que son comandos que corren solos en momentos fijos del trabajo del agente.",
    "Yo elijo Claude Code porque los controles que armé corren solos ahí, y con Codex algunos los tengo que activar a mano."
  ],
  "faq": [
    ["¿Cuál es mejor, Claude Code o Codex?", "Depende de dónde ya trabajás. Si tu equipo vive en ChatGPT, Codex te queda más a mano. Si querés que los controles corran solos sin revisarlos uno por uno, yo uso Claude Code. No conozco una comparación pública e independiente que alcance para declarar un ganador en todos los casos."],
    ["¿Puedo usar Claude Code gratis?", "No. A diciembre de 2026, la página de precios de Claude marca que el plan gratis no incluye Claude Code. Entra desde el plan Pro, o se puede usar con una cuenta de la consola de Anthropic pagando por uso."],
    ["¿Necesito saber programar para usar cualquiera de los dos?", "No, los dos se manejan con pedidos en lenguaje común. Lo que sí te conviene tener son reglas escritas que digan qué probar antes de entregar, qué no tocar y qué preguntar antes de actuar."],
    ["¿Lo que hago con uno me sirve para el otro?", "En buena parte sí. La documentación de Claude Code dice que puede leer un archivo AGENTS.md si tu proyecto ya tiene uno para otros agentes, en lugar de un CLAUDE.md. Y Codex lee AGENTS.md antes de trabajar, así que las mismas reglas escritas te sirven para los dos."]
  ],
  "cta": {
    "titulo": "Construí con Claude con los controles ya armados",
    "texto": "El Kit Construí con IA trae las reglas, los controles automáticos y la memoria de errores que uso yo para construir apps, webs y automatizaciones sin programar. Lo pagás una sola vez y sale USD 50.",
    "boton": "Ver el kit",
    "url": "/kit-construi-con-ia/?utm_source=blog&utm_medium=articulo&utm_campaign=claude-code-vs-codex"
  }
}
---
## Qué es cada uno

[Claude Code](https://code.claude.com/docs/en/overview) es la herramienta de Anthropic para construir software con Claude. Según su documentación, lee tu proyecto, edita archivos, corre comandos y se conecta con tus herramientas de desarrollo. Funciona en la terminal, en editores como VS Code y JetBrains, en la app de escritorio y en el navegador.

[Codex](https://learn.chatgpt.com/docs) es el equivalente de OpenAI, integrado a ChatGPT. Su documentación lo lista en la app de escritorio, la app móvil y la web de ChatGPT, además de la terminal (Codex CLI), una extensión para editores y Codex Cloud. La parte de terminal es [código abierto](https://github.com/openai/codex), con licencia Apache 2.0.

Si vas a construir sin programar, la experiencia es parecida en los dos. Le pedís algo en castellano y el agente arma un plan, escribe el código, lo prueba y te muestra qué cambió.

## Claude Code vs Codex: diferencias verificables

Armé la tabla solo con lo que dicen las páginas oficiales a diciembre de 2026. Dejé afuera la velocidad y la calidad del código porque no encontré una comparación pública e independiente que me alcance para afirmar algo así.

| | Claude Code | Codex |
|---|---|---|
| Empresa | Anthropic | OpenAI |
| Modelos | Claude | Modelos de OpenAI |
| Dónde corre | Terminal, VS Code, JetBrains, app de escritorio, web y app móvil | App de escritorio, app móvil y web de ChatGPT, CLI, extensión para editores y Codex Cloud |
| Plan gratis | No incluido | Incluido, para tareas rápidas |
| Planes pagos que lo incluyen | Pro, Max, Team y Enterprise | Go, Plus, Pro, Business, Enterprise y Edu |
| Uso con clave de API | Sí, con cuenta de la consola de Anthropic | Sí, en CLI, SDK y extensión, sin las funciones en la nube |
| Código abierto | No lo encontré indicado en su documentación | La CLI sí, licencia Apache 2.0 |
| Instrucciones del proyecto | CLAUDE.md (también puede leer AGENTS.md) | AGENTS.md |
| Hooks | Comandos, y también hooks que evalúan con un modelo | Comandos y herramientas MCP |

Los precios cambian seguido, así que mejor mirarlos en la fuente: [precios de Claude](https://claude.com/pricing) y [precios de Codex](https://learn.chatgpt.com/codex/pricing). A diciembre de 2026, Claude Pro y ChatGPT Plus cuestan USD 20 por mes cada uno, con pago mensual. ChatGPT tiene además un plan más barato, Go, así que fijate cuánto uso de Codex trae antes de elegirlo.

## Los hooks: la diferencia que a mí me importa

Un hook es un comando que corre solo en un momento fijo del trabajo del agente, por ejemplo antes de usar una herramienta, después de editar un archivo o antes de terminar. La [documentación de Claude Code](https://code.claude.com/docs/en/hooks-guide) dice que dan control determinístico. En criollo, esa acción pasa siempre, sin depender de que el modelo decida hacerla.

Si no programás, eso te cuida bastante. Yo los uso para que pruebe antes de entregar, para bloquear claves que podrían terminar en el código y para guardar una memoria de errores, así no los repite. Los cuento en [cómo crear una app con IA sin saber programar](/blog/crear-app-con-claude-sin-saber-programar/).

[Codex también tiene hooks](https://learn.chatgpt.com/codex/hooks), y vienen activados por defecto. Pero su documentación marca tres cosas: los hooks que no administra una organización tienen que revisarse y aprobarse antes de correr, los que evalúan con un modelo se leen pero no se ejecutan, y los propios hooks de herramientas se describen como una barrera útil, sin llegar a ser un límite completo. En mi configuración eso se traduce en que con Codex algunos controles los activo a mano y en Claude Code corren solos.

## Claude Code vs Codex: cuándo conviene cada uno

**Codex te conviene** si tu equipo ya paga ChatGPT y no querés sumar otra suscripción, o si querés probar sin pagar, porque el plan gratis lo incluye para tareas rápidas. También si te importa que la herramienta de terminal sea código abierto.

**Claude Code te conviene** si vas a armar reglas que se tienen que cumplir siempre y querés que los controles corran solos, sin acordarte de activarlos. Y si ya usás Claude para escribir o analizar, seguís con el mismo modelo para construir.

Elijas el que elijas, las reglas que escribas (qué probar, qué no tocar, cuándo preguntar) te sirven en los dos, y lo que construyas puede usar adentro el modelo que quieras.

## Por qué uso Claude Code

Con Claude Code opero Worker, la agencia que fundé, y construyo software sin escribir código a mano. Uno de esos proyectos es Worker Brain, el sistema donde vemos 45 cuentas de clientes en un solo lugar.

Me quedé con él porque los controles se cumplen sin que yo tenga que acordarme. Trabajando con clientes reales, el error que me preocupa es el que se escapa porque nadie corrió la prueba, y ningún benchmark me dice nada sobre eso.
