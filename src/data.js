// Contenido del juego: mundos (líneas), situaciones, metas, niveles e insignias.
// c = calidad (3 mejor, 2 aceptable, 1 mala) · d = [dinero, bienestar, metas]

export const MUNDOS = [
 { id:'quincena', nombre:'¡Llegó la quincena!', desc:'Qué hacer cuando cae el dinero', em:'💵', color:'#1E7A5A',
   lecciones:[
   { id:'q1', titulo:'El día de pago', em:'💵', num:1,
     texto:'¡Cayó tu quincena de {Q}! Tu meta es {META}. Tienes renta, comida y transporte por pagar.',
     pregunta:'¿Qué haces primero?',
     ops:[
      {t:'Me doy un gustito y luego veo qué sobra para ahorrar.', c:1, d:[-10,5,-10],
       r:'Casi nunca sobra. Lo que no apartas al inicio se va en gastos pequeños sin que te des cuenta.'},
      {t:'Aparto primero {Q10} (el 10%) para mi meta y reparto lo demás en mis gastos.', c:3, d:[6,4,15],
       r:'¡Eso es! Ahorrar al inicio, como si fuera un pago fijo, es el hábito que más hace crecer tu meta.'},
      {t:'Pago todo lo que debo y no guardo nada, ya ahorraré después.', c:2, d:[3,-3,-4],
       r:'Pagar tus deudas está muy bien, pero sin un colchón cualquier imprevisto te hace endeudarte otra vez.'},
      {t:'Lo dejo todo en la cuenta y voy gastando según salga.', c:1, d:[-4,0,-6],
       r:'Sin un plan, el dinero se reparte solo… y casi nunca a favor de tus metas.'}
     ],
     dato:['Págate primero','Aparta tu ahorro el mismo día que te pagan. Aunque sea poquito, el hábito importa más que el monto. Empezar con el 5% o el 10% ya cambia todo.']},
   { id:'q2', titulo:'El gasto hormiga', em:'☕', num:2,
     texto:'Todos los días, camino al trabajo, compras un café y un pan: $45. "Son unos pesitos", piensas.',
     pregunta:'¿Qué decides?',
     ops:[
      {t:'Sigo igual, son unos pesitos y me lo merezco.', c:1, d:[-8,3,-6],
       r:'$45 × 22 días = $990 al mes. ¡Casi $12,000 al año en café y pan!'},
      {t:'Lo dejo por completo desde hoy. Cero gustitos.', c:2, d:[8,-7,6],
       r:'Ahorras, pero quitarte todo lo que disfrutas casi nunca dura. Al mes vuelves al mismo hábito.'},
      {t:'Lo compro 2 veces por semana y los otros días llevo café de casa.', c:3, d:[7,3,6],
       r:'Pasas de $990 a unos $360 al mes y sigues disfrutando. Ahorras más de $600 al mes sin sufrir.'}
     ],
     dato:['Gastos hormiga','Son gastos pequeños y diarios que no se sienten, pero que juntos pesan mucho. Anótalos una semana: casi siempre sorprenden. No se trata de eliminarlos, sino de elegirlos.']}
 ]},
 { id:'compras', nombre:'Compras inteligentes', desc:'Precio, ofertas y pagos chiquitos', em:'🛒', color:'#24407A',
   lecciones:[
   { id:'c1', titulo:'La lavadora', em:'🧺', num:3,
     texto:'Tu lavadora se descompuso. Tienes $3,000 ahorrados. La que quieres cuesta $8,000 en la tienda.',
     pregunta:'¿Cómo la compras?',
     ops:[
      {t:'La saco en la tienda a 18 pagos "chiquitos" de $640.', c:1, d:[-12,4,-10],
       r:'$640 × 18 = $11,520. Pagaste $3,520 de más por una lavadora de $8,000.'},
      {t:'Comparo en línea: en el sitio oficial está en $6,900 con envío gratis y la pago a 6 meses sin intereses, cubriendo cada mes completo.', c:3, d:[8,5,3],
       r:'¡Excelente! Ahorraste $1,100 solo por comparar, y los meses sin intereses te salieron gratis porque pagaste a tiempo.'},
      {t:'Compro una usada sin garantía en $2,500 para salir del paso.', c:2, d:[2,0,0],
       r:'Puede salir bien… o descomponerse al mes y perder todo. Si compras usado, pide probarla y algún tipo de garantía.'},
      {t:'Voy a la lavandería 2 meses mientras junto para pagarla de contado.', c:2, d:[4,-4,4],
       r:'Decisión sana para tu bolsillo, aunque te cuesta tiempo y comodidad. ¡Y aún podrías comparar precios en línea!'}
     ],
     dato:['El costo total','Multiplica el pago por el número de pagos: ese es el precio real. Antes de comprar, compara en tienda, en línea y en el sitio oficial: a veces hay precios que no ves en el mostrador. Los meses sin intereses solo son buenos si pagas cada mes completo.']},
   { id:'c2', titulo:'La súper oferta', em:'🏷️', num:4,
     texto:'Una tienda en línea anuncia: "¡−60%, SOLO HOY!" en unos audífonos. "Antes $2,500, ahora $1,000". Quedan 3 minutos.',
     pregunta:'¿Qué haces?',
     ops:[
      {t:'¡Los compro ya, antes de que se acabe!', c:1, d:[-8,2,-5],
       r:'Las prisas son el truco. Muchas veces el "precio anterior" estaba inflado y la oferta se repite la semana siguiente.'},
      {t:'Me pregunto si de verdad los necesito y comparo el precio en otras tiendas.', c:3, d:[6,3,4],
       r:'¡Bien! En otra tienda confiable estaban en $1,050 sin cuenta regresiva. La "oferta" no era tan oferta.'},
      {t:'Le pregunto a alguien de Facebook que los vende más baratos y le deposito.', c:1, d:[-12,-4,-6],
       r:'Depositar a desconocidos sin garantía es una de las formas más comunes de perder dinero. Nunca llegaron.'}
     ],
     dato:['Ofertas con reloj','Los contadores y el "solo hoy" buscan que decidas sin pensar. Antes de pagar: ¿lo necesito?, ¿cuánto cuesta en otras tiendas?, ¿la tienda es confiable y acepta devoluciones?']},
   { id:'c3', titulo:'El celular nuevo', em:'📱', num:5,
     texto:'Tu celular funciona, pero está lento y la pila dura poco. Salió uno nuevo en $12,000 a 24 pagos.',
     pregunta:'¿Qué decides?',
     ops:[
      {t:'Me lo llevo a 24 pagos, me lo merezco.', c:1, d:[-12,5,-12],
       r:'Dos años pagando algo que en ese tiempo ya pierde mucho valor. Y tu meta se aleja.'},
      {t:'Le cambio la pila y libero memoria: unos $600.', c:3, d:[6,4,5],
       r:'¡Tu celular revive! Muchas veces el problema es la pila o el espacio, no el teléfono completo.'},
      {t:'Ahorro unos meses y compro de contado un modelo del año pasado.', c:2, d:[3,3,2],
       r:'Buena decisión: sin deuda y más barato. Solo asegúrate de que de verdad lo necesitas.'}
     ],
     dato:['Reparar antes de reemplazar','Antes de cambiar algo, pregunta: ¿se puede arreglar? Una reparación pequeña puede darle uno o dos años más de vida a lo que ya tienes.']}
 ]},
 { id:'salud', nombre:'Comida y salud', desc:'Cuidar tu bolsa sin descuidar tu cuerpo', em:'🍲', color:'#B8325E',
   lecciones:[
   { id:'s1', titulo:'¿Qué como hoy?', em:'🌮', num:6,
     texto:'En la chamba, comprar una torta y un refresco te cuesta $90 al día. Llevar comida de casa te sale en unos $35.',
     pregunta:'¿Qué haces esta quincena (10 días de trabajo)?',
     ops:[
      {t:'Compro diario, no me da tiempo de cocinar.', c:1, d:[-8,-4,-5],
       r:'$90 × 10 = $900 por quincena, y casi siempre en comida que no te llena de energía.'},
      {t:'Me salto la comida para ahorrar.', c:1, d:[5,-14,0],
       r:'Ahorras unos pesos, pero tu cuerpo lo paga: cansancio, mal humor y, a la larga, gastos de salud.'},
      {t:'Cocino el domingo para 4 días y el viernes me doy el gusto de comprar.', c:3, d:[7,7,4],
       r:'Gastas unos $230 en lugar de $900, comes mejor y sigues disfrutando tu viernes. ¡Ganan tu bolsa y tu salud!'}
     ],
     dato:['Comer bien también es ahorrar','Cocinar por adelantado ahorra tiempo y dinero. Gastar en buena comida no es un lujo: es una inversión en tu energía y tu salud.']},
   { id:'s2', titulo:'La muela', em:'🦷', num:7,
     texto:'Tienes una molestia leve en una muela desde hace una semana. Una revisión con el dentista cuesta unos $400.',
     pregunta:'¿Qué haces?',
     ops:[
      {t:'Me aguanto hasta que ya no pueda más.', c:1, d:[-10,-12,-6],
       r:'El problema creció. Lo que pudo ser un arreglo sencillo terminó en un tratamiento mucho más caro y doloroso.'},
      {t:'Voy a revisión esta semana.', c:3, d:[3,8,2],
       r:'Era algo pequeño y se resolvió rápido. Atender a tiempo casi siempre sale más barato.'},
      {t:'Pruebo remedios caseros y veo qué pasa.', c:1, d:[0,-6,-2],
       r:'Pueden calmar un rato, pero no arreglan la causa. Mientras tanto, el problema sigue avanzando.'}
     ],
     dato:['Prevenir es más barato','En salud, esperar suele salir caro. Revisiones a tiempo (dentista, chequeos) cuestan poco comparadas con un problema grande. Tener un pequeño ahorro para salud te da tranquilidad.']},
   { id:'s3', titulo:'El gimnasio', em:'🏋️', num:8,
     texto:'El gimnasio cuesta $600 al mes, pero te ofrecen la anualidad en $5,000. "¡Te ahorras $2,200!", dice el vendedor.',
     pregunta:'¿Qué eliges?',
     ops:[
      {t:'Pago la anualidad, ¡es más barato!', c:1, d:[-10,2,-6],
       r:'Solo es más barato si vas todo el año. Mucha gente deja de ir en febrero y pierde casi todo lo que pagó.'},
      {t:'Pago un mes y veo si de verdad soy constante.', c:3, d:[4,5,3],
       r:'¡Inteligente! Primero compruebas el hábito y luego decides. Si vas 3 meses seguidos, la anualidad sí tiene sentido.'},
      {t:'Salgo a caminar o correr y hago ejercicio en casa con videos gratis.', c:3, d:[6,6,4],
       r:'¡Gratis y efectivo! Lo importante para tu salud es moverte con constancia, no dónde lo hagas.'}
     ],
     dato:['Paga por lo que usas','Un descuento solo es ahorro si de verdad vas a usar lo que compras. Antes de pagar por adelantado, demuestra que tienes el hábito.']}
 ]},
 { id:'fiestas', nombre:'Fiestas y tradiciones', desc:'Disfrutar sin endeudarte', em:'🎉', color:'#C98A16',
   lecciones:[
   { id:'f1', titulo:'El aguinaldo', em:'🎁', num:9,
     texto:'¡Diciembre! Te llegó un aguinaldo de $8,000. Hay posadas, regalos y la cena de Navidad. En enero vienen la inscripción de la escuela y otros pagos.',
     pregunta:'¿Qué haces con tu aguinaldo?',
     ops:[
      {t:'Me lo gasto todo en regalos y fiestas. ¡Es Navidad!', c:1, d:[-14,8,-10],
       r:'Disfrutaste diciembre… y en enero no te alcanzó para nada. La famosa cuesta de enero te pegó fuerte.'},
      {t:'Lo divido: una parte para disfrutar diciembre, otra para los pagos de enero y otra para mi meta.', c:3, d:[6,6,8],
       r:'¡Así se hace! Por ejemplo: $3,000 para fiestas, $3,000 para enero y $2,000 para tu meta. Disfrutas sin sufrir después.'},
      {t:'Lo guardo todo. Este año no festejo.', c:2, d:[10,-8,6],
       r:'Tu bolsa está feliz, pero las tradiciones y la familia también importan. Se vale disfrutar con un límite.'}
     ],
     dato:['Divide antes de gastar','Cuando llega un dinero extra, divídelo en partes antes de tocarlo: disfrutar, compromisos que vienen y tu meta. Así no tienes que elegir entre tus tradiciones y tu futuro.']},
   { id:'f2', titulo:'Los XV de tu prima', em:'👑', num:10,
     texto:'Tu tía te pide ser padrino o madrina del pastel para los XV años de tu prima: $2,500. La fiesta es en 4 meses.',
     pregunta:'¿Qué respondes?',
     ops:[
      {t:'Digo que sí y ya veré cómo lo pago. Seguro con la tarjeta.', c:1, d:[-8,2,-6],
       r:'El día llega rápido y sin plan terminas pagando con tarjeta… y con intereses.'},
      {t:'Digo que sí y aparto unos $315 cada quincena desde hoy.', c:3, d:[3,7,2],
       r:'¡Perfecto! En 8 quincenas tienes el dinero listo, sin deudas y quedando muy bien con tu familia.'},
      {t:'Explico que este año no puedo con eso, pero ofrezco ayudar a decorar o con algo más pequeño.', c:3, d:[4,5,3],
       r:'¡También es una gran decisión! Apoyar a la familia no siempre es con dinero: tu tiempo y tu ayuda también valen.'}
     ],
     dato:['Planea los compromisos','Las fiestas casi siempre se saben con tiempo. Divide el gasto entre las quincenas que faltan. Y recuerda: decir "esto sí puedo" en lugar de "sí a todo" también es cuidar a tu familia.']},
   { id:'f3', titulo:'La cuesta de enero', em:'🥶', num:11,
     texto:'Es enero. Tienes que pagar la tarjeta de diciembre, la inscripción de la escuela y otros pagos del inicio de año. No te alcanza para todo.',
     pregunta:'¿Qué haces?',
     ops:[
      {t:'Pido un préstamo rápido en una app y pago todo.', c:1, d:[-14,-6,-10],
       r:'Los préstamos rápidos suelen tener intereses altísimos. Tapaste un hoyo abriendo uno más grande.'},
      {t:'Hago una lista, pago primero lo urgente y pregunto si puedo pagar lo demás en partes.', c:3, d:[6,4,4],
       r:'¡Muy bien! Ordenar por prioridad y negociar fechas te da aire sin meterte en más deudas.'},
      {t:'Dejo de pagar la tarjeta unos meses.', c:1, d:[-12,-8,-8],
       r:'Los intereses y cargos se acumulan rápido y tu historial se daña. Si no puedes pagar, mejor habla con el banco.'}
     ],
     dato:['Primero lo urgente','Cuando no alcanza: lista todo, pon primero lo esencial (vivienda, comida, servicios, escuela), y busca acuerdos para lo demás. Pedir prestado para tapar otra deuda casi siempre empeora las cosas.']}
 ]},
 { id:'fraudes', nombre:'Deudas y fraudes', desc:'Que nadie se quede con tu lana', em:'🛡️', color:'#8A2A1E',
   lecciones:[
   { id:'d1', titulo:'El premio', em:'📲', num:12,
     texto:'Te llega un WhatsApp: "¡FELICIDADES! Ganaste una pantalla de 55 pulgadas. Solo deposita $499 para el envío."',
     pregunta:'¿Qué haces?',
     ops:[
      {t:'Deposito, ¡$499 por una pantalla es una ganga!', c:1, d:[-10,-5,-4],
       r:'No existe la pantalla. Perdiste $499 y ahora tienen tus datos para intentarlo otra vez.'},
      {t:'Contesto para preguntar más detalles.', c:2, d:[0,-2,0],
       r:'Cuidado: contestar les confirma que tu número está activo. No reveles ningún dato.'},
      {t:'No contesto, bloqueo el número y aviso a mi familia.', c:3, d:[3,5,2],
       r:'¡Exacto! Y avisar a tu familia puede evitar que alguien más caiga, sobre todo los adultos mayores.'}
     ],
     dato:['Regla de oro','Si te piden pagar para recibir un premio, es fraude. Ningún premio real te pide depositar primero. Desconfía de mensajes con prisa, mayúsculas y "ofertas increíbles".']},
   { id:'d2', titulo:'Préstamo en 5 minutos', em:'💸', num:13,
     texto:'Una app promete: "Préstamo en 5 minutos, sin buró". Para dártelo pide acceso a tus contactos y a tus fotos.',
     pregunta:'¿Qué decides?',
     ops:[
      {t:'La instalo y acepto todo, lo necesito urgente.', c:1, d:[-14,-12,-8],
       r:'Algunas de estas apps, conocidas como "montadeudas", usan tus contactos y fotos para presionarte y extorsionarte.'},
      {t:'Reviso si la empresa está registrada ante la CONDUSEF y no doy acceso a mis contactos.', c:3, d:[4,6,3],
       r:'¡Muy bien! Si una institución financiera no aparece en los registros oficiales, no es confiable.'},
      {t:'Prefiero pedirle prestado a un familiar y acordar cómo le pago.', c:2, d:[1,2,0],
       r:'Puede funcionar si acuerdan fechas claras y cumples. Las deudas con la familia también hay que cuidarlas.'}
     ],
     dato:['Apps de préstamo','Una app de préstamos nunca debería necesitar tus contactos ni tus fotos. Antes de pedir, revisa que la institución esté registrada en los sistemas oficiales de la CONDUSEF.']},
   { id:'d3', titulo:'El pago mínimo', em:'💳', num:14,
     texto:'Tu tarjeta de crédito tiene una deuda de $10,000. El estado de cuenta dice: "Pago mínimo: $500".',
     pregunta:'¿Cuánto pagas?',
     ops:[
      {t:'Solo el mínimo, así me queda más dinero.', c:1, d:[-8,-3,-8],
       r:'Pagando solo el mínimo, la mayor parte se va en intereses y la deuda puede tardar años en terminar.'},
      {t:'Lo más que puedo, aunque no sea todo, y dejo de usar la tarjeta mientras la liquido.', c:3, d:[5,4,6],
       r:'¡Así se sale! Cada peso arriba del mínimo reduce la deuda de verdad y te ahorra intereses.'},
      {t:'No pago este mes, el siguiente pago doble.', c:1, d:[-10,-5,-6],
       r:'No pagar genera intereses moratorios, comisiones y un mal historial. Sale mucho más caro.'}
     ],
     dato:['El mínimo es una trampa cómoda','El pago mínimo evita cargos por atraso, pero casi no baja la deuda. Paga lo más que puedas y, si tienes varias deudas, ataca primero la de interés más alto.']}
 ]},
 { id:'metas', nombre:'Grandes metas', desc:'Casa, terreno, negocio y futuro', em:'🏡', color:'#4E3A7A',
   lecciones:[
   { id:'m1', titulo:'El colchón', em:'🛟', num:15,
     texto:'Ya ahorras cada quincena para {META}. Pero no tienes nada guardado por si te enfermas o te quedas sin trabajo.',
     pregunta:'¿Qué haces?',
     ops:[
      {t:'Todo a mi meta, las emergencias no me van a pasar a mí.', c:1, d:[-4,-6,4],
       r:'Llegó un imprevisto y tuviste que sacar dinero de tu meta… o endeudarte. Tu meta retrocedió.'},
      {t:'Primero junto un fondo de emergencia de al menos un mes de gastos y luego sigo con mi meta.', c:3, d:[6,8,6],
       r:'¡Esa es la base! Con un colchón, un imprevisto no destruye tu meta ni te obliga a endeudarte.'},
      {t:'Divido: una parte al fondo de emergencia y otra a mi meta al mismo tiempo.', c:2, d:[4,5,5],
       r:'Buen equilibrio. Avanzas en las dos cosas, aunque el colchón tardará un poco más en estar listo.'}
     ],
     dato:['Fondo de emergencia','Es dinero solo para imprevistos: salud, trabajo, reparaciones urgentes. Empieza con un mes de tus gastos básicos y ve subiendo poco a poco. Es lo que protege todas tus demás metas.']},
   { id:'m2', titulo:'El terreno barato', em:'🗺️', num:16,
     texto:'Te ofrecen un terreno a la mitad de lo que cuestan otros en la zona. "No tiene papeles, pero es seguro. Apártalo hoy con $10,000."',
     pregunta:'¿Qué haces?',
     ops:[
      {t:'Lo aparto hoy, ¡no voy a encontrar otro así!', c:1, d:[-16,-8,-12],
       r:'El terreno tenía problemas legales y no podías escriturarlo. Perdiste tu apartado y mucho tiempo.'},
      {t:'Pido ver las escrituras, reviso en el Registro Público de la Propiedad y consulto a un notario antes de dar un peso.', c:3, d:[5,6,8],
       r:'¡Decisión de experto! Revisar papeles antes de pagar es lo que protege el patrimonio de toda tu familia.'},
      {t:'Le pregunto a un vecino si el vendedor es buena persona.', c:2, d:[0,1,0],
       r:'La opinión ayuda, pero no sustituye los papeles. Un terreno solo es tuyo de verdad si está escriturado.'}
     ],
     dato:['Lo barato puede salir caro','Antes de comprar un terreno o casa: verifica escrituras, que el vendedor sea el dueño, que no tenga deudas ni problemas legales, y hazlo ante notario. Si te presionan para pagar "hoy", desconfía.']},
   { id:'m3', titulo:'¿Dónde guardo mi lana?', em:'🌱', num:17,
     texto:'Llevas un año ahorrando para {META} y ya juntaste $20,000.',
     pregunta:'¿Dónde los guardas?',
     ops:[
      {t:'Debajo del colchón, ahí nadie los toca.', c:2, d:[-2,0,-3],
       r:'Están "seguros", pero la inflación hace que cada año compren menos. Y en casa se pueden perder o gastar fácil.'},
      {t:'En un instrumento de ahorro o inversión regulado que pague rendimientos.', c:3, d:[6,4,10],
       r:'¡Tu dinero trabaja para ti! Con rendimientos tu ahorro le gana, o al menos le hace frente, a la inflación.'},
      {t:'En una inversión que promete duplicar mi dinero en un mes.', c:1, d:[-18,-8,-15],
       r:'Nadie puede duplicar tu dinero en un mes de forma legal. Era un esquema piramidal y perdiste tu ahorro.'}
     ],
     dato:['Que tu ahorro crezca','La inflación hace que el dinero guardado pierda valor con el tiempo. Busca opciones reguladas y entiende en qué inviertes. Si algo promete ganancias enormes, rápidas y "seguras", es señal de fraude.']}
 ]}
];

