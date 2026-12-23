---
{
  "slug": "tienda-online-con-claude",
  "par": "online-store-with-ai",
  "fecha": "2026-12-22",
  "orden": 1,
  "minutos": 8,
  "tema": "Serie 0 a 100",
  "keyword": "tienda online con claude",
  "title": "Cómo armé una tienda online con Claude (y lo que no pudo)",
  "h1": "Cómo armé una tienda online con Claude, y lo que no pudo hacer",
  "description": "Nombre, catálogo, precios, marca, fotos y carga en Tiendanube: lo que hizo Claude para armar una tienda desde cero, con los números del armado.",
  "intro": "Me propuse llevar una tienda online con Claude de 0 a 100 ventas: Básicos de Algodón. La regla es que Claude hace todo lo que pasa en una pantalla y yo pongo la plata, firmo lo legal, compro el stock y despacho. Esto es lo que hizo antes de la apertura, paso por paso y con los números del armado.",
  "corto": [
    "Claude hizo la investigación, los precios, la marca, las fotos, la carga de la tienda y una app a medida.",
    "Yo puse la plata, la firma de lo legal, el stock y los envíos.",
    "Lo más útil no fue la velocidad: fue que avisara solo cuando dos descuentos se sumaban, antes de que eso costara plata.",
    "Lo que no pudo hacer fue todo lo que exige una firma o una cuenta a mi nombre."
  ],
  "faq": [
    ["¿Claude puede manejar una tienda online solo?", "Puede hacer casi todo el trabajo de pantalla: investigar, diseñar, cargar productos, configurar promos y analizar resultados. Lo que exige una firma, una cuenta bancaria o un pago a tu nombre lo tenés que hacer vos. Y alguien tiene que comprar el stock y despachar."],
    ["¿En qué plataforma está la tienda?", "En Tiendanube. Claude la cargó desde el navegador, como lo haría una persona, y para lo que la plataforma no traía de fábrica programó una app propia con la promo por cantidad."],
    ["¿Cuánto tardó el armado?", "El trabajo de este artículo va del 10 al 22 de noviembre de 2026, según el registro de la tienda. La marca y el diseño de la tienda salieron en una tarde; la app a medida fue lo que más vueltas llevó."],
    ["¿Dónde sigo la serie?", "En Instagram y YouTube, como @gabiuccello. Cada episodio muestra un paso con la grabación de pantalla real y el contador de órdenes, que sale de Tiendanube sin redondear."]
  ],
  "cta": {
    "titulo": "Construí tu tienda (o tu app) con el mismo sistema",
    "texto": "Code Framework trae las reglas y los controles que usé acá: probar antes de entregar, frenar si algo hace perder plata y no exponer claves.",
    "boton": "Ver Code Framework",
    "url": "/framework/?utm_source=blog&utm_medium=articulo&utm_campaign=tienda-online-con-claude"
  }
}
---
## Las reglas de la tienda online con Claude

Antes de empezar dejé escritas las reglas, para que el experimento pruebe algo:

1. **"100% Claude" tiene una definición.** Claude hace todo lo que pasa en una pantalla: investigación, precios, diseño, carga, textos, anuncios y análisis. Yo pongo la plata, firmo lo legal, compro el stock y despacho.
2. **El contador no se redondea.** Las órdenes salen de Tiendanube tal cual.
3. **Las ventas que vengan de la propia serie se cuentan aparte**, con un cupón o un link marcado. Si no, el que compra porque vio el video infla el número y el experimento deja de probar que la tienda vende sola.
4. **Se muestra lo que sale mal**, no solo lo que sale bien.

## El nombre: búsquedas en vez de ideas

Le pedí un nombre y no me tiró ideas: me trajo datos de búsqueda. Comparó tres opciones con volumen de búsquedas en Google. "Básicos de algodón" tenía 10 búsquedas por mes; las otras dos, cero. Después chequeó que el dominio estuviera libre. Un nombre que la gente ya escribe en Google es tráfico que no hay que pagar.

## El catálogo: 384 productos leídos de una vez

El mayorista tiene una API, que es una puerta para que otros sistemas lean su catálogo. En vez de mirar los productos uno por uno, Claude escribió un programa que bajó los 384 productos y sus 963 imágenes.

De paso encontró un problema que a mano se me habría pasado: el proveedor no publica la composición de las telas. En una tienda que se llama "Básicos de Algodón", ese dato no puede faltar.

## Los precios: una planilla que avisa si un descuento hace perder plata

Claude armó una planilla de precios con el ROAS de equilibrio, que es cuánto tiene que vender cada peso de publicidad para no perder plata, y el margen de cada producto en cada nivel de descuento.

Lo mejor pasó durante la carga. Claude avisó por su cuenta que el 15% por transferencia se sumaba arriba de la promo por cantidad: en el peor caso, 32% menos sobre el precio de lista. Corrimos ese escenario sobre los 26 productos del catálogo. El más ajustado quedaba con 37,9% de margen y ninguno daba negativo, así que la promo quedó como estaba. La diferencia es que la decisión se tomó con el número adelante, no después de ver la primera venta a pérdida.

## Marca, fotos y carga de la tienda online con Claude

- **Marca y tienda en una tarde.** Paleta, logo, manual de marca, home y ficha de producto.
- **Fotos sin fotógrafo.** Claude escribió tres instrucciones por producto (apoyado, con modelo y unboxing) para generar las fotos con Gemini, con modelos sin rostro.
- **Carga desde el navegador.** Con [Claude en Chrome](https://support.claude.com/en/articles/12012173-getting-started-with-claude-in-chrome), Claude entró al panel de [Tiendanube](https://www.tiendanube.com/) y cargó categorías y promociones como lo haría una persona.

## La app que Tiendanube no traía

Quería una promo por cantidad: más unidades, menos precio por unidad, visible en el carrito. Tiendanube no lo hacía como yo lo necesitaba, así que Claude programó una app propia, conectada a la [API de Tiendanube](https://tiendanube.github.io/api-documentation/), y la probó en el carrito real. Fue la parte que más vueltas llevó: del 13 al 22 de noviembre.

## Lo que Claude no pudo hacer

Esta parte rinde más que los aciertos, porque marca el límite real:

| Bloqueo | Por qué |
|---|---|
| Dar de alta el medio de pago | Exige datos y firma del titular |
| Transferir la tienda a mi nombre | Es un trámite de la cuenta, no del panel |
| Usar una parte de la API de Tiendanube | Devolvía error del lado de la plataforma |

El patrón es claro: Claude se traba donde hace falta una identidad legal o donde la plataforma falla. En todo lo demás, el trabajo de pantalla lo hizo él.

## Qué sigue

La serie sigue en vivo desde la apertura, con el contador de órdenes en cada video, en [Instagram](https://www.instagram.com/gabiuccello/) y [YouTube](https://www.youtube.com/@gabiuccello). Si te interesa el lado técnico, en [cómo crear una app con IA sin saber programar](/blog/crear-app-con-claude-sin-saber-programar/) está el proceso paso a paso. Y en [cómo uso Claude Code para manejar una agencia de marketing](/blog/claude-code-agencia-de-marketing/) está el sistema que corre por detrás.
