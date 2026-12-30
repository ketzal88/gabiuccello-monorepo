---
{
  "slug": "crear-app-con-claude-sin-saber-programar",
  "par": "build-an-app-with-ai",
  "fecha": "2026-12-22", "modificado": "2026-12-30", "banner": "pedidos",
  "orden": 3,
  "minutos": 7,
  "tema": "Construir con IA",
  "keyword": "crear una app con ia",
  "title": "Cómo crear una app con IA sin saber programar (con Claude)",
  "h1": "Cómo crear una app con IA sin saber programar",
  "pregunta": "¿Cómo crear una app con IA sin saber programar?",
  "description": "Qué necesitás, cómo pedirle las cosas a Claude y dónde se rompe. La guía que uso para construir apps, webs y automatizaciones sin escribir código.",
  "intro": "Sí, podés crear una app con IA sin saber programar. Instalás la app de Claude, le contás qué querés que haga, y Claude escribe el código, lo prueba y lo publica. A vos te queda la parte que él no puede adivinar: qué problema resuelve la app, para quién es y cómo te vas a dar cuenta de que funciona. Yo trabajo así todos los días y este es el proceso que sigo.",
  "corto": [
    "Para empezar necesitás Claude con plan Pro o superior, una cuenta gratis de GitHub y una compu con Mac o Windows.",
    "El código lo escribe Claude. Vos le describís lo que querés como se lo contarías a una persona.",
    "Claude programa bien, pero a veces da algo por terminado sin haberlo probado, y de eso te tenés que cuidar.",
    "Arrancá por una app chica que vayas a usar vos."
  ],
  "faq": [
    ["¿Necesito saber programar para crear una app con IA?", "No. Describís lo que querés en lenguaje común y Claude escribe el código. Lo que sí te toca es saber qué problema querés resolver y revisar el resultado como lo haría un usuario, o sea probar los botones, cargar datos reales y fijarte que haga lo que pediste."],
    ["¿Qué necesito para empezar?", "Claude con plan Pro o superior, la app de escritorio de Claude, una cuenta gratis de GitHub para guardar el código y una compu con Mac o Windows. Con eso alcanza para construir y publicar una primera app."],
    ["¿Se puede hacer con ChatGPT?", "Sí, con Codex, la herramienta de ChatGPT para construir, y los pedidos y las reglas son los mismos. Yo uso Claude porque los controles que armé corren solos ahí, mientras que con Codex algunos los tengo que activar a mano."],
    ["¿Cuánto se tarda en tener algo andando?", "Depende del tamaño. El manual de marca, la home y la ficha de producto de una tienda los hice en una tarde. Una app con usuarios, pagos y datos lleva más vueltas de prueba y corrección."]
  ],
  "cta": {
    "titulo": "Kit Construí con IA: el sistema que uso para construir con Claude",
    "texto": "Es un proyecto que instalás solo y que ya trae armadas las reglas, los controles y la memoria de errores que cuento en este artículo. Es un pago único de USD 50.",
    "boton": "Ver el kit",
    "url": "/kit-construi-con-ia/?utm_source=blog&utm_medium=articulo&utm_campaign=crear-app-con-claude"
  }
}
---
## Qué necesitás para crear una app con IA

Es poco, y salvo el plan de Claude casi todo es gratis o ya lo tenés:

