---
{
  "slug": "que-es-claude-code",
  "par": "what-is-claude-code",
  "fecha": "2026-12-28",
  "orden": 1,
  "minutos": 6,
  "tema": "Construir con IA",
  "keyword": "claude code",
  "title": "Qué es Claude Code y cómo usarlo sin saber programar",
  "h1": "Qué es Claude Code y cómo usarlo sin saber programar",
  "pregunta": "¿Qué es Claude Code?",
  "description": "Qué es Claude Code, en qué se diferencia del chat de Claude, qué planes lo incluyen, cómo se instala y los primeros pedidos que le haría si arrancara hoy.",
  "intro": "Claude Code es la herramienta de Anthropic para que Claude trabaje directamente sobre los archivos de un proyecto. Le abrís una carpeta y él lee lo que hay, lo modifica, corre comandos y prueba lo que hizo, así que no depende de lo que te acuerdes de pegarle en un chat. Yo lo uso todos los días, y acá te cuento cómo instalarlo, qué pedirle al principio y qué costumbres me ahorran más errores, aunque no sepas programar.",
  "corto": [
    "Claude Code trabaja sobre las carpetas y los archivos de tu proyecto: los lee, los edita, corre comandos y prueba lo que cambió.",
    "Lo podés usar desde la app de escritorio de Claude, la terminal, un editor de código o el navegador.",
    "Viene incluido en los planes pagos de Claude (Pro, Max, Team y Enterprise). El plan gratis no lo trae.",
    "Se equivoca menos si le dejás las reglas escritas en un archivo CLAUDE.md, le pedís el plan antes de construir y una prueba al final."
  ],
  "faq": [
    ["¿Claude Code es gratis?", "No. Según la página de precios de Claude a diciembre de 2026, está incluido en los planes Pro, Max, Team y Enterprise, y el plan gratis no lo trae. También se puede usar con una cuenta de la consola de Anthropic."],
    ["¿Necesito usar la terminal?", "No hace falta. La app de escritorio de Claude, para Mac y Windows, tiene una pestaña Code con Claude Code adentro. La terminal da más opciones, pero si no programás, con la app te alcanza para construir."],
    ["¿Qué diferencia hay entre Claude Code y el chat de Claude?", "El chat te responde a partir de lo que le pegás en la conversación. Claude Code abre los archivos de tu proyecto, corre comandos, prueba lo que construye y, cada vez que empieza una sesión, lee las instrucciones que le dejaste en un archivo CLAUDE.md."],
    ["¿Sirve solo para programadores?", "No, porque los pedidos se escriben en lenguaje común. Yo construyo software con Claude Code y también opero con él una agencia de marketing: arma reportes, escribe borradores y consulta las cuentas."]
  ],
  "cta": {
    "titulo": "¿Querés arrancar con Claude Code ya configurado?",
    "texto": "El Kit Construí con IA es un proyecto que abrís en Claude y ya viene con las reglas adentro, para que pruebe antes de entregarte algo, no suba tus claves y se acuerde de los errores que ya corrigió. Cuesta USD 50 y se paga una sola vez.",
    "boton": "Ver el kit",
    "url": "/kit-construi-con-ia/?utm_source=blog&utm_medium=articulo&utm_campaign=que-es-claude-code"
  }
}
---
## Qué es Claude Code

