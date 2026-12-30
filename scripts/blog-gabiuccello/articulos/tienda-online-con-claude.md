---
{
  "slug": "tienda-online-con-claude",
  "par": "online-store-with-ai",
  "fecha": "2026-12-22", "modificado": "2026-12-30", "banner": "lati",
  "orden": 1,
  "minutos": 8,
  "tema": "Serie 0 a 100",
  "keyword": "tienda online con claude",
  "title": "Cómo armé una tienda online con Claude (y lo que no pudo)",
  "h1": "Cómo armé una tienda online con Claude, y lo que no pudo hacer",
  "pregunta": "¿Qué hace Claude y qué hace una persona al armar una tienda online?",
  "description": "Nombre, catálogo, precios, marca, fotos y carga en Tiendanube: lo que hizo Claude para armar una tienda desde cero, con los números del armado.",
  "intro": "Estoy armando una tienda online con Claude y me propuse llevarla de 0 a 100 ventas. Se llama Básicos de Algodón. Claude hace todo lo que pasa en una pantalla, y yo pongo la plata, firmo lo legal, compro el stock y despacho. Acá cuento lo que hizo antes de la apertura, desde elegir el nombre hasta programar una app, y también dónde se trabó.",
  "corto": [
    "Claude hizo la investigación, los precios, la marca, las fotos, la carga de la tienda y una app a medida.",
    "A mí me tocó poner la plata, firmar lo legal, comprar el stock y hacer los envíos.",
    "Lo que más me sirvió fue que avisara solo que dos descuentos se sumaban, antes de que eso costara plata.",
    "Se trabó en lo que exige una firma o una cuenta a mi nombre, y en una parte de la API que fallaba."
  ],
  "faq": [
    ["¿Claude puede manejar una tienda online solo?", "Puede hacer casi todo el trabajo de pantalla: investigar, diseñar, cargar productos, configurar promos y analizar resultados. Lo que exige una firma, una cuenta bancaria o un pago a tu nombre lo tenés que hacer vos, y alguien tiene que comprar el stock y despachar."],
    ["¿En qué plataforma está la tienda?", "En Tiendanube. Claude la cargó desde el navegador, como lo haría una persona, y como la plataforma no traía la promo por cantidad que yo quería, programó una app propia para eso."],
    ["¿Cuánto tardó el armado?", "Lo que cuento en este artículo va del 10 al 22 de noviembre de 2026, según el registro de la tienda. La marca y el diseño salieron en una tarde, y la app a medida fue lo que más vueltas llevó."],
    ["¿Dónde sigo la serie?", "En Instagram y YouTube, como @gabiuccello. En cada episodio muestro un paso con la grabación de pantalla real y el contador de órdenes, que sale de Tiendanube sin redondear."]
  ],
  "cta": {
    "titulo": "Construí tu tienda (o tu app) con el mismo sistema",
    "texto": "El Kit Construí con IA trae las reglas y los controles que usé en esta tienda, para que Claude pruebe antes de entregar, frene si algo te hace perder plata y no deje claves a la vista.",
    "boton": "Ver el kit",
    "url": "/kit-construi-con-ia/?utm_source=blog&utm_medium=articulo&utm_campaign=tienda-online-con-claude"
  }
}
---
## Las reglas de la tienda online con Claude

Antes de empezar dejé escritas las reglas, porque si no el experimento no prueba nada:

1. **"100% Claude" tiene una definición.** Claude hace todo lo que pasa en una pantalla: investigación, precios, diseño, carga, textos, anuncios y análisis. Yo pongo la plata, firmo lo legal, compro el stock y despacho.
2. **El contador no se redondea.** Las órdenes salen de Tiendanube tal cual.
3. **Las ventas que vengan de la propia serie se cuentan aparte**, con un cupón o un link marcado. El que compra porque vio el video infla el número, y así nunca sabríamos si la tienda vende sola.
4. **Lo que sale mal también se muestra.**

## El nombre: búsquedas en vez de ideas