- **Claude con plan Pro o superior.** Los planes y precios vigentes están en la [página oficial de Claude](https://claude.com/pricing).
- **La app de escritorio de Claude**, para Mac o Windows. Se baja desde [claude.ai/download](https://claude.ai/download) y te permite trabajar sin abrir una terminal.
- **Una cuenta gratis de GitHub.** Ahí se guarda el código de tu app con el historial de cada cambio, así que si algo se rompe podés volver a la versión anterior. La [guía oficial para crear la cuenta](https://docs.github.com/es/get-started/start-your-journey/creating-an-account-on-github) está en español.
- **Una idea chica y concreta.** "Una app para registrar mis gastos del mes" funciona mejor que "una app como Mercado Libre".

La herramienta que escribe y prueba el código es [Claude Code](https://docs.claude.com/en/docs/claude-code/overview), que lee los archivos de tu proyecto, los modifica, corre pruebas y te muestra el resultado.

## Paso a paso: crear una app con IA desde cero

### 1. Escribí el pedido como se lo contarías a una persona

No hace falta vocabulario técnico. El pedido con el que arrancó la app de mi libro fue este:

> Una app para el libro: 7 pasos, objetivos y un registro de 180 días.

Hoy esa app está en producción en [libro.gabiuccello.com](https://libro.gabiuccello.com). Como ves, alcanza con decir qué querés y para qué. El cómo lo resuelve Claude.

### 2. Pedile el plan antes de que construya

Antes de que escriba una línea, pedile que te cuente qué va a hacer: qué pantallas, qué datos guarda, dónde se publica. Es el momento más barato para corregir, porque cambiar una idea en el plan te cuesta un mensaje y cambiarla con la app hecha te cuesta una tarde.

### 3. Que lo pruebe antes de mostrártelo

Hay apps que andan y apps que parece que andan, y la diferencia suele estar en este paso. En cada pedido, incluí cómo se prueba. Te paso uno real, de una tienda:

> Mostrá cuánto ahorra si lleva más unidades y probá que el carrito cobre ese precio.

Como se lo había pedido así, Claude agregó el descuento, lo probó en el checkout real y me mostró el resultado.

### 4. Publicala y usala vos primero

Una vez que funciona, Claude la publica y te da un link. Usala unos días antes de mostrarla, porque los errores que encontrás vos en una semana son los que tus usuarios encontrarían el primer día.

## Dónde se rompe (y cómo lo evito)

Los problemas que me encuentro son casi siempre los mismos tres, y ninguno me pidió saber programar para resolverlo. Me alcanzó con escribirle una regla para cada uno:

| Problema | Qué pasa | La regla que lo evita |
|---|---|---|
| Da algo por terminado sin probar | Te dice "listo" y el botón no hace nada | Nada se da por terminado sin una prueba que lo muestre andando |
| Expone claves | Una contraseña de tu cuenta queda en el código publicado | Las claves nunca van en el código ni en el chat |
| Repite errores | Arregla algo y a la semana lo vuelve a romper | Cada error corregido queda anotado en una memoria que lee antes de trabajar |

Con reglas así, Claude también avisa cuando algo no cierra. Mientras cargaba las promos de una tienda, me marcó por su cuenta que el descuento por transferencia se sumaba al descuento por cantidad, y que en el peor caso eran hasta 32% menos. Gracias a ese aviso corrimos los números de todo el catálogo antes de abrir, en vez de enterarnos con la primera venta.

Podés escribir esas reglas vos o arrancar con las mías: vienen armadas en el [Kit Construí con IA](/kit-construi-con-ia/?utm_source=blog&utm_medium=articulo&utm_campaign=crear-app-con-claude&utm_content=mencion), junto con los controles y la memoria de errores.

## Qué podés construir

Todo esto lo construí pidiéndoselo a Claude:

| Tipo | Ejemplo real |
|---|---|
| Web | Este sitio, gabiuccello.com |
| App | La app del libro, con objetivos y registro de 180 días |
| Automatización | La carga de una tienda en Tiendanube desde el navegador |
| Software interno | Worker Brain, el sistema que usa mi agencia para métricas, alertas y reportes |

Son proyectos de tamaños muy distintos, pero en todos hice lo mismo: escribí el pedido en castellano, revisé el plan, pedí la prueba y recién ahí lo publiqué.

## Claude o ChatGPT para construir

Los dos sirven. Con ChatGPT se construye desde Codex, y los pedidos y las reglas son los mismos. Yo uso Claude porque ahí la prueba antes de entregar, el bloqueo de claves y la memoria de errores corren solos. Eso no te ata a nada, porque la app que construyas puede usar adentro ChatGPT, Gemini o el modelo que quieras.

Si querés ver cómo lo uso en el día a día de Worker, la agencia que fundé, lo conté en [cómo uso Claude Code para manejar una agencia de marketing](/blog/claude-code-agencia-de-marketing/). Y en [el blog](/blog/) están el resto de los procesos.
