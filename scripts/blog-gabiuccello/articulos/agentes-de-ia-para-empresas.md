---
{
  "slug": "agentes-de-ia-para-empresas",
  "par": "ai-agents-for-business",
  "fecha": "2027-01-04",
  "orden": 1,
  "minutos": 7,
  "tema": "IA en empresas",
  "keyword": "agentes de ia",
  "title": "Agentes de IA para empresas: qué son y qué automatizar",
  "h1": "Agentes de IA para empresas: qué son y qué automatizar primero",
  "pregunta": "¿Qué son los agentes de IA para empresas y qué conviene automatizar primero?",
  "description": "Qué es un agente de IA, en qué se diferencia de un chatbot y de una automatización, qué tengo andando en mi agencia y qué no le dejo decidir solo.",
  "intro": "Los agentes de IA son programas a los que les das un objetivo y ellos deciden qué pasos seguir y qué herramientas usar (archivos, cuentas, sistemas) para cumplirlo. Si tenés una empresa, conviene empezar por el trabajo repetitivo que se apoya en datos, y dejar para el final la plata y la conversación con clientes. En Worker, la agencia que fundé, trabajo con uno todos los días, así que te cuento qué hace, qué no lo dejo hacer y cuándo te alcanza con algo más simple.",
  "corto": [
    "Un chatbot te responde, una automatización sigue siempre el mismo camino y un agente decide los pasos para llegar a un objetivo.",
    "Para muchas tareas te alcanza con una automatización simple, que es más barata y más predecible.",
    "Conviene empezar por lo repetitivo que usa datos, como juntar métricas, revisar cuentas o armar borradores.",
    "Gastar plata, publicar y hablar con clientes siguen pasando por una persona."
  ],
  "faq": [
    ["¿Cuál es la diferencia entre un agente de IA y un chatbot?", "El chatbot responde mensajes con lo que sabe o con lo que le pegás. El agente abre archivos, consulta sistemas, corre comandos y va decidiendo el próximo paso según lo que encuentra, hasta que termina la tarea o frena para pedirte permiso."],
    ["¿Necesito un agente o me alcanza con una automatización?", "Si el proceso es siempre igual (llega un formulario, se carga en el CRM, sale un mail), te alcanza con una automatización. El agente sirve cuando cada caso pide criterio: leer un historial, comparar datos y decidir qué revisar."],
    ["¿Es riesgoso darle acceso a sistemas de la empresa?", "Sí, si no le ponés límites. Yo tengo los accesos en solo lectura por defecto, y cualquier cambio que toque plata, anuncios activos o mensajes hacia afuera necesita que una persona lo apruebe en cada caso."],
    ["¿Por dónde arranca una pyme?", "Por una tarea que hoy alguien hace todas las semanas, con datos que ya existen y un resultado fácil de revisar. Puede ser un resumen semanal de ventas o la revisión de las campañas activas."]
  ],
  "cta": {
    "titulo": "¿Querés saber qué agente armar primero en tu empresa?",
    "texto": "En una consultoría 1:1 de 60 minutos repasamos tus procesos, elegimos cuál conviene pasarle primero a un agente de IA y definimos qué límites ponerle.",
    "boton": "Ver la consultoría",
    "url": "/consultoria.html?utm_source=blog&utm_medium=articulo&utm_campaign=agentes-de-ia-para-empresas"
  }
}
---
## Qué son los agentes de IA (y qué no son)

Hoy se le dice "agente" a casi cualquier cosa con IA adentro, así que conviene separar tres herramientas que se confunden:

| | Chatbot | Automatización | Agente de IA |
|---|---|---|---|
| Qué hace | Responde mensajes | Sigue un camino fijo, paso por paso | Decide los pasos para llegar a un objetivo |
| Quién define el camino | Nadie, responde lo que le preguntan | Una persona, de antemano | El modelo, según lo que va encontrando |
| Usa herramientas | Pocas o ninguna | Las que le conectaste, siempre igual | Las que necesita en cada caso |
| Ejemplo | Responder preguntas frecuentes en la web | Un formulario que se carga solo en el CRM | Revisar la cuenta de un cliente y armar el informe |

