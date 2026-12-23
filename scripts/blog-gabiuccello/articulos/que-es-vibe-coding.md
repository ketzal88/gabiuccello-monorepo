---
{
  "slug": "que-es-vibe-coding",
  "par": "what-is-vibe-coding",
  "fecha": "2026-12-21",
  "orden": 1,
  "minutos": 6,
  "tema": "Construir con IA",
  "keyword": "vibe coding",
  "title": "Qué es vibe coding y cómo empezar sin saber programar",
  "h1": "Qué es vibe coding y cómo empezar sin saber programar",
  "description": "Qué es vibe coding, de dónde sale el término, cómo lo hago con Claude y las tres reglas que uso para que lo que construyo no se rompa al primer uso.",
  "intro": "Vibe coding es construir software pidiéndole a una IA lo que querés en lenguaje común y aceptando el código que escribe sin leerlo línea por línea. Lo que importa pasa a ser si el resultado funciona, no cómo está escrito. Te cuento de dónde sale el término, cómo lo hago con Claude y qué reglas le puse para que lo que construyo aguante.",
  "corto": [
    "Vibe coding es describir lo que querés y dejar que la IA escriba el código, juzgando el resultado y no las líneas.",
    "El término lo usó Andrej Karpathy en un posteo del 2 de febrero de 2025, pensado para proyectos de fin de semana.",
    "Se rompe en lugares previsibles: da cosas por terminadas sin probar, expone claves y repite errores.",
    "Esos problemas se resuelven con reglas que la IA cumple en cada pedido, no aprendiendo a programar."
  ],
  "faq": [
    ["¿Vibe coding es lo mismo que programar con IA?", "No del todo. Un programador que usa IA lee cada cambio antes de aceptarlo. En el vibe coding no revisás el código: mirás si lo construido hace lo que pediste y, si no, lo decís con tus palabras."],
    ["¿Necesito saber programar para hacer vibe coding?", "No. Necesitás saber explicar qué querés y para quién. Saber programar ayuda a entender qué pasa por detrás, pero las reglas que evitan los errores graves se escriben en lenguaje común."],
    ["¿Sirve para algo serio o solo para pruebas?", "Karpathy lo planteó para proyectos descartables de fin de semana. Con reglas de prueba, claves y memoria de errores, yo lo uso para software que se usa todos los días: este sitio, la app de mi libro y el sistema interno de mi agencia."],
    ["¿Qué herramienta conviene usar?", "Yo uso Claude Code desde la app de escritorio de Claude, que necesita un plan pago. Con ChatGPT se puede hacer lo mismo desde Codex; los pedidos y las reglas son iguales."]
  ],
  "cta": {
    "titulo": "¿Querés hacer vibe coding con reglas?",
    "texto": "Code Framework trae las reglas armadas: Claude prueba antes de entregar, no sube tus claves y no repite errores ya corregidos. USD 50, pago único.",
    "boton": "Ver Code Framework",
    "url": "/framework/?utm_source=blog&utm_medium=articulo&utm_campaign=que-es-vibe-coding"
  }
}
---
## Qué es vibe coding, en una definición

Vibe coding es una forma de construir software en la que vos describís lo que querés y una IA escribe el código. No lo leés ni lo corregís a mano: mirás si funciona y, si no, se lo decís con tus palabras.

La diferencia con programar con ayuda de una IA está en quién revisa. Un programador que usa IA lee cada cambio antes de aceptarlo. En el vibe coding, el criterio es el resultado: el botón hace lo que tiene que hacer o no lo hace.

Por eso abrió la puerta a gente que nunca programó. Si podés explicar una idea, podés empezar a construirla.

## De dónde sale el término vibe coding

