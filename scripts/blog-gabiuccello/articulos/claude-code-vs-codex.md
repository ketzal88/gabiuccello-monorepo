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
  "description": "Comparo Claude Code y Codex con sus documentaciones oficiales: dónde corren, qué planes los incluyen, cómo se configuran y por qué yo construyo con Claude.",
  "intro": "En la comparación Claude Code vs Codex, los dos hacen lo mismo en lo esencial: son agentes que leen tu proyecto, escriben código, corren comandos y prueban lo que hicieron. Las diferencias están en el ecosistema (Claude o ChatGPT), los planes que los incluyen y cómo se configuran los controles automáticos. Yo uso Claude Code y te cuento por qué, sin decirte que Codex no sirve.",
  "corto": [
    "Claude Code es de Anthropic y Codex es de OpenAI; los dos son agentes que construyen software desde pedidos en lenguaje común.",
    "Codex está disponible desde el plan gratis de ChatGPT; Claude Code necesita un plan pago de Claude o una cuenta de API.",
    "Los dos tienen hooks: comandos que corren solos en momentos fijos del trabajo del agente.",
    "Yo elijo Claude Code porque los controles que armé corren solos ahí; con Codex algunos se activan a mano."
  ],
  "faq": [
    ["¿Cuál es mejor, Claude Code o Codex?", "Depende de dónde ya trabajás. Si tu equipo vive en ChatGPT, Codex te queda más a mano. Si querés que los controles corran solos sin revisarlos uno por uno, Claude Code es lo que uso yo. No conozco una comparación pública e independiente que alcance para declarar un ganador en todos los casos."],
    ["¿Puedo usar Claude Code gratis?", "No. A diciembre de 2026, la página de precios de Claude marca que el plan gratis no incluye Claude Code. Entra desde el plan Pro, o se puede usar con una cuenta de la consola de Anthropic pagando por uso."],
    ["¿Necesito saber programar para usar cualquiera de los dos?", "No. Los dos se manejan con pedidos en lenguaje común. Lo que sí necesitás son reglas escritas: qué probar antes de entregar, qué no tocar y qué preguntar antes de actuar."],
    ["¿Lo que hago con uno me sirve para el otro?", "En buena parte sí. La documentación de Claude Code dice que puede leer un archivo AGENTS.md si tu proyecto ya tiene uno para otros agentes, en lugar de un CLAUDE.md. Y Codex lee AGENTS.md antes de trabajar, así que las mismas reglas escritas sirven para los dos."]
  ],
  "cta": {
    "titulo": "Construí con Claude con los controles ya armados",
    "texto": "Code Framework trae las reglas, los controles automáticos y la memoria de errores que uso para construir apps, webs y automatizaciones sin programar. Pago único de USD 50.",
    "boton": "Ver Code Framework",
    "url": "/framework/?utm_source=blog&utm_medium=articulo&utm_campaign=claude-code-vs-codex"
  }
}
---
## Qué es cada uno

[Claude Code](https://code.claude.com/docs/en/overview) es la herramienta de Anthropic para construir software con Claude. Según su documentación, lee tu proyecto, edita archivos, corre comandos y se conecta con tus herramientas de desarrollo. Funciona en la terminal, en editores como VS Code y JetBrains, en la app de escritorio y en el navegador.

[Codex](https://learn.chatgpt.com/docs) es el equivalente de OpenAI, integrado a ChatGPT. Su documentación lo lista en la app de escritorio, la app móvil y la web de ChatGPT, además de la terminal (Codex CLI), una extensión para editores y Codex Cloud. La parte de terminal es [código abierto](https://github.com/openai/codex), con licencia Apache 2.0.

En lo que importa para alguien que construye sin programar, los dos hacen lo mismo: le pedís algo en castellano, el agente arma un plan, escribe el código, lo prueba y te muestra qué cambió.

## Claude Code vs Codex: diferencias verificables

Armé la tabla solo con lo que dicen las páginas oficiales a diciembre de 2026. No incluyo velocidad ni calidad del código: no encontré una comparación pública e independiente que me alcance para afirmar algo así.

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

Los precios cambian seguido, así que mejor mirarlos en la fuente: [precios de Claude](https://claude.com/pricing) y [precios de Codex](https://learn.chatgpt.com/codex/pricing). A diciembre de 2026, el plan de entrada que incluye cada herramienta (Pro en Claude, Plus en ChatGPT) cuesta USD 20 por mes con pago mensual en las dos.

## Los hooks: la diferencia que a mí me importa

Un hook es un comando que corre solo en un momento fijo del trabajo del agente: antes de usar una herramienta, después de editar un archivo, antes de terminar. La [documentación de Claude Code](https://code.claude.com/docs/en/hooks-guide) lo explica así: dan control determinístico, porque ciertas acciones pasan siempre en lugar de depender de que el modelo decida hacerlas.

Para alguien que no programa, eso es la red de seguridad. Mis controles son de este tipo: probar antes de entregar, bloquear claves para que no terminen en el código y guardar una memoria de errores para no repetirlos. Los cuento en [cómo crear una app con IA sin saber programar](/blog/crear-app-con-claude-sin-saber-programar/).

[Codex también tiene hooks](https://learn.chatgpt.com/codex/hooks), y vienen activados por defecto. Pero su documentación marca tres cosas: los hooks que no administra una organización tienen que revisarse y aprobarse antes de correr, los que evalúan con un modelo se leen pero no se ejecutan, y los propios hooks de herramientas se describen como una barrera útil, no como un límite completo. En la práctica, en mi configuración, con Codex algunos controles se activan a mano. En Claude Code corren solos.

## Claude Code vs Codex: cuándo conviene cada uno

**Conviene Codex si:**

- Tu equipo ya paga ChatGPT y no querés sumar otra suscripción.
- Querés probar sin pagar: el plan gratis lo incluye para tareas rápidas.
- Te importa que la herramienta de terminal sea código abierto.

**Conviene Claude Code si:**

- Querés que los controles corran solos, sin depender de activarlos.
- Ya usás Claude para escribir o analizar y querés el mismo modelo para construir.
- Vas a armar reglas que tienen que aplicarse siempre, no cuando el agente se acuerde.

Los dos sirven. Las reglas que escribís (qué probar, qué no tocar, cuándo preguntar) valen para cualquiera de los dos, y lo que construyas puede usar después el modelo que quieras adentro.

## Por qué uso Claude Code

Con Claude Code opero Worker, la agencia que fundé, y construyo software sin escribir código a mano: entre otros, Worker Brain, el sistema donde vemos 45 cuentas de clientes en un solo lugar. Lo que me hizo quedarme no fue un benchmark. Fue que los controles se cumplen sin que yo tenga que acordarme. Cuando trabajás con clientes reales, el error que importa es el que se escapó porque nadie corrió la prueba.