Anthropic, la empresa detrás de Claude, hace la misma distinción en su guía sobre [cómo construir agentes efectivos](https://www.anthropic.com/engineering/building-effective-agents): los flujos de trabajo siguen caminos definidos en código, y los agentes dirigen ellos mismos sus pasos y el uso de herramientas. La misma guía recomienda empezar por la solución más simple y sumar complejidad solo cuando hace falta.

Si te vas a llevar una sola cosa de este artículo, que sea esa recomendación. Muchas tareas que hoy se venden como "agentes de IA" son automatizaciones con un modelo de lenguaje en el medio, y está bien que lo sean, porque salen más baratas y fallan menos.

## Qué agentes de IA tengo andando en Worker

En Worker somos 5 y llevamos más de 100 clientes en la historia de la agencia. Uso dos sistemas, y solo uno de los dos es un agente.

### Worker Brain: datos y alertas

Worker Brain es el sistema propio de la agencia y junta en un solo lugar las cuentas de 45 clientes. Trae los datos de ocho integraciones, guarda una copia por día, dispara alertas por canal, manda resúmenes a Slack y tiene un analista con IA al que le podés preguntar por los datos de cada cliente.

Las alertas de Brain son reglas comunes, sin ningún agente atrás. Si una métrica cruza un umbral, la alerta sale, y así las quiero, porque una alerta tiene que ser predecible. La IA entra después, cuando alguien del equipo le pregunta al analista por qué pasó algo.

### Claude Code: el agente que opera

El agente propiamente dicho es [Claude Code](https://code.claude.com/docs/en/overview), la versión de Claude que trabaja sobre carpetas, corre comandos y se conecta a otras herramientas. Desde ahí opero la agencia: lee la ficha y el registro de cada cliente, consulta los datos del Brain y de las cuentas de anuncios, arma entregables y deja anotado qué hizo. Lo cuento con detalle en [cómo uso Claude Code para manejar una agencia](/blog/claude-code-agencia-de-marketing/).

Que es un agente se nota en cómo le pido las cosas. A una automatización le tendría que decir "abrí este archivo, después este otro". A Claude le digo "revisá cómo viene este cliente" y él decide qué leer, qué consultar y qué falta verificar.

## Qué conviene automatizar primero con agentes de IA

Yo busco tareas repetitivas, que usen datos que ya existen y que den un resultado que una persona pueda revisar rápido.

La primera de mi lista es **juntar datos de varias fuentes**, como las métricas de anuncios, las ventas de la tienda y los leads del CRM. Es trabajo mecánico y el agente lo hace sin cansarse. También sirve para **revisar contra una regla escrita**: que los textos de un anuncio respeten el largo de cada campo, que una campaña tenga el seguimiento bien puesto, que un informe use los números de la fuente.

Después vienen **los borradores** de reportes, propuestas y respuestas. El agente escribe la primera versión con el historial completo adelante, y la persona corrige y decide. Y le dejaría también **el registro** de cada acción, con fecha y motivo, porque es algo que nadie hace a mano con constancia.

Si tu tarea cambia cada vez, no tiene datos detrás o nadie puede revisar el resultado, todavía no se la daría a un agente.

## Lo que no delego

Hay tres cosas que en Worker ningún agente hace sin una persona. La primera es **gastar plata**: para cambiar un presupuesto o activar una campaña tengo que dar el OK, cambio por cambio. La segunda es **publicar**, porque el agente puede dejar un anuncio cargado en pausa, pero prenderlo lo decide el equipo. Y la tercera es **hablar con clientes**. Los borradores los escribe él, y lo que sale hacia afuera lo revisa alguien.

Tampoco entran datos personales de los clientes de nuestros clientes en las notas ni en las respuestas.

## Riesgos de los agentes de IA en una empresa

La guía de Anthropic avisa que más autonomía significa más costo y la posibilidad de que los errores se acumulen, paso tras paso. Recomienda probar en entornos aislados y poner límites claros. En la práctica, los riesgos que veo son estos:

- **Que invente datos.** Un agente que no encuentra un número puede completarlo. Por eso mi regla es que ningún número sale de memoria, y si no viene de una fuente consultada en esa sesión, no se escribe.
- **Que afirme sin verificar.** Te puede decir "esa campaña no existe" y estar equivocado. Antes de afirmar algo así tiene que verificarlo, o decir que no pudo.
- **Que tenga permisos de más.** Si le das acceso de escritura donde no hacía falta, corrés un riesgo gratis. Yo le doy lectura por defecto y escritura solo con autorización.
- **Que salga caro.** Un agente que da vueltas consume más que una automatización que hace un solo paso, así que elijo el modelo según la tarea.

Si querés ver cómo se arma este tipo de reglas, está en [cómo crear una app con IA sin saber programar](/blog/crear-app-con-claude-sin-saber-programar/).
