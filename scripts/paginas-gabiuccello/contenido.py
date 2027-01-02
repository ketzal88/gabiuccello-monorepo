"""Textos de las cuatro páginas. Precios y condiciones salen de consultoria.html, curso.html y kit-construi-con-ia/ (leídos el 2027-01-01):
si cambian allá, cambiar acá. Voz: Worker Brain/Proyectos/gabiuccello-brand-manual/VOZ.md"""
AGENDA = "https://calendar.app.google/CNcFZZSyVmyijV9j7"
LLAMADA = "https://calendar.app.google/Eo3YfiNsUt7Au1s8A"
KIT = "/kit-construi-con-ia/"

PAGINAS = [
dict(
  ruta="consultoria/ecommerce", migas=[("Consultoría", "/consultoria.html")], corto="Consultoría de ecommerce",
  title="Consultor de ecommerce en Argentina, 1:1 · Gabi Uccello",
  desc="Gabi Uccello, consultor de ecommerce en Buenos Aires. Sesión 1:1 por videollamada para dueños de tiendas online: diagnóstico y plan por escrito. USD 400.",
  kicker="Consultoría de ecommerce · Argentina",
  h1='Consultor de ecommerce para tu <span class="hl">tienda online.</span>',
  lead="Soy Gabi Uccello, consultor de ecommerce en Buenos Aires. Nos juntamos una hora por videollamada, miramos los números de tu tienda y salís con un plan de qué hacer primero. Atiendo a tiendas de toda la Argentina.",
  card=("USD 400", "Sesión única de 60 minutos", ["Miramos juntos tienda, anuncios y mails", "Te llevás de 3 a 5 acciones, en orden", "Te queda la grabación", "A las 48 horas te mando el resumen escrito", "Si no te sirve, te devuelvo la plata"]),
  cta=("Agendá tu sesión", AGENDA), cta_final="Agendá tu sesión · USD 400",
  bloques=[
   dict(tipo="cards", kicker="Para quién es", h2='Para el que ya vende y <span class="grad">no sabe qué tocar.</span>',
     lead="Una tienda online te da datos de sobra, y lo que cuesta es decidir cuál mirar primero. Si te pasa algo de esto, la sesión te sirve.", items=[
     ("Vendés, pero hace meses que no crecés", "Subís la inversión y las ventas quedan parecidas. Vemos si el freno está en el anuncio, en la ficha del producto o en el checkout."),
     ("Meta dice una cosa y la tienda otra", "Comparamos lo que declara cada plataforma con los pedidos reales, porque Meta y Google se pueden anotar la misma venta."),
     ("Pagás una agencia y no sabés si está bien", "Revisamos lo que te reportan y te digo qué les preguntaría yo si la tienda fuera mía."),
     ("Estás por abrir la tienda", "Ordenamos plataforma, precios y margen antes de que pongas el primer peso en publicidad."),
   ]),
   dict(tipo="texto", kicker="Qué miramos", h2="Por dónde arranco cuando veo una tienda", ps=[
     "Primero miro el margen. Con el precio, el costo del producto, el envío y la comisión del medio de pago se calcula cuánto podés pagar por una venta sin perder plata. Si ese número no está claro, cualquier decisión sobre los anuncios es a ciegas. Lo podés ir sacando antes con la <a href=\"/herramientas/calculadora-roas/\">calculadora de ROAS</a>, que es gratis.",
     "Después sigo el camino de la compra: cuánta gente entra, cuánta ve un producto, cuánta agrega al carrito y cuánta paga. Donde se cae más gente de la esperable suele estar el problema, y muchas veces se arregla en la tienda, sin gastar más en publicidad.",
     "Recién ahí abro Meta y Google. Reviso que las compras se midan una sola vez, qué anuncios traen pedidos y cuánto se está yendo en búsquedas de tu propia marca. También miro los mails, porque el carrito abandonado y la bienvenida le venden a gente por la que ya pagaste.",
   ]),
   dict(tipo="pasos", kicker="Cómo funciona", h2='Qué pasa <span class="grad">desde que agendás.</span>', items=[
     ("Elegís el horario", "La confirmación te llega por mail."),
     ("Me contestás cuatro preguntas", "Son sobre tu negocio. Con eso llego a la llamada sabiendo de qué se trata."),
     ("Hablamos 60 minutos", "Compartís pantalla, vemos la tienda y armamos el plan ahí mismo."),
     ("Te llega el resumen", "A las 48 horas lo tenés por escrito, con los links de lo que haya salido."),
   ]),
   dict(tipo="tabla", kicker="Opciones", h2="Consultoría, curso o agencia", lead="Las tres cosas las hago yo o mi equipo, así que te cuento cuándo elegiría cada una.",
     cab=["Opción", "Precio", "Cuándo conviene"], filas=[
     ["Consultoría 1:1", "USD 400 por sesión", "Tenés quién ejecute y necesitás decidir qué va primero"],
     ['<a href="/curso.html">Curso de ecommerce</a>', "USD 47, o USD 197 con una sesión de 45 minutos", "Manejás el marketing vos y querés un sistema para todos los meses"],
     ['<a href="https://worker.ar" target="_blank" rel="noopener">Worker</a>, mi agencia', "Se cotiza después de un diagnóstico gratis", "Ya vendés y querés que otro se ocupe de anuncios, mails y tienda"],
   ]),
   dict(tipo="sobre", h2="Quién te va a atender", ps=[
     "Hago marketing digital hace 17 años. En el medio fui <b>programador senior en JavaScript</b> y después fundé Worker, una agencia de marketing para ecommerce donde hoy somos <b>5 personas</b>. Por la agencia pasaron más de 100 clientes.",
     "También llevo una tienda propia desde cero y voy contando en <a href=\"https://www.instagram.com/gabiuccello/\" target=\"_blank\" rel=\"noopener\">Instagram</a> lo que sale bien y lo que no. El arranque está escrito en <a href=\"/blog/tienda-online-con-claude/\">cómo armé una tienda online con Claude</a>.",
   ]),
  ],
  faq=[
   ("¿Cuánto cuesta una consultoría de ecommerce?", "USD 400 por una sesión única de 60 minutos. Incluye la grabación y un resumen escrito que te mando a las 48 horas."),
   ("¿Atendés tiendas de fuera de Buenos Aires?", "Sí. Las sesiones son por videollamada, así que da lo mismo si estás en Córdoba, Rosario, Mendoza o en otro país."),
   ("¿Trabajás con Tiendanube y con Shopify?", "Sí, con las dos. En la agencia manejamos tiendas en ambas plataformas, y en la sesión también podemos ver cuál te conviene si todavía no elegiste."),
   ("¿Qué tengo que tener listo para la sesión?", "Acceso a tu tienda y a tus cuentas de anuncios, para abrirlas durante la llamada. No hace falta que me pases claves: compartís pantalla y lo miramos juntos."),
   ("¿Después me ayudás a aplicarlo?", "La consultoría termina con el plan y el resumen. Si querés que alguien se ocupe todos los meses, eso lo hace Worker, mi agencia, y se cotiza aparte."),
   ("¿Y si no me sirve?", "Te devuelvo la plata. Si terminamos la hora y no tenés claro qué hacer, en qué orden y con qué herramientas, no tiene sentido que la pagues."),
  ],
  final=('Mostrame tu tienda <br><span class="grad">y vemos qué va primero.</span>', "Una hora por videollamada, con el plan por escrito a las 48 horas."),
  servicio=dict(nombre="Consultoría de ecommerce 1:1", tipo="Consultoría de ecommerce", precio="400"),
  llms="sesión 1:1 de 60 minutos por USD 400 para dueños de tiendas online de Argentina, con Gabi Uccello, consultor de ecommerce en Buenos Aires. Diagnóstico de tienda, anuncios y mails, plan de 3 a 5 acciones, grabación y resumen escrito."),

dict(
  ruta="consultoria/ia-para-pymes", migas=[("Consultoría", "/consultoria.html")], corto="Consultoría de IA para pymes",
  title="Consultor de IA para pymes en Argentina · Gabi Uccello",
  desc="Gabi Uccello, consultor de inteligencia artificial para pymes en Buenos Aires. En una sesión 1:1 elegimos qué tareas automatizar y con qué. USD 400.",
  kicker="Consultoría de IA para pymes · Argentina",
  h1='Consultor de inteligencia artificial para <span class="hl">tu pyme.</span>',
  lead="Soy Gabi Uccello, consultor de inteligencia artificial para pymes en Buenos Aires. En una hora repasamos cómo trabaja tu equipo, elegimos qué tareas le pasaría a una IA y te digo con qué herramienta empezar.",
  card=("USD 400", "Sesión única de 60 minutos", ["Lista de tareas que conviene automatizar", "Cuál va primero y con qué herramienta", "Qué dejar en manos de una persona", "Grabación y resumen escrito a las 48 horas", "Si no te sirve, te devuelvo la plata"]),
  cta=("Agendá tu sesión", AGENDA), cta_final="Agendá tu sesión · USD 400",
  bloques=[
   dict(tipo="cards", kicker="Para quién es", h2='Para empresas donde <span class="grad">se copia y se pega mucho.</span>',
     lead="Trabajo sobre todo con pymes de 20 a 100 personas, y también con negocios más chicos donde todo pasa por el dueño.", items=[
     ("Los presupuestos salen a mano", "Alguien abre la planilla, busca el precio y arma el PDF. Eso se puede armar solo a partir de tres o cuatro datos."),
     ("Los pedidos llegan por WhatsApp", "Vienen sin dirección o con productos que ya no hay, y una persona se pasa el día preguntando lo que falta."),
     ("Cada uno usa ChatGPT por su lado", "Nadie sabe qué datos se cargan ni si lo que contesta está bien. Conviene ponerse de acuerdo antes de sumar más."),
     ("Compraste un sistema que nadie usa", "Antes de comprar otro, vemos si el problema era la herramienta o el proceso que había abajo."),
   ]),
   dict(tipo="texto", kicker="Cómo elijo", h2="Qué tarea conviene automatizar primero", ps=[
     "Busco una tarea que se repita todas las semanas, que siga siempre los mismos pasos y que, si sale mal, alguien lo note antes de que llegue al cliente. Con esas tres condiciones se puede probar rápido y el error cuesta poco.",
     "Dejo para más adelante lo que mueve plata o le habla directo a un cliente. En mi agencia la IA prepara los anuncios y los borradores, pero el presupuesto y lo que sale hacia afuera lo aprueba una persona. Lo conté con detalle en <a href=\"/blog/claude-code-agencia-de-marketing/\">cómo uso Claude Code para manejar una agencia</a>.",
     "Muchas veces no hace falta comprar nada nuevo. Con un plan pago de Claude o de ChatGPT, las instrucciones bien escritas y los archivos ordenados, una persona del equipo ya puede sacarse de encima varias horas de trabajo. Cuando eso queda corto, ahí sí tiene sentido pensar en un sistema propio.",
   ]),
   dict(tipo="cards", kicker="Cosas que armé", h2='Tres ejemplos <span class="grad">que están en uso.</span>', cols=3, lead="Son sistemas que hice con IA para mi agencia y para clientes. Sirven para darse una idea de qué se puede pedir.", items=[
     ("Presupuestos de cartelería", "En Aires Publicidad los presupuestos salen en PDF, con la marca y listos para mandar. El vendedor recupera 56 horas por mes."),
     ("Pedidos de un restaurante", "En Sagrado Sushi la carta arma el mensaje, el pedido llega completo por WhatsApp y la comanda se imprime sola."),
     ("El tablero de la agencia", "Worker Brain junta todos los días los datos de anuncios, tienda y mails de cada cliente, y avisa por Slack cuando algo se desvió."),
   ]),
   dict(tipo="pasos", kicker="Cómo funciona", h2='Qué pasa <span class="grad">desde que agendás.</span>', items=[
     ("Elegís el horario", "La confirmación te llega por mail."),
     ("Me contestás cuatro preguntas", "Ahí me contás qué tareas le llevan más tiempo a tu equipo."),
     ("Hablamos 60 minutos", "Repasamos esas tareas y probamos alguna en el momento, si da."),
     ("Te llega el resumen", "A las 48 horas lo tenés por escrito, para pasárselo al que lo va a hacer."),
   ]),
   dict(tipo="sobre", h2="Por qué te puedo ayudar con esto", ps=[
     "Hago marketing digital hace 17 años y en el medio fui <b>programador senior en JavaScript</b>. Si te digo que algo se puede automatizar, es porque sé cómo se hace.",
     "Hoy uso IA todos los días en Worker, la agencia que fundé, donde somos <b>5 personas</b>. Los proyectos que hice están en <a href=\"https://beastmachine.space/es/\" target=\"_blank\" rel=\"noopener\">beastmachine.space</a>.",
   ]),
  ],
  faq=[
   ("¿Cuánto cuesta una consultoría de IA para una pyme?", "La sesión sale USD 400 y dura 60 minutos. Si después querés que te arme un sistema, eso se cotiza aparte según lo que haga falta."),
   ("¿Necesito tener a alguien de sistemas?", "No para empezar. Las primeras tareas se resuelven con herramientas que se usan escribiendo en castellano. Si algo necesita programación, te lo digo en la sesión."),
   ("¿Es seguro cargar datos de la empresa en una IA?", "Depende del plan y de cómo lo configures. En la sesión vemos qué datos se pueden cargar, cuáles no y qué reglas le dejaría escritas al equipo."),
   ("¿Trabajás solo en Buenos Aires?", "Estoy en Buenos Aires, pero las sesiones son por videollamada y atiendo a empresas de todo el país y de afuera."),
   ("¿También capacitás al equipo?", 'Sí, es un servicio aparte. Está explicado en la página de <a href="/consultoria/capacitacion-ia-empresas/">capacitación en IA para empresas</a>.'),
   ("¿Y si no me sirve?", "Te devuelvo la plata. La idea es que salgas sabiendo qué tarea automatizar primero y con qué herramienta."),
  ],
  final=('Contame qué se hace a mano <br><span class="grad">y elegimos por dónde empezar.</span>', "Una hora por videollamada, con el plan por escrito a las 48 horas."),
  servicio=dict(nombre="Consultoría de inteligencia artificial para pymes", tipo="Consultoría de inteligencia artificial", precio="400"),
  llms="sesión 1:1 de 60 minutos por USD 400 para pymes de Argentina, con Gabi Uccello, consultor de inteligencia artificial en Buenos Aires. Qué tareas automatizar primero, con qué herramienta y qué dejar en manos de una persona."),

dict(
  ruta="consultoria/capacitacion-ia-empresas", migas=[("Consultoría", "/consultoria.html")], corto="Capacitación en IA para empresas",
  title="Capacitación en IA para empresas en Argentina · Gabi Uccello",
  desc="Gabi Uccello capacita en inteligencia artificial a equipos de empresas en Argentina. Cada persona practica con su propio trabajo. Se cotiza por equipo.",
  kicker="Capacitación en IA para equipos · Argentina",
  h1='Capacitación en inteligencia artificial para <span class="hl">tu equipo.</span>',
  lead="Soy Gabi Uccello y capacito en inteligencia artificial a equipos de empresas, desde Buenos Aires y por videollamada. Cada persona trae una tarea de su puesto y termina con un asistente armado para hacerla.",
  card=("A medida", "Se cotiza según el equipo y los temas", ["Encuentros en vivo por videollamada", "Práctica con tareas reales de cada puesto", "Un asistente propio por persona", "Reglas para cuidar los datos de la empresa", "La primera llamada es gratis"]),
  cta=("Pedí la llamada gratis", LLAMADA), cta_final="Pedí la llamada gratis",
  bloques=[
   dict(tipo="cards", kicker="Para quién es", h2='Para equipos que <span class="grad">ya probaron y se quedaron ahí.</span>',
     lead="Si dos personas usan ChatGPT para todo y el resto no lo abrió nunca, la capacitación sirve para que trabajen parecido.", items=[
     ("Marketing y contenido", "Borradores, variantes de anuncios y análisis de reportes, sin que todo salga escrito igual."),
     ("Ventas y atención", "Respuestas a consultas repetidas, presupuestos y resúmenes de una conversación larga."),
     ("Administración", "Planillas, comparación de documentos y textos que hoy se arman copiando de otro."),
     ("Dirección", "Qué esperar de la IA, qué no delegarle y cómo saber si el equipo la está usando bien."),
   ]),
   dict(tipo="pasos", kicker="El programa", h2='Cuatro temas, <span class="grad">siempre con práctica.</span>', lead="Es la base desde la que armo cada capacitación. La cantidad de encuentros y los ejemplos se ajustan a tu empresa.", items=[
     ("Qué hace bien y en qué se equivoca", "Cómo funciona, explicado en simple. Cada uno elige la tarea de su trabajo que va a usar en toda la capacitación."),
     ("Cómo pedirle las cosas", "Decir qué necesitás, darle contexto, revisar la respuesta y volver a probar. Acá se aprende a detectar cuándo inventa."),
     ("Armar un asistente propio", "Con instrucciones, reglas, ejemplos y archivos, para no explicarle todo de nuevo cada vez."),
     ("Probarlo con casos reales", "Se ajusta lo que falló y se acuerdan las reglas del equipo sobre privacidad y datos de clientes."),
   ]),
   dict(tipo="texto", kicker="Antes de empezar", h2="Qué necesita la empresa", ps=[
     "Una computadora por persona y una cuenta paga de la herramienta que usemos, que puede ser Claude o ChatGPT. Ese costo va aparte y lo paga la empresa directo a cada proveedor. Si ya tienen licencias, trabajamos con esas.",
     "También necesito una charla previa con quien conozca el trabajo diario del equipo, para elegir los ejemplos. Con ejemplos ajenos la gente entiende la clase y al día siguiente vuelve a hacer todo como antes.",
     "Si lo que buscás es decidir qué automatizar y todavía no sabés si hace falta capacitar a alguien, te conviene empezar por la <a href=\"/consultoria/ia-para-pymes/\">consultoría de IA para pymes</a>, que es una sola sesión.",
   ]),
   dict(tipo="sobre", h2="Quién da la capacitación", ps=[
     "La doy yo. Hago marketing digital hace 17 años, fui <b>programador senior en JavaScript</b> y fundé Worker, una agencia donde somos <b>5 personas</b> y usamos IA todos los días para trabajar con clientes.",
     "Lo que enseño sale de ahí, incluidas las reglas que le puse a la IA después de verla inventar números. Algunas las conté en <a href=\"/blog/claude-code-agencia-de-marketing/\">cómo uso Claude Code en la agencia</a>.",
   ]),
  ],
  faq=[
   ("¿Cuánto cuesta capacitar a un equipo en IA?", "Se cotiza después de una llamada gratis, porque depende de cuántas personas son, de los temas y de la cantidad de encuentros."),
   ("¿El equipo tiene que saber de tecnología?", "No. Se trabaja escribiendo en castellano, y el programa arranca desde cero para el que nunca usó una IA."),
   ("¿Qué herramientas enseñás?", "Claude y ChatGPT. Lo que se aprende sobre cómo pedir, dar contexto y revisar sirve igual en las demás."),
   ("¿Es en vivo o son videos grabados?", "En vivo y por videollamada, porque la parte que más sirve es probar con el trabajo de cada uno y corregir en el momento."),
   ("¿Capacitás empresas de fuera de Buenos Aires?", "Sí, de cualquier provincia y también de otros países de habla hispana."),
   ("¿Qué le queda al equipo?", "Cada persona se lleva su asistente funcionando, y el equipo unas reglas comunes sobre qué se puede cargar y qué revisa siempre una persona."),
  ],
  final=('Contame cómo es tu equipo <br><span class="grad">y te armo una propuesta.</span>', "La llamada es gratis. Me contás cuántos son, qué hacen y qué probaron hasta ahora."),
  servicio=dict(nombre="Capacitación en inteligencia artificial para empresas", tipo="Capacitación en inteligencia artificial", precio=None),
  llms="capacitación en vivo por videollamada para equipos de empresas de Argentina, a cargo de Gabi Uccello. Cada persona arma un asistente para una tarea de su puesto. Se cotiza por equipo después de una llamada gratis."),

dict(
  ruta="aprender-claude-code", migas=[], corto="Aprender Claude Code",
  title="Aprender Claude Code en español sin programar · Gabi Uccello",
  desc="Cómo aprender Claude Code en español sin saber programar: qué necesitás, qué practicar la primera semana y el kit de Gabi Uccello para arrancar. USD 50.",
  kicker="Claude Code en español",
  h1='Aprender Claude Code en español, <span class="hl">sin programar.</span>',
  lead="Soy Gabi Uccello y enseño a usar Claude Code en español a gente que no programa. Con él se construyen webs, apps y automatizaciones escribiendo lo que querés. Acá tenés un camino para la primera semana y el kit que armé para no arrancar de cero.",
  card=("USD 50", "Kit Construí con IA, pago único", ["Un proyecto con las reglas ya armadas", "Guía de instalación en español, sin terminal", "10 pedidos de ejemplo para copiar", "Skills de venta y de diseño", "6 meses de actualizaciones"]),
  cta=("Ver el kit", KIT), cta_final="Ver el Kit Construí con IA · USD 50",
  bloques=[
   dict(tipo="texto", kicker="Qué es", h2="Qué vas a aprender a usar", ps=[
     "Claude Code es la herramienta de Anthropic para que Claude trabaje sobre los archivos de un proyecto. Le decís qué querés, escribe el código, lo prueba y te muestra el resultado. Se puede usar desde la app de Claude, sin abrir una terminal.",
     "Lo que cuesta aprender es a pedir y a controlar. Claude a veces da por terminado algo que no probó, y si no sabés qué preguntarle, te enterás cuando ya lo publicaste. En eso conviene poner el tiempo, mucho más que en la sintaxis. La explicación completa está en <a href=\"/blog/que-es-claude-code/\">qué es Claude Code</a>.",
   ]),
   dict(tipo="cards", kicker="Qué necesitás", h2='Tres cosas <span class="grad">antes de empezar.</span>', cols=3, items=[
     ("Un plan pago de Claude", "Claude Code viene en los planes Pro, Max, Team y Enterprise. El plan gratis no lo trae."),
     ("Una cuenta gratis de GitHub", "Ahí queda guardado tu proyecto con cada cambio, así que si algo se rompe podés volver atrás."),
     ("Una compu con Mac o Windows", "Y una idea chica, que vayas a usar vos. Con una idea enorme es difícil darse cuenta de qué falló."),
   ]),
   dict(tipo="pasos", kicker="La primera semana", h2='Qué practicar, <span class="grad">en este orden.</span>', items=[
     ("Instalalo y pedile que te explique algo", "Bajá la app, entrá a la pestaña Code, abrí una carpeta con archivos tuyos y pedile que te cuente qué hay."),
     ("Armá una página simple", "Pedile el plan antes de que construya y corregilo ahí, que cuesta un mensaje."),
     ("Hacé que lo pruebe", "Terminá cada pedido diciendo cómo se comprueba. Que te muestre la pantalla andando."),
     ("Escribí tus reglas", "Lo que tuviste que corregir dos veces va al archivo CLAUDE.md, que Claude lee al empezar cada sesión."),
   ]),
   dict(tipo="tabla", kicker="Opciones", h2="Formas de aprender Claude Code en español", lead="Podés hacerlo gratis. El kit te ahorra la parte de armar las reglas, y la sesión sirve si preferís que lo veamos juntos.",
     cab=["Opción", "Precio", "Cuándo conviene"], filas=[
     ['<a href="/blog/">Guías del blog</a>', "Gratis", "Querés entender qué es y probar por tu cuenta"],
     ['<a href="/kit-construi-con-ia/">Kit Construí con IA</a>', "USD 50, pago único", "Ya tenés una idea y querés empezar con las reglas y los controles puestos"],
     ["Kit con sesión 1:1 de una hora", "USD 100 comprados juntos", "Querés que armemos el plan de tu proyecto en una videollamada"],
     ['<a href="/consultoria/ia-para-pymes/">Consultoría de IA para pymes</a>', "USD 400", "Tenés una empresa y necesitás decidir qué tareas automatizar"],
   ]),
   dict(tipo="sobre", h2="Quién te lo enseña", ps=[
     "Empecé en marketing, después fui <b>programador senior en JavaScript</b> y fundé Worker, una agencia donde somos <b>5 personas</b>. Hoy construyo con Claude Code el software que usamos todos los días.",
     "Como programé, sé dónde se rompen las cosas. El kit tiene escritos esos controles para que Claude los siga aunque vos no los conozcas. En <a href=\"https://www.youtube.com/@gabiuccello\" target=\"_blank\" rel=\"noopener\">YouTube</a> y en Instagram voy mostrando cómo lo uso.",
   ]),
  ],
  faq=[
   ("¿Se puede usar Claude Code sin saber programar?", "Sí. Los pedidos se escriben en castellano, desde la app de Claude. Lo que tenés que aprender es a explicar qué querés y a pedir que lo pruebe."),
   ("¿Hay un curso de Claude Code en español?", "Hay varios. Lo mío es un kit: un proyecto con las reglas armadas, una guía paso a paso en español y 10 pedidos de ejemplo. Se aprende construyendo algo propio."),
   ("¿Cuánto cuesta aprender Claude Code?", "Las guías del blog son gratis y el kit sale USD 50 por única vez. Aparte necesitás un plan pago de Claude, que se le paga a Anthropic."),
   ("¿Cuánto se tarda en aprender?", "Depende de lo que quieras construir. Una página simple se puede armar el primer día. Un sistema con usuarios y pagos lleva más tiempo y conviene hacerlo por partes."),
   ("¿Sirve si uso ChatGPT?", "El kit también funciona con Codex, la herramienta de ChatGPT para construir. Las reglas y los pedidos son los mismos, aunque algunos controles se activan a mano."),
   ("¿Tengo que usar la terminal?", "Para construir con la app, no. Solo el modo noche del kit, que es opcional, pide instalar unos programas desde la terminal, y tu IA te va guiando."),
  ],
  final=('Si ya tenés la idea, <br><span class="grad">empezá por ahí.</span>', "El kit es un pago único de USD 50 y lo instalás solo, con la guía."),
  servicio=dict(nombre="Kit Construí con IA", tipo=None, precio="50"),
  llms="cómo aprender Claude Code en español sin saber programar, con Gabi Uccello: qué hace falta, qué practicar la primera semana y opciones con precio (guías gratis, kit de USD 50, kit con sesión 1:1 por USD 100)."),
]
