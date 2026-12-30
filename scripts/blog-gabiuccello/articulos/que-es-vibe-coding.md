---
{
  "slug": "que-es-vibe-coding",
  "par": "what-is-vibe-coding",
  "fecha": "2026-12-21", "modificado": "2026-12-30", "banner": "pedidos",
  "orden": 1,
  "minutos": 6,
  "tema": "Construir con IA",
  "keyword": "vibe coding",
  "title": "Qué es vibe coding y cómo empezar sin saber programar",
  "h1": "Qué es vibe coding y cómo empezar sin saber programar",
  "pregunta": "¿Qué es vibe coding?",
  "description": "Qué es vibe coding, de dónde sale el término, cómo lo hago con Claude y las tres reglas que uso para que lo que construyo no se rompa al primer uso.",
  "intro": "Vibe coding es construir software pidiéndole a una IA lo que querés, en lenguaje común, y aceptar el código que escribe sin leerlo línea por línea. Vos mirás si anda y, si no anda, se lo decís. Yo construyo casi todo así, con Claude, y por eso además de contarte de dónde sale el término te muestro cómo lo hago y qué reglas le tuve que poner para que las cosas no se rompan al primer uso.",
  "corto": [
    "En el vibe coding vos describís lo que querés, la IA escribe el código y lo que juzgás es si el resultado funciona.",
    "El término lo usó Andrej Karpathy en un posteo del 2 de febrero de 2025, y lo pensaba para proyectos de fin de semana.",
    "Los problemas se repiten bastante: da cosas por terminadas sin probarlas, deja claves a la vista y vuelve a cometer errores que ya había corregido.",
    "Para evitarlos no hace falta aprender a programar, pero sí dejarle reglas escritas que cumpla en cada pedido."
  ],
  "faq": [
    ["¿Vibe coding es lo mismo que programar con IA?", "No del todo. Un programador que usa IA lee cada cambio antes de aceptarlo. En el vibe coding el código no lo revisás: te fijás si lo construido hace lo que pediste y, si no, se lo explicás con tus palabras."],
    ["¿Necesito saber programar para hacer vibe coding?", "No. Lo que necesitás es poder explicar qué querés y para quién. Saber programar te ayuda a entender qué pasa por detrás, pero las reglas que evitan los errores graves se escriben en lenguaje común."],
    ["¿Sirve para algo serio o solo para pruebas?", "Karpathy lo planteó para proyectos descartables de fin de semana. Yo le agregué reglas de prueba, de claves y de memoria de errores, y así lo uso para software que se usa todos los días, como este sitio, la app de mi libro y el sistema interno de mi agencia."],
    ["¿Qué herramienta conviene usar?", "Yo uso Claude Code desde la app de escritorio de Claude, que necesita un plan pago. Si ya tenés ChatGPT, podés hacer lo mismo desde Codex, con los mismos pedidos y las mismas reglas."]
  ],
  "cta": {
    "titulo": "¿Querés hacer vibe coding con reglas?",
    "texto": "El Kit Construí con IA ya trae escritas las reglas que cuento acá, así Claude prueba antes de entregarte algo, no sube tus claves y no repite errores que ya corrigió. Cuesta USD 50 y se paga una sola vez.",
    "boton": "Ver el kit",
    "url": "/kit-construi-con-ia/?utm_source=blog&utm_medium=articulo&utm_campaign=que-es-vibe-coding"
  }
}
---
## Qué es vibe coding, en una definición

Vibe coding es una forma de construir software en la que vos describís lo que querés y una IA escribe el código. No lo leés ni lo corregís a mano. Lo probás y, si algo no funciona, se lo contás con tus palabras para que lo arregle.

Un programador que se ayuda con IA trabaja distinto, porque lee cada cambio antes de aceptarlo. Acá lo único que mirás es si el botón hace lo que tiene que hacer. Por eso le abrió la puerta a gente que nunca programó: si podés explicar una idea, podés empezar a construirla.

## De dónde sale el término vibe coding

