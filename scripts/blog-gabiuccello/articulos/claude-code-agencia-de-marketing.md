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
  "pregunta": "¿Cómo se usa Claude Code en una agencia de marketing?",
  "description": "Cómo está armado el sistema con el que opero Worker: historial por cliente, conectores a las cuentas, skills y las reglas que evitan que Claude invente.",
  "intro": "En Worker, la agencia que fundé, uso Claude Code para operar: lee el historial de cada cliente, consulta las cuentas de anuncios, escribe entregables y deja anotado lo que hizo. Para que eso funcione con clientes de verdad tuve que ordenar la información y ponerle límites, porque una IA suelta inventa números y decide cosas que no le tocan. Te cuento cómo quedó armado.",
  "corto": [
    "Cada cliente tiene una ficha y un registro de todo lo que se hizo, y Claude Code los lee antes de opinar.",
    "Está conectado a las herramientas de la agencia, así que los datos los consulta en la fuente.",
    "La forma de trabajar de la agencia está escrita en skills, que son procesos que Claude sigue en cada pedido.",
    "La plata, los anuncios y los mensajes a clientes siguen pasando por una persona."
  ],
  "faq": [
    ["¿Qué diferencia hay entre Claude Code y el chat de Claude?", "El chat responde con lo que le pegás en la conversación. Claude Code trabaja sobre carpetas y archivos de tu compu, corre comandos y se conecta a otras herramientas, así que puede leer el historial completo de un cliente antes de responder sin depender de lo que te acuerdes de contarle."],
    ["¿Es seguro darle acceso a las cuentas de anuncios?", "Yo tengo los conectores en solo lectura por defecto. Para modificar algo hace falta una autorización explícita, y para publicar anuncios o cambiar presupuestos tengo que dar el OK en cada caso. Las claves viven fuera de las notas y Claude no las lee."],
    ["¿Sirve si no sé programar?", "Sí, todo lo que describo se arma con pedidos en castellano. Saber programar ayuda a entender qué pasa por detrás, pero las reglas importantes, como no inventar métricas o pedir permiso antes de gastar, se escriben en lenguaje común."],
    ["¿Reemplaza al equipo de la agencia?", "No. En Worker somos 5, y Claude nos saca de encima la parte repetitiva, como buscar datos, armar borradores, contar caracteres o registrar lo hecho. Qué recomendarle a un cliente lo sigue decidiendo el equipo."]
  ],
  "cta": {
    "titulo": "¿Querés armar algo así en tu negocio?",
    "texto": "En una consultoría 1:1 de 60 minutos repasamos cómo trabaja tu equipo y elegimos qué procesos conviene pasarle a Claude primero.",
    "boton": "Ver la consultoría",
    "url": "/consultoria.html?utm_source=blog&utm_medium=articulo&utm_campaign=claude-code-agencia"
  }
}
---
## Qué es Claude Code y por qué lo uso en vez del chat

[Claude Code](https://docs.claude.com/en/docs/claude-code/overview) es la versión de Claude que trabaja sobre carpetas y archivos. Lee documentos, los modifica, corre comandos y se conecta a otras herramientas. En el chat, Claude sabe lo que le pegás; acá sabe todo lo que está guardado en la carpeta.

Para una agencia es una diferencia grande. Si le contestás a un cliente sin mirar su historial, le contestás algo genérico. Con el historial a mano, Claude sabe qué se probó, qué funcionó y qué se le prometió.

## La base de Claude Code en la agencia: una carpeta por cliente

Todo arranca en una bóveda de notas en [Obsidian](https://obsidian.md/), que por dentro son archivos de texto comunes. Cada cliente tiene **una ficha**, con el negocio, los objetivos, las cuentas y las reglas propias de ese cliente, y **un registro de trabajo**, donde cada acción queda anotada con fecha: qué se cambió, por qué y qué falta.

La primera regla que tiene Claude en sus instrucciones es que antes de opinar sobre un cliente lee su ficha y su registro, y que si no los leyó, no opina. Parece obvio, pero así se evita la mayoría de los errores de una agencia, que son recomendar algo que ya se probó o contradecir lo que se acordó la semana anterior.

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

Los conectores vienen con la regla más importante de todo el sistema: **ningún número sale de memoria**. Si Claude no consultó el dato en una fuente en esa misma sesión, no lo escribe. Con las afirmaciones pasa igual. Antes de decir que algo "no existe" o "no está configurado" lo tiene que verificar, y si no puede, lo aclara.

## Skills: el conocimiento de la agencia en archivos

Una skill es un proceso escrito. Hay una que explica cómo se arma un deck de copies para Meta, otra cómo se lee un reporte de Search Console, otra cómo se diagnostica una cuenta que dejó de vender. Hoy son más de 150.

En cada pedido, un control automático sugiere cuáles aplican, Claude lee la que corresponde, la sigue y al entregar dice cuál usó. Entonces un copy armado un martes a la noche respeta las mismas reglas que uno armado por el mejor redactor del equipo: el largo de cada campo se cuenta con código, no hay frases hechas y está escrito en el registro del cliente.

## Claude Code con dos modelos según la tarea

Para leer, buscar y ejecutar tareas cerradas uso Sonnet, que es rápido y económico. Cuando la tarea necesita criterio (copies, propuestas, estrategia, diagnóstico) paso a Opus. Así gasto menos en lo mecánico y guardo el modelo más capaz para lo que lo necesita.

## Lo que no delego

Hay tres cosas que Claude no hace sin una persona:

1. **Gastar plata.** Para cambiar un presupuesto o activar una campaña tengo que darle el OK, cambio por cambio.
2. **Publicar anuncios.** Los puede dejar cargados en pausa, y el equipo decide cuándo se prenden.
3. **Hablar con clientes.** Escribe borradores, pero lo que sale hacia afuera lo revisa alguien.

Además, ningún dato personal de los clientes de nuestros clientes (nombres, teléfonos, mails) entra en las notas ni en las respuestas.

Con este mismo sistema construyo software sin escribir código, y eso lo cuento en [cómo crear una app con IA sin saber programar](/blog/crear-app-con-claude-sin-saber-programar/). El resto de los procesos está en [el blog](/blog/).
