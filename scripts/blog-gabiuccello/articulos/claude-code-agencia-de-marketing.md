---
{
  "slug": "claude-code-agencia-de-marketing",
  "par": "claude-code-for-marketing",
  "fecha": "2026-12-22",
  "orden": 2,
  "minutos": 8,
  "tema": "IA en la agencia",
  "keyword": "claude code",
  "title": "Cómo uso Claude Code para manejar una agencia de marketing",
  "h1": "Cómo uso Claude Code para manejar una agencia de marketing",
  "description": "Cómo está armado el sistema con el que opero Worker: historial por cliente, conectores a las cuentas, skills y las reglas que evitan que Claude invente.",
  "intro": "En Worker, la agencia que fundé, Claude Code no es un chat al que le pido textos. Es el lugar desde donde opero: lee el historial de cada cliente, consulta las cuentas de anuncios, escribe entregables y deja registrado lo que hizo. Te cuento cómo está armado y qué reglas le puse para que no invente números ni decida por mí.",
  "corto": [
    "Claude Code trabaja sobre archivos: cada cliente tiene una ficha y un registro de todo lo que se hizo.",
    "Se conecta a las herramientas de la agencia para consultar datos reales en vez de adivinarlos.",
    "El conocimiento de la agencia vive en skills: procesos escritos que Claude aplica en cada pedido.",
    "Plata, anuncios y mensajes a clientes siguen pasando por una persona."
  ],
  "faq": [
    ["¿Qué diferencia hay entre Claude Code y el chat de Claude?", "El chat responde con lo que le pegás en la conversación. Claude Code trabaja sobre carpetas y archivos de tu compu, corre comandos y se conecta a otras herramientas. Por eso puede leer el historial completo de un cliente antes de responder, en vez de depender de lo que te acuerdes de contarle."],
    ["¿Es seguro darle acceso a las cuentas de anuncios?", "En mi caso los conectores son de solo lectura por defecto. Para modificar algo hace falta una autorización explícita, y publicar anuncios o cambiar presupuestos exige mi OK en cada caso. Las claves viven fuera de las notas y Claude no las lee."],
    ["¿Sirve si no sé programar?", "Sí. Todo lo que describo se arma con pedidos en castellano. Saber programar ayuda a entender qué pasa por detrás, pero las reglas importantes, como no inventar métricas o pedir permiso antes de gastar, se escriben en lenguaje común."],
    ["¿Reemplaza al equipo de la agencia?", "No. En Worker trabajamos más de 20 profesionales. Claude se lleva la parte repetitiva: buscar datos, armar borradores, contar caracteres, registrar lo hecho. El criterio sobre qué recomendarle a un cliente sigue siendo del equipo."]
  ],
  "cta": {
    "titulo": "¿Querés armar algo así en tu negocio?",
    "texto": "En una consultoría 1:1 de 60 minutos vemos qué procesos de tu equipo conviene pasar a Claude primero y en qué orden.",
    "boton": "Ver la consultoría",
    "url": "/consultoria.html?utm_source=blog&utm_medium=articulo&utm_campaign=claude-code-agencia"
  }
}
---
## Qué es Claude Code y por qué lo uso en vez del chat

[Claude Code](https://docs.claude.com/en/docs/claude-code/overview) es la versión de Claude que trabaja sobre carpetas y archivos. Lee documentos, los modifica, corre comandos y se conecta a otras herramientas. La diferencia con el chat es la memoria de trabajo: en el chat, Claude sabe lo que le pegás; en Claude Code, sabe lo que está guardado en la carpeta.

En una agencia eso cambia todo. Una respuesta a un cliente sin su historial es una respuesta genérica. Con el historial, Claude sabe qué se probó, qué funcionó y qué se le prometió.

## La base de Claude Code en la agencia: una carpeta por cliente

Todo arranca en una bóveda de notas en [Obsidian](https://obsidian.md/), que son archivos de texto comunes. Cada cliente tiene dos archivos centrales:

- **Una ficha** con el negocio, los objetivos, las cuentas y las reglas propias de ese cliente.
- **Un registro de trabajo**, donde cada acción queda anotada con fecha: qué se cambió, por qué y qué falta.

La regla número uno está escrita en las instrucciones de Claude: antes de opinar sobre un cliente, lee su ficha y su registro. Sin eso, no opina. Parece obvio, pero es lo que evita la mayoría de los errores de una agencia: recomendar algo que ya se probó o contradecir lo que se acordó la semana anterior.

## Conectores: Claude consulta, no adivina

Claude Code se conecta a las herramientas que usamos todos los días:

| Necesidad | Herramienta |
|---|---|
| Métricas, leads y alertas de todos los clientes | Worker Brain, el sistema propio de la agencia |
| Anuncios | Meta Ads |
| Correo y agenda | Gmail y Google Calendar |
| Archivos de clientes | Google Drive |
| Clientes y oportunidades | El CRM |
| Tiendas | Shopify |
| Webs y bases de datos | Vercel y Supabase |
| Lo que no tiene conexión directa | El navegador |

La regla que acompaña a los conectores es la más importante del sistema: **ningún número sale de memoria**. Si un dato no viene de una fuente que Claude consultó en esa misma sesión, no se escribe. Y antes de afirmar que algo "no existe" o "no está configurado", lo verifica. Si no puede, lo dice.

## Skills: el conocimiento de la agencia en archivos

Una skill es un proceso escrito: cómo se arma un deck de copies para Meta, cómo se lee un reporte de Search Console, cómo se diagnostica una cuenta que dejó de vender. Hoy son más de 150.

En cada pedido, un control automático sugiere qué skills aplican. Claude lee la que corresponde y la sigue. Cuando entrega, nombra cuál usó. Así, un copy armado un martes a la noche respeta las mismas reglas que uno armado por el mejor redactor del equipo: largo de cada campo contado con código y no a ojo, sin frases hechas, en el registro del cliente.

## Claude Code con dos modelos según la tarea

No todo pedido necesita el mismo nivel de razonamiento. Para leer, buscar y ejecutar tareas cerradas uso Sonnet, que es rápido y económico. Para lo que necesita criterio (copies, propuestas, estrategia, diagnóstico) paso a Opus. Elegir el modelo por tarea baja el costo sin bajar la calidad donde importa.

## Lo que no delego

Hay tres cosas que Claude no hace sin una persona:

1. **Gastar plata.** Cambiar un presupuesto o activar una campaña exige mi OK explícito, cambio por cambio.
2. **Publicar anuncios.** Claude puede cargarlos en pausa; prenderlos es decisión del equipo.
3. **Hablar con clientes.** Claude escribe borradores. Lo que sale hacia afuera lo revisa alguien.

Además, ningún dato personal de los clientes de nuestros clientes (nombres, teléfonos, mails) entra en las notas ni en las respuestas.

Este mismo sistema es el que uso para construir software sin escribir código. Lo cuento en [cómo crear una app con IA sin saber programar](/blog/crear-app-con-claude-sin-saber-programar/). El resto de los procesos está en [el blog](/blog/).
