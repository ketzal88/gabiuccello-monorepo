---
{
  "slug": "automatizacion-con-ia-para-pymes",
  "par": "ai-automation-for-small-business",
  "fecha": "2027-02-02",
  "orden": 1,
  "minutos": 7,
  "tema": "IA en empresas",
  "keyword": "automatización con ia",
  "title": "Automatización con IA para pymes: qué automatizar primero",
  "h1": "Automatización con IA para pymes: qué conviene automatizar primero",
  "description": "Cómo elegir qué automatizar con IA en una pyme: frecuencia, tiempo y riesgo, casos reales que uso en Worker, herramientas, qué cuesta y errores comunes.",
  "intro": "La automatización con IA en una pyme conviene empezarla por las tareas que se repiten mucho, llevan tiempo y no rompen nada si salen mal. Lo que toca plata o habla con clientes va después, con una persona que revise. Te cuento cómo elijo qué automatizar en Worker y en mis proyectos, con ejemplos reales, las herramientas que uso y los errores que más veo.",
  "corto": [
    "Ordená las tareas por frecuencia, tiempo y riesgo antes de elegir una herramienta.",
    "Empezá por lo repetitivo y de bajo riesgo: juntar datos, armar reportes, cargar catálogos.",
    "Lo que mueve plata o le habla a un cliente se automatiza con freno y revisión humana.",
    "El costo más subestimado no es la suscripción: es el tiempo de explicar el proceso y revisar."
  ],
  "faq": [
    ["¿Por dónde empiezo si nunca automaticé nada?", "Por una tarea que tu equipo haga varias veces por semana, que lleve tiempo y que no toque plata ni clientes. Juntar datos de varias plataformas en un reporte suele ser una buena primera automatización: si falla, no se rompe nada."],
    ["¿Necesito saber programar?", "No. Claude Code escribe el programa a partir de un pedido en castellano y lo prueba. Saber programar ayuda a revisar, pero lo que más pesa es explicar bien el proceso y dejar escrito en qué casos la automatización tiene que frenar y avisar."],
    ["¿La IA para pymes sirve si somos un equipo chico?", "Sí, y suele rendir más que en una empresa grande: en un equipo chico cada hora repetitiva sale de alguien que también vende, atiende o compra. Una sola automatización bien elegida ya se nota en la semana."],
    ["¿Qué no conviene automatizar?", "Lo que mueve plata sin revisión, lo que le habla a un cliente sin que nadie lo lea y lo que maneja datos personales sin reglas claras. Esas tareas pueden tener IA adentro, pero la última palabra la tiene una persona."]
  ],
  "cta": {
    "titulo": "¿Querés saber qué automatizar primero en tu empresa?",
    "texto": "En una consultoría 1:1 de 60 minutos repasamos las tareas de tu equipo, las ordenamos por frecuencia, tiempo y riesgo, y salís con la primera automatización definida.",
    "boton": "Ver la consultoría",
    "url": "/consultoria.html?utm_source=blog&utm_medium=articulo&utm_campaign=automatizacion-con-ia-para-pymes"
  }
}
---
## Qué es la automatización con IA y en qué se diferencia de un bot

Automatizar siempre fue escribir reglas fijas: si pasa esto, hacé aquello. La IA suma algo que las reglas no tenían. Lee texto, entiende un pedido escrito como se lo dirías a una persona y decide el paso siguiente dentro de los límites que vos le ponés.

