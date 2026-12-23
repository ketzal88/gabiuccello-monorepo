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
  "description": "Qué es Claude Code, en qué se diferencia del chat de Claude, qué planes lo incluyen, cómo se instala y los primeros pedidos que le haría si arrancara hoy.",
  "intro": "Claude Code es la herramienta de Anthropic para que Claude trabaje directamente sobre los archivos de un proyecto: los lee, los modifica, corre comandos y prueba lo que hizo. A diferencia del chat, no depende de lo que le pegás en la conversación, porque ve la carpeta entera. Te cuento cómo se instala, cómo se usa sin saber programar y qué hábitos me ahorran más errores.",
  "corto": [
    "Claude Code trabaja sobre carpetas y archivos: lee, edita, corre comandos y prueba.",
    "Se usa desde la app de escritorio de Claude, la terminal, el editor de código o el navegador.",
    "Está incluido en los planes pagos de Claude (Pro, Max, Team y Enterprise), no en el gratis.",
    "Rinde más con un archivo CLAUDE.md, un plan antes de construir y una prueba en cada pedido."
  ],
  "faq": [
    ["¿Claude Code es gratis?", "No. Según la página de precios de Claude a diciembre de 2026, está incluido en los planes Pro, Max, Team y Enterprise, y no en el plan gratis. También se puede usar con una cuenta de la consola de Anthropic."],
    ["¿Necesito usar la terminal?", "No. La app de escritorio de Claude, para Mac y Windows, tiene una pestaña Code que incluye Claude Code. La terminal da más opciones, pero para construir sin saber programar alcanza con la app."],
    ["¿Qué diferencia hay entre Claude Code y el chat de Claude?", "El chat responde con lo que le pegás. Claude Code trabaja sobre los archivos de tu proyecto, corre comandos, prueba lo que construye y lee instrucciones fijas desde un archivo CLAUDE.md al empezar cada sesión."],
    ["¿Sirve solo para programadores?", "No. Los pedidos se escriben en lenguaje común. Yo lo uso para construir software y también para operar una agencia de marketing: reportes, borradores y consultas a las cuentas."]
  ],
  "cta": {
    "titulo": "¿Querés arrancar con Claude Code ya configurado?",
    "texto": "Code Framework es un proyecto listo para abrir en Claude, con las reglas adentro: prueba antes de entregar, no sube tus claves y recuerda los errores. USD 50, pago único.",
    "boton": "Ver Code Framework",
    "url": "/framework/?utm_source=blog&utm_medium=articulo&utm_campaign=que-es-claude-code"
  }
}
---
## Qué es Claude Code

[Claude Code](https://code.claude.com/docs/en/overview) es la versión de Claude que trabaja sobre un proyecto. Le das acceso a una carpeta y desde ahí lee el código, edita varios archivos a la vez, corre comandos, se conecta con otras herramientas y prueba lo que construyó.

Lo uso todos los días para dos cosas. Una es construir software: este sitio, la app de mi libro y Worker Brain, el sistema interno de mi agencia. La otra es operar Worker, que cuento en detalle en [cómo uso Claude Code para manejar una agencia de marketing](/blog/claude-code-agencia-de-marketing/). Acá me quedo con lo básico: qué es, cómo se instala y cómo arrancar.

## Claude Code vs. el chat de Claude

Lo que cambia es dónde trabajan y qué pueden hacer:

| | Chat de Claude | Claude Code |
|---|---|---|
| Sobre qué trabaja | Lo que le pegás en la conversación | Las carpetas y archivos de tu proyecto |
| Qué entrega | Texto y archivos sueltos | Cambios aplicados en el proyecto |
| Corre comandos y pruebas | No | Sí |
| Instrucciones fijas | Las repetís en cada chat | Las lee de un archivo CLAUDE.md en cada sesión |

La diferencia práctica: en el chat, Claude sabe lo que le contás. En Claude Code, sabe lo que está guardado en la carpeta.

## Cómo instalar Claude Code

Según la [documentación oficial](https://code.claude.com/docs/en/overview), Claude Code corre en cuatro lugares: la app de escritorio, la terminal, editores como VS Code y JetBrains, y el navegador en claude.ai/code. Todos usan el mismo motor, así que lo que configures en uno sirve en los otros.

Para usarlo necesitás un plan pago. A diciembre de 2026, la [página de precios de Claude](https://claude.com/pricing) lo incluye en Pro, Max, Team y Enterprise, y no en el plan gratis.

### Desde la app de escritorio (sin terminal)

Es lo que recomiendo si no programás:

1. Bajá la app de Claude para Mac o Windows desde [claude.ai/download](https://claude.ai/download).
2. Iniciá sesión con tu cuenta.
3. Entrá a la pestaña **Code** y abrí tu proyecto.

### Desde la terminal

Si ya usás la terminal, la instalación es un comando. En Mac o Linux:

```
curl -fsSL https://claude.ai/install.sh | bash
```

En Windows, desde PowerShell:

```
irm https://claude.ai/install.ps1 | iex
```

Después entrás a la carpeta del proyecto y escribís `claude`. La primera vez te pide iniciar sesión.

## Primeros pedidos útiles en Claude Code

Con la carpeta abierta, estos son los pedidos con los que arrancaría:

- **"Explicame qué hay en esta carpeta y para qué sirve cada parte."** Sirve para proyectos heredados o para entender lo que armó otra persona.
- **"Armá una página con [lo que quieras] y mostrámela funcionando."** El "mostrámela funcionando" obliga a que la pruebe.
- **"Antes de hacer nada, contame tu plan."** Corregir el plan cuesta un mensaje; corregir lo construido, una tarde.
- **"Revisá que no haya claves ni contraseñas en el código."** Conviene correrlo antes de publicar cualquier cosa.

Si te cuesta escribir el pedido, el [generador de prompts](/herramientas/generador-de-prompts/) te ayuda a ordenarlo. Y si querés el recorrido completo de una idea a una app publicada, está en [cómo crear una app con IA sin saber programar](/blog/crear-app-con-claude-sin-saber-programar/).

## Buenas prácticas con Claude Code

### Un CLAUDE.md con las reglas del proyecto

CLAUDE.md es un archivo de texto en la raíz del proyecto que Claude Code lee al empezar cada sesión. Ahí van las reglas que no querés repetir: cómo se prueba, qué no se toca, qué errores ya pasaron. El comando `/init` genera una primera versión a partir de lo que hay en la carpeta, y la [guía de buenas prácticas](https://code.claude.com/docs/en/best-practices) recomienda mantenerlo corto.

### Planificar antes de construir

En todo pedido que no sea trivial, primero el plan y después el código. Leés el plan, corregís lo que no cierra y recién ahí le das el OK.

### Pedir pruebas, no promesas

"Listo" no alcanza. Pedile la evidencia: qué comando corrió y qué salió, o la pantalla funcionando. La documentación oficial recomienda lo mismo. En mis proyectos es regla: nada se da por terminado sin una prueba.

### Una tarea por conversación

Cuando pasás a algo que no tiene relación, usá `/clear` para empezar de cero. Si corregiste lo mismo dos veces y sigue mal, también conviene empezar de nuevo con un pedido mejor escrito que agregar una tercera corrección.