Le pedí un nombre y me trajo datos de búsqueda. Había comparado tres opciones con el volumen que tenía cada una en Google: "Básicos de algodón" tenía 10 búsquedas por mes y las otras dos, cero. Después chequeó que el dominio estuviera libre. La lógica es que, si la gente ya escribe ese nombre en Google, esas visitas no las tenés que pagar.

## El catálogo: 384 productos leídos de una vez

El mayorista tiene una API, que es una puerta para que otros sistemas lean su catálogo. En vez de mirar los productos uno por uno, Claude escribió un programa que bajó los 384 productos y sus 963 imágenes.

De paso encontró un problema que a mano se me habría pasado: el proveedor no publica la composición de las telas. En una tienda que se llama "Básicos de Algodón", ese dato no puede faltar.

## Los precios: una planilla que avisa si un descuento hace perder plata

Claude armó una planilla con el margen de cada producto en cada nivel de descuento y con el ROAS de equilibrio, que es cuánto tiene que vender cada peso de publicidad para no perder plata.

Lo mejor pasó durante la carga. Sin que se lo pidiera, me avisó que el 15% por transferencia se sumaba arriba de la promo por cantidad y que en el peor caso eso daba 32% menos sobre el precio de lista. Corrimos ese escenario sobre los 26 productos del catálogo. El más ajustado quedaba con 37,9% de margen y ninguno daba negativo, así que dejamos la promo como estaba. Terminamos en el mismo lugar, pero lo decidimos con el número adelante y no después de ver la primera venta a pérdida.

## Marca, fotos y carga de la tienda online con Claude

La marca y el diseño de la tienda salieron en una tarde: paleta, logo, manual de marca, home y ficha de producto.

Para las fotos no hubo fotógrafo. Claude escribió tres instrucciones por producto (apoyado, con modelo y unboxing) y con eso generamos las imágenes en Gemini, usando modelos sin rostro.

La carga la hizo desde el navegador. Con [Claude en Chrome](https://support.claude.com/en/articles/12012173-getting-started-with-claude-in-chrome) entró al panel de [Tiendanube](https://www.tiendanube.com/) y fue cargando categorías y promociones como lo haría una persona.

## La app que Tiendanube no traía

Yo quería una promo por cantidad, en la que cuantas más unidades llevás menos pagás por cada una, y que eso se viera en el carrito. Tiendanube no lo hacía como yo lo necesitaba, así que Claude programó una app propia, conectada a la [API de Tiendanube](https://tiendanube.github.io/api-documentation/), y la probó en el carrito real. Fue la parte que más vueltas llevó: del 13 al 22 de noviembre.

## Lo que Claude no pudo hacer

Te lo cuento con el mismo detalle que lo demás, porque te ahorra tiempo saber de antemano dónde vas a tener que meter mano vos:

| Bloqueo | Por qué |
|---|---|
| Dar de alta el medio de pago | Exige datos y firma del titular |
| Transferir la tienda a mi nombre | Es un trámite de la cuenta, no del panel |
| Usar una parte de la API de Tiendanube | Devolvía error del lado de la plataforma |

O sea que se trabó cuando hacía falta una identidad legal o cuando la plataforma fallaba. El resto del trabajo de pantalla lo hizo él.

## Qué sigue

La serie sigue en vivo desde la apertura, con el contador de órdenes en cada video, en [Instagram](https://www.instagram.com/gabiuccello/) y [YouTube](https://www.youtube.com/@gabiuccello). Si te interesa el lado técnico, el proceso paso a paso está en [cómo crear una app con IA sin saber programar](/blog/crear-app-con-claude-sin-saber-programar/). Las reglas y los controles con los que construyo están en el [Kit Construí con IA](/kit-construi-con-ia/?utm_source=blog&utm_medium=articulo&utm_campaign=tienda-online-con-claude&utm_content=mencion). El sistema que corre por detrás es el mismo que uso en Worker, la agencia que fundé, y lo explico en [cómo uso Claude Code para manejar una agencia de marketing](/blog/claude-code-agencia-de-marketing/).