La diferencia práctica está en quién escribe la automatización. Antes hacía falta un programador para cada regla. Hoy le explicás el proceso a [Claude Code](https://docs.claude.com/en/docs/claude-code/overview), que escribe el programa, lo prueba y lo deja andando. Programé en JavaScript muchos años y lo sigo aprovechando para revisar, pero la mayor parte de lo que cuento acá se armó con pedidos en castellano.

## Cómo elegir qué automatizar: frecuencia, tiempo y riesgo

Antes de abrir cualquier herramienta, hacé una lista de las tareas de la semana y poné tres datos al lado de cada una:

- **Frecuencia:** cuántas veces por semana se hace.
- **Tiempo:** cuánto tarda cada vez.
- **Riesgo:** qué pasa si sale mal. ¿Se pierde plata? ¿Le llega algo equivocado a un cliente? ¿Se exponen datos?

Frecuencia por tiempo te dice cuántas horas se van ahí. El riesgo te dice cómo automatizar, no si automatizar.

| Tipo de tarea | Frecuencia y tiempo | Riesgo | Cómo la automatizo |
|---|---|---|---|
| Juntar datos de varias plataformas | Alto | Bajo | Completa, sin intervención |
| Cargar productos o promociones | Alto | Medio | Con control antes de publicar |
| Borradores de respuestas a clientes | Alto | Alto | La IA redacta, una persona envía |
| Cambiar presupuestos de anuncios | Medio | Alto | No la automatizo: pide OK cada vez |

Empezá por la primera fila. Una tarea frecuente y de bajo riesgo devuelve horas desde la primera semana y, si falla, no rompe nada.

## Cuatro casos de automatización con IA que uso todos los días

### Reportes y alertas con Worker Brain

En Worker armamos Worker Brain, el sistema propio de la agencia. Junta 45 cuentas en una sola superficie: ocho integraciones en un registro diario, alertas por canal, resúmenes en Slack y un analista con IA sobre los datos de cada cliente. Antes, ese trabajo era abrir plataforma por plataforma. Ahora el equipo arranca el día leyendo qué cambió y en qué cuenta.

### Un catálogo de 384 productos leído por API

Para Básicos de Algodón, mi tienda experimento, el mayorista tenía una API: una puerta para que otros sistemas lean su catálogo. Claude escribió un programa que bajó los 384 productos y sus 963 imágenes de una vez, en vez de revisarlos uno por uno. De paso detectó que el proveedor no publicaba la composición de las telas, un dato que en esa tienda no podía faltar. El caso completo está en [cómo armé una tienda online con Claude](/blog/tienda-online-con-claude/).

### La carga de la tienda en Tiendanube desde el navegador

No todo tiene API, y a veces la API falla. Con [Claude en Chrome](https://support.claude.com/en/articles/12012173-getting-started-with-claude-in-chrome), Claude entró al panel de Tiendanube y cargó categorías y promociones como lo haría una persona. Antes de cargar una promo frenó y avisó que dos descuentos se sumaban: en el peor caso, 32% menos sobre el precio de lista. Ese freno es lo que tiene que tener cualquier automatización que toque precios.

### Pedidos por WhatsApp con Hacé tu pedido

Hacé tu pedido es un motor que muestra el catálogo de cada negocio y entrega el pedido ya redactado por WhatsApp, con comanda impresa en el mostrador. Dar de alta un negocio nuevo es agregar una fila. El cliente arma su pedido solo y el local recibe el mensaje completo, sin tipear nada.

Si querés probar la versión mínima, el [generador de link de WhatsApp](/herramientas/link-de-whatsapp/) arma un link con el mensaje precargado, usando la función oficial de [clic para chatear](https://faq.whatsapp.com/5913398998672934).

## Herramientas para empezar

- **Claude en el chat:** para ordenar un proceso, escribir instrucciones y redactar. Si no sabés cómo pedirle algo, el [generador de prompts](/herramientas/generador-de-prompts/) te arma la estructura.
- **Claude Code:** para que la IA escriba programas que se conectan a tus plataformas y queden corriendo.
- **Claude en Chrome:** para lo que solo se puede hacer desde el panel de una plataforma.
- **La API de tu plataforma:** [Tiendanube](https://tiendanube.github.io/api-documentation/) y [Shopify](https://shopify.dev/docs/api/admin-graphql) publican la suya.

Si la plataforma tiene API, usala. Una automatización por API es más estable que una por navegador, porque no depende de que alguien mueva un botón de lugar.

## Cuánto cuesta la automatización con IA

El costo tiene tres partes:

1. **La suscripción a la IA.** A diciembre de 2026, el plan Pro de Claude cuesta USD 20 por mes con facturación mensual e incluye Claude Code y Claude en Chrome, según la [página de precios de Claude](https://claude.com/pricing).
2. **Dónde corre lo que armás.** Hosting, base de datos o el plan de tu plataforma. Depende de cada proyecto; revisá los planes de cada proveedor antes de arrancar.
3. **Tu tiempo.** Explicar el proceso, probar y revisar los resultados las primeras semanas. Es el costo que más se subestima, y una automatización que nadie revisó no está terminada.

## Errores comunes en la automatización con IA

- **Empezar por lo vistoso.** Un chatbot en la web impresiona, pero si tu equipo pierde horas armando reportes, la plata está ahí.
- **Automatizar lo que toca plata sin freno.** Precios, presupuestos y pagos llevan una persona que aprueba. En Worker, cambiar un presupuesto de anuncios exige OK explícito, cambio por cambio.
- **Dejar que la IA complete datos que no tiene.** Si un número no sale de una fuente que consultó, no se escribe. Esa regla está escrita en las instrucciones de nuestro sistema.
- **No dejar el proceso por escrito.** Si nadie sabe qué hace la automatización, el día que falla nadie la arregla. Pedile a la IA que documente qué hace, con qué datos y qué revisar.
- **Automatizar un proceso que está mal.** Si hoy la tarea se hace de tres maneras distintas, primero acordá una.

El sistema completo con el que opero la agencia, con sus reglas y conectores, está en [cómo uso Claude Code para manejar una agencia de marketing](/blog/claude-code-agencia-de-marketing/).