[Claude Code](https://code.claude.com/docs/en/overview) es la versión de Claude que trabaja sobre un proyecto. Le das acceso a una carpeta y desde ahí lee el código, edita varios archivos a la vez, corre comandos, se conecta con otras herramientas y prueba lo que construyó.

Con él construí este sitio, la app de mi libro y Worker Brain, el sistema interno de Worker, la agencia que fundé. Y también lo uso para el trabajo diario de la agencia, que es una historia más larga y la cuento en [cómo uso Claude Code para manejar una agencia de marketing](/blog/claude-code-agencia-de-marketing/). Este artículo es para el que todavía no lo abrió nunca.

## Claude Code vs. el chat de Claude

Si ya usás el chat, el modelo que te contesta te va a resultar conocido. Lo que cambia es sobre qué trabaja y qué puede hacer con eso:

| | Chat de Claude | Claude Code |
|---|---|---|
| Sobre qué trabaja | Lo que le pegás en la conversación | Las carpetas y archivos de tu proyecto |
| Qué entrega | Texto y archivos sueltos | Cambios aplicados en el proyecto |
| Corre código y pruebas | En un espacio aislado, con lo que le subís | Sobre tu proyecto |
| Instrucciones fijas | Las cargás en un Proyecto de Claude | Las lee de un archivo CLAUDE.md en cada sesión |

En el día a día se nota en que dejás de copiar y pegar. Claude ya tiene la carpeta abierta, entonces le hablás del proyecto como a alguien que lo tiene adelante.

## Cómo instalar Claude Code

Según la [documentación oficial](https://code.claude.com/docs/en/overview), Claude Code corre en la app de escritorio, en la terminal, en editores como VS Code y JetBrains, y en el navegador entrando a claude.ai/code. Por debajo es el mismo motor, así que lo que configures en uno te sirve en los otros.

Antes de instalar nada, fijate qué plan tenés, porque hace falta uno pago. A diciembre de 2026, la [página de precios de Claude](https://claude.com/pricing) lo incluye en Pro, Max, Team y Enterprise, y lo deja afuera del plan gratis.

### Desde la app de escritorio (sin terminal)

Si no programás, andá por acá:

1. Bajá la app de Claude para Mac o Windows desde [claude.ai/download](https://claude.ai/download).
2. Iniciá sesión con tu cuenta.
3. Entrá a la pestaña **Code** y abrí tu proyecto.

### Desde la terminal

Si ya te manejás con la terminal, se instala con un comando. En Mac o Linux:

```
curl -fsSL https://claude.ai/install.sh | bash
```

En Windows, desde PowerShell:

```
irm https://claude.ai/install.ps1 | iex
```

Después entrás a la carpeta del proyecto y escribís `claude`. La primera vez te pide iniciar sesión.

## Primeros pedidos útiles en Claude Code

Si arrancara hoy y tuviera una carpeta con cosas adentro, lo primero que le escribiría es **"Explicame qué hay en esta carpeta y para qué sirve cada parte"**. Viene muy bien cuando heredaste un proyecto o cuando lo armó otra persona y nadie te explicó nada.

Para construir algo nuevo probaría con **"Armá una página con [lo que quieras] y mostrámela funcionando"**. La última parte del pedido parece un detalle, pero es la que lo obliga a probarla antes de decirte que está.

Si lo que querés es más grande, agregale **"Antes de hacer nada, contame tu plan"**, porque corregir el plan te cuesta un mensaje y corregir algo ya construido te puede costar una tarde. Y antes de publicar cualquier cosa, pedile **"Revisá que no haya claves ni contraseñas en el código"**.

Cuando no sepas cómo escribir el pedido, el [generador de prompts](/herramientas/generador-de-prompts/) te ayuda a ordenarlo. El recorrido completo, desde la idea hasta la app publicada, está en [cómo crear una app con IA sin saber programar](/blog/crear-app-con-claude-sin-saber-programar/).

## Buenas prácticas con Claude Code

### Un CLAUDE.md con las reglas del proyecto

CLAUDE.md es un archivo de texto que va en la raíz del proyecto y que Claude Code lee al empezar cada sesión. Ahí escribís lo que no querés andar repitiendo, por ejemplo cómo se prueba, qué no se toca o qué errores ya pasaron. Con el comando `/init` te arma una primera versión a partir de lo que encuentra en la carpeta. No hace falta que sea largo; de hecho, la [guía de buenas prácticas](https://code.claude.com/docs/en/best-practices) recomienda mantenerlo corto.

### Planificar antes de construir

Salvo que el pedido sea una pavada, primero le pido el plan y después el código. Lo leo, corrijo lo que no me cierra y recién ahí le doy el OK.

### Pedir una prueba antes de darlo por terminado

Que Claude te diga "listo" no te asegura que ande. Pedile que te muestre qué comando corrió y qué salió, o directamente la pantalla funcionando. La documentación oficial recomienda lo mismo, y en mis proyectos lo tengo como regla: si no hay una prueba, no está terminado.

### Una tarea por conversación

Cuando pasás a algo que no tiene relación con lo anterior, usá `/clear` y empezá de cero. Hacé lo mismo si ya le corregiste algo dos veces y sigue mal, porque suele rendir más arrancar de nuevo con el pedido mejor escrito que insistir con una tercera corrección.
