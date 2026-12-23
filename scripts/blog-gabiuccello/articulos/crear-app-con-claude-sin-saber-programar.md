---
{
  "slug": "crear-app-con-claude-sin-saber-programar",
  "par": "build-an-app-with-ai",
  "fecha": "2026-12-22",
  "orden": 3,
  "minutos": 7,
  "tema": "Construir con IA",
  "keyword": "crear una app con ia",
  "title": "Cómo crear una app con IA sin saber programar (con Claude)",
  "h1": "Cómo crear una app con IA sin saber programar",
  "description": "Qué necesitás, cómo pedirle las cosas a Claude y dónde se rompe. La guía que uso para construir apps, webs y automatizaciones sin escribir código.",
  "intro": "Sí, podés crear una app con IA sin saber programar. Yo lo hago con Claude: instalás la app de Claude, le contás qué querés que haga y Claude escribe el código, lo prueba y lo publica. Lo que ponés vos es el criterio: qué problema resuelve, para quién es y cómo te das cuenta de que funciona. Esta guía es el proceso que uso yo todos los días.",
  "corto": [
    "Necesitás Claude con plan Pro o superior, una cuenta gratis de GitHub y una compu con Mac o Windows.",
    "No escribís código: describís lo que querés como se lo contarías a una persona.",
    "El riesgo no es que Claude no sepa programar. Es que dé algo por terminado sin probarlo.",
    "Arrancá por una app chica que uses vos primero."
  ],
  "faq": [
    ["¿Necesito saber programar para crear una app con IA?", "No. Describís lo que querés en lenguaje común y Claude escribe el código. Lo que sí necesitás es saber qué problema querés resolver y revisar el resultado como lo revisaría un usuario: probar los botones, cargar datos reales y fijarte que haga lo que pediste."],
    ["¿Qué necesito para empezar?", "Claude con plan Pro o superior, la app de escritorio de Claude, una cuenta gratis de GitHub para guardar el código y una compu con Mac o Windows. Con eso alcanza para construir y publicar una primera app."],
    ["¿Se puede hacer con ChatGPT?", "Sí, con Codex, la herramienta de ChatGPT para construir. Los pedidos y las reglas son los mismos. En mi caso uso Claude porque los controles que armé corren solos ahí, y con Codex algunos se activan a mano."],
    ["¿Cuánto se tarda en tener algo andando?", "Depende del tamaño. El manual de marca, la home y la ficha de producto de una tienda los hice en una tarde. Una app con usuarios, pagos y datos lleva más vueltas de prueba y corrección."]
  ],
  "cta": {
    "titulo": "Code Framework: el sistema que uso para construir con Claude",
    "texto": "Las reglas, los controles y la memoria de este artículo, ya armados en un proyecto que instalás solo. Pago único de USD 50.",
    "boton": "Ver Code Framework",
    "url": "/framework/?utm_source=blog&utm_medium=articulo&utm_campaign=crear-app-con-claude"
  }
}
---
## Qué necesitás para crear una app con IA

La lista es corta y casi todo es gratis o ya lo tenés:

- **Claude con plan Pro o superior.** Los planes y precios vigentes están en la [página oficial de Claude](https://claude.com/pricing).
- **La app de escritorio de Claude**, para Mac o Windows. Se baja desde [claude.ai/download](https://claude.ai/download). Desde ahí trabajás sin abrir una terminal.
- **Una cuenta gratis de GitHub.** Es donde se guarda el código de tu app y el historial de cada cambio. Si algo se rompe, se vuelve a la versión anterior. La [guía oficial para crear la cuenta](https://docs.github.com/es/get-started/start-your-journey/creating-an-account-on-github) está en español.
- **Una idea chica y concreta.** "Una app para registrar mis gastos del mes" funciona mejor que "una app como Mercado Libre".

La herramienta que escribe y prueba el código es [Claude Code](https://docs.claude.com/en/docs/claude-code/overview). Lee los archivos de tu proyecto, los modifica, corre pruebas y te muestra el resultado.

## Paso a paso: crear una app con IA desde cero

### 1. Escribí el pedido como se lo contarías a una persona

No hace falta vocabulario técnico. El pedido con el que arrancó la app de mi libro fue este:

> Una app para el libro: 7 pasos, objetivos y un registro de 180 días.

Hoy esa app está en producción en [libro.gabiuccello.com](https://libro.gabiuccello.com). Lo que importa en el pedido es el qué y el para quién, no el cómo.

### 2. Pedile el plan antes de que construya

Antes de que escriba una línea, pedile que te cuente qué va a hacer: qué pantallas, qué datos guarda, dónde se publica. Es el momento más barato para corregir. Cambiar una idea en el plan cuesta un mensaje; cambiarla con la app hecha cuesta una tarde.

### 3. Que lo pruebe antes de mostrártelo

Este es el paso que separa una app que anda de una que parece que anda. En cada pedido, incluí cómo se prueba. Un ejemplo real de una tienda:

> Mostrá cuánto ahorra si lleva más unidades y probá que el carrito cobre ese precio.

Claude no solo agregó el descuento: lo probó en el checkout real y me mostró el resultado.

### 4. Publicala y usala vos primero

Una vez que funciona, Claude la publica y te da un link. Usala unos días antes de mostrarla. Los errores que encontrás vos en una semana son los que tus usuarios encontrarían el primer día.

## Dónde se rompe (y cómo lo evito)

Claude programa bien. Los problemas aparecen en tres lugares, y los tres se resuelven con reglas, no con saber programar:

| Problema | Qué pasa | La regla que lo evita |
|---|---|---|
| Da algo por terminado sin probar | Te dice "listo" y el botón no hace nada | Nada se da por terminado sin una prueba que lo muestre andando |
| Expone claves | Una contraseña de tu cuenta queda en el código publicado | Las claves nunca van en el código ni en el chat |
| Repite errores | Arregla algo y a la semana lo vuelve a romper | Cada error corregido queda anotado en una memoria que lee antes de trabajar |

Con reglas así, Claude también avisa cuando algo no cierra. Mientras cargaba las promos de una tienda, marcó por su cuenta que el descuento por transferencia se sumaba al descuento por cantidad: hasta 32% menos en el peor caso. Con ese aviso corrimos los números de todo el catálogo antes de abrir, en vez de enterarnos con la primera venta.

## Qué podés construir

Todo esto lo construí pidiéndoselo a Claude:

| Tipo | Ejemplo real |
|---|---|
| Web | Este sitio, gabiuccello.com |
| App | La app del libro, con objetivos y registro de 180 días |
| Automatización | La carga de una tienda en Tiendanube desde el navegador |
| Software interno | Worker Brain, el sistema que usa mi agencia para métricas, alertas y reportes |

El patrón se repite: un pedido escrito en castellano, un plan, una prueba y una publicación. Lo que cambia es el tamaño.

## Claude o ChatGPT para construir

Los dos sirven. Con ChatGPT se construye desde Codex, y los pedidos y las reglas son los mismos. Yo uso Claude porque ahí los controles corren solos: la prueba antes de entregar, el bloqueo de claves y la memoria de errores. Lo que construyas puede usar después ChatGPT, Gemini o el modelo que quieras adentro.

Si querés ver cómo uso Claude en el día a día de una agencia, lo conté en [cómo uso Claude Code para manejar una agencia de marketing](/blog/claude-code-agencia-de-marketing/). Y en [el blog](/blog/) están el resto de los procesos.