El término lo puso en circulación Andrej Karpathy, investigador de inteligencia artificial, en [un posteo en X del 2 de febrero de 2025](https://x.com/karpathy/status/1886192184808149383). Contaba que le hablaba al modelo por voz, aceptaba todos los cambios sin leer las diferencias y pegaba los mensajes de error sin comentario. Cuando algo no se arreglaba, lo esquivaba o pedía cambios al azar hasta que el problema desaparecía.

El mismo posteo traía una advertencia que se citó mucho menos. Karpathy decía que eso estaba bien para proyectos descartables de fin de semana ("throwaway weekend projects"), y no lo presentaba como la manera de construir algo que otros van a usar todos los días.

A mí esa advertencia es la parte que más me importa. La idea sigue siendo la misma que en aquel posteo, pero hoy hay mejores herramientas para que lo que construís así aguante.

## Cómo hago vibe coding con Claude

Hoy construyo casi todo con [Claude Code](https://code.claude.com/docs/en/overview), la versión de Claude que trabaja sobre los archivos de tu proyecto: los lee, los modifica, corre comandos y prueba lo que hizo. Se usa desde la app de escritorio de Claude, sin abrir una terminal. Lo hago en cuatro pasos.

### 1. Un pedido escrito como se lo contarías a una persona

La app de mi libro arrancó con esto:

> Una app para el libro: 7 pasos, objetivos y un registro de 180 días.

Hoy está en producción en [libro.gabiuccello.com](https://libro.gabiuccello.com). Si te fijás, el pedido dice qué quiero y para qué, y el cómo se lo dejé a Claude.

### 2. El plan antes del código

Antes de que escriba nada, le pido que me cuente qué va a hacer: qué pantallas, qué datos guarda, dónde se publica. Si una idea está mal y la agarro en el plan, la corrijo con un mensaje. Si la agarro con todo armado, se me va una tarde.

### 3. La prueba como parte del pedido

En cada pedido digo cómo se comprueba que anda. Este es uno real, de una tienda:

> Mostrá cuánto ahorra si lleva más unidades y probá que el carrito cobre ese precio.

### 4. Usarlo vos antes que nadie

Cuando funciona, lo uso unos días antes de mostrarlo. Lo que encuentro yo en una semana es lo que un usuario encontraría el primer día.

## Dónde se rompe el vibe coding

Si lo hacés tal como lo contaba Karpathy, tarde o temprano te vas a cruzar con alguno de estos problemas:

| Problema | Qué pasa |
|---|---|
| "Listo" sin probar | La IA da algo por terminado y el botón no hace nada |
| Claves expuestas | Una contraseña de una cuenta queda en el código publicado |
| Errores que vuelven | Se arregla algo y a la semana se rompe de nuevo, porque nadie anotó por qué falló |
| Código que nadie entiende | El proyecto crece hasta que cualquier cambio rompe otra cosa |

Aprender a programar en un fin de semana no te salva de ninguno. Lo que a mí me funcionó fue escribirle reglas que cumpla siempre.

## Las reglas que le pongo a Claude

Antes de fundar Worker fui programador senior en JavaScript, y aun así no reviso cada línea que escribe Claude. Le dejo reglas en lenguaje común, que se aplican en cada pedido:

1. **Nada se da por terminado sin una prueba.** Claude tiene que mostrarme lo que construyó andando y, si no puede probarlo, me lo tiene que decir.
2. **Las claves no van en el código ni en el chat.** Las contraseñas y los accesos viven aparte, y antes de publicar se controla que no se haya colado ninguna.
3. **Cada error corregido queda en memoria.** Claude la lee antes de trabajar, así no vuelve a cometer un error que ya se arregló.

Con las reglas puestas, Claude también frena cuando algo no cierra. Cargando las promociones de una tienda me marcó, sin que se lo pidiera, que dos descuentos se sumaban y que en el peor caso daban hasta 32% menos. Lo vimos antes de abrir y no con la primera venta.

Esas tres reglas son la base del [Kit Construí con IA](/kit-construi-con-ia/?utm_source=blog&utm_medium=articulo&utm_campaign=que-es-vibe-coding&utm_content=mencion), el sistema que uso para construir los proyectos de la agencia, como Worker Brain. Si querés el paso a paso para arrancar, está en [cómo crear una app con IA sin saber programar](/blog/crear-app-con-claude-sin-saber-programar/). Y si te interesa más cómo lo uso para operar Worker, lo cuento en [cómo uso Claude Code para manejar una agencia de marketing](/blog/claude-code-agencia-de-marketing/).

## Qué necesitás para empezar con vibe coding

Necesitás **Claude con plan Pro o superior**, porque Claude Code no está en el plan gratis (los planes vigentes están en la [página oficial de precios de Claude](https://claude.com/pricing)), y **la app de escritorio de Claude**, que hay para Mac y para Windows. Sumale **una cuenta gratis de GitHub**, que guarda el historial de cada cambio y te deja volver atrás si algo se rompe.

Lo otro que necesitás es **una idea chica**. "Una app para anotar los gastos del mes" funciona para empezar; "un Mercado Libre", no.

Si te cuesta escribir el primer pedido, el [generador de prompts](/herramientas/generador-de-prompts/) te ayuda a ordenarlo.