export const METAS = [
  {id:'casa', em:'🏡', t:'Mi casa o terreno'},
  {id:'negocio', em:'🛍️', t:'Mi propio negocio'},
  {id:'estudios', em:'🎓', t:'Mis estudios'},
  {id:'colchon', em:'🛟', t:'Un colchón para emergencias'},
  {id:'viaje', em:'✈️', t:'Un viaje soñado'},
  {id:'familia', em:'👨‍👩‍👧', t:'Apoyar a mi familia'}
];

export const NIVELES = [
  {xp:0, n:'Gastalón', em:'🫠'},
  {xp:60, n:'Ahorrador', em:'💰'},
  {xp:150, n:'Planeador', em:'🗓️'},
  {xp:260, n:'Quincena Pro', em:'⭐'},
  {xp:400, n:'Maestro de la Lana', em:'👑'}
];

export const INSIGNIAS = [
  {id:'primera', em:'🪙', n:'Primer paso', d:'Completa tu primera decisión'},
  {id:'racha3', em:'🔥', n:'Racha de 3', d:'Juega 3 días seguidos'},
  {id:'mundo_quincena', em:'💵', n:'Me pago primero', d:'Termina "¡Llegó la quincena!"'},
  {id:'mundo_compras', em:'🔎', n:'Cazador de ofertas', d:'Termina "Compras inteligentes"'},
  {id:'mundo_salud', em:'💪', n:'Cuerpo sano, bolsa sana', d:'Termina "Comida y salud"'},
  {id:'mundo_fiestas', em:'🎊', n:'Sobreviví la cuesta de enero', d:'Termina "Fiestas y tradiciones"'},
  {id:'mundo_fraudes', em:'🛡️', n:'Ni un peso al fraude', d:'Termina "Deudas y fraudes"'},
  {id:'mundo_metas', em:'🏡', n:'Constructor de patrimonio', d:'Termina "Grandes metas"'},
  {id:'perfecto', em:'🌟', n:'Decisión perfecta ×5', d:'Toma 5 decisiones de 3 estrellas'},
  {id:'equilibrio', em:'⚖️', n:'Equilibrio', d:'Llega a 70 o más en las 3 barras'}
];