El término lo puso en circulación Andrej Karpathy, investigador de inteligencia artificial, en [un posteo en X del 2 de febrero de 2025](https://x.com/karpathy/status/1886192184808149383). Ahí describía una forma nueva de programar: le hablaba al modelo por voz, aceptaba todos los cambios sin leer las diferencias, pegaba los mensajes de error sin comentario y, cuando algo no se arreglaba, lo esquivaba o pedía cambios al azar hasta que el problema desaparecía.

El mismo posteo traía una advertencia que se citó mucho menos: Karpathy decía que eso estaba bien para proyectos descartables de fin de semana ("throwaway weekend projects"). No lo presentaba como la manera de construir algo que otros van a usar todos los días.

Esa advertencia es la parte que más me importa. Lo que cambió desde entonces no es la idea, son las herramientas para que lo construido así aguante.

## Cómo hago vibe coding con Claude

Hoy construyo casi todo con [Claude Code](https://code.claude.com/docs/en/overview), la versión de Claude que trabaja sobre los archivos de tu proyecto: los lee, los modifica, corre comandos y prueba lo que hizo. Se usa desde la app de escritorio de Claude, sin abrir una terminal. El proceso tiene cuatro pasos.

### 1. Un pedido escrito como se lo contarías a una persona

La app de mi libro arrancó con esto:

> Una app para el libro: 7 pasos, objetivos y un registro de 180 días.

Hoy está en producción en [libro.gabiuccello.com](https://libro.gabiuccello.com). El pedido dice qué y para quién. El cómo lo resuelve Claude.

### 2. El plan antes del código

Antes de que escriba nada, le pido que me cuente qué va a hacer: qué pantallas, qué datos guarda, dónde se publica. Corregir una idea en el plan cuesta un mensaje. Corregirla con todo armado cuesta una tarde.

### 3. La prueba como parte del pedido

En cada pedido digo cómo se comprueba que anda. Un ejemplo real de una tienda:

> Mostrá cuánto ahorra si lleva más unidades y probá que el carrito cobre ese precio.

### 4. Usarlo vos antes que nadie

Cuando funciona, lo uso unos días antes de mostrarlo. Lo que encuentro yo en una semana es lo que un usuario encontraría el primer día.

## Dónde se rompe el vibe coding

Hecho al pie de la letra, el vibe coding falla en lugares previsibles:

| Problema | Qué pasa |
|---|---|
| "Listo" sin probar | La IA da algo por terminado y el botón no hace nada |
| Claves expuestas | Una contraseña de una cuenta queda en el código publicado |
| Errores que vuelven | Se arregla algo y a la semana se rompe de nuevo, porque nadie anotó por qué falló |
| Código que nadie entiende | El proyecto crece hasta que cualquier cambio rompe otra cosa |

Ninguno de estos problemas se resuelve aprendiendo a programar en un fin de semana. Se resuelven con reglas que la IA cumple siempre.

## Las reglas que le pongo a Claude

Fui programador senior en JavaScript antes de fundar Worker, y aun así no reviso cada línea que escribe Claude. Lo que hago es ponerle reglas, escritas en lenguaje común, que se aplican en cada pedido:

1. **Nada se da por terminado sin una prueba.** Claude tiene que mostrar lo construido andando. Si no puede probarlo, lo dice.
2. **Las claves no van en el código ni en el chat.** Contraseñas y accesos viven aparte, y antes de publicar se controla que no se haya colado ninguna.
3. **Cada error corregido queda en memoria.** Claude la lee antes de trabajar, así no repite un error que ya se arregló.

Con esas reglas, Claude además frena cuando algo no cierra. Cargando las promociones de una tienda, marcó por su cuenta que dos descuentos se sumaban: hasta 32% menos en el peor caso. Lo vimos antes de abrir, no con la primera venta.

Esas tres reglas son la base de Code Framework, el sistema que uso para construir los proyectos de la agencia, como Worker Brain. El paso a paso completo para arrancar está en [cómo crear una app con IA sin saber programar](/blog/crear-app-con-claude-sin-saber-programar/), y cómo uso lo mismo para operar Worker está en [cómo uso Claude Code para manejar una agencia de marketing](/blog/claude-code-agencia-de-marketing/).

## Qué necesitás para empezar con vibe coding

- **Claude con plan Pro o superior.** Claude Code no está en el plan gratis. Los planes vigentes están en la [página oficial de precios de Claude](https://claude.com/pricing).
- **La app de escritorio de Claude**, para Mac o Windows.
- **Una cuenta gratis de GitHub**, para guardar el historial de cada cambio y volver atrás si algo se rompe.
- **Una idea chica.** "Una app para anotar los gastos del mes" funciona. "Un Mercado Libre" no.

Si te cuesta escribir el primer pedido, el [generador de prompts](/herramientas/generador-de-prompts/) te ayuda a ordenarlo.
