// Contenido de las landings de servicios (/<slug>/). Generado a partir de
// generar_landings.py; se puede editar aquí directamente.
// Los textos de `quien.intro` admiten HTML (enlaces).

export interface Servicio {
  slug: string; icono: string; corto: string; tarjeta: string;
  title: string; desc: string; chip: string; h1: [string, string]; lead: string;
  stats: [string, string][]; svg: string; asunto: string;
  /** Pieza flotante sobre la ilustración de cabecera: [cifra, texto]. */
  flota: [string, string];
  problema: { titulo: string; items: [string, string, string][] };
  solucion: { titulo: string; items: [string, string, string][] };
  ejemplos: { titulo: string; items: [string, string][] };
  pasos: [string, string][];
  precios: { nombre: string; precio: string; unidad: string; items: string[]; destacado: boolean }[];
  nota: string;
  /** Sección «Quién está detrás»: título y párrafos previos a las fichas de los socios (admiten HTML). */
  quien: { titulo: string; intro: string[] };
  faq: [string, string][];
  cta: [string, string];
}

export const POWERBI = {
  "slug": "powerbi",
  "icono": "chart-column",
  "corto": "Paneles en Power BI",
  "tarjeta": "Tus ventas, márgenes y stock en un panel que se actualiza solo."
};

export const SERVICIOS: Servicio[] = [
  {
    "slug": "automatizacion",
    "icono": "settings",
    "corto": "Automatización",
    "tarjeta": "Que las tareas repetitivas se hagan solas: avisos, informes, copiar datos entre programas.",
    "title": "Automatización de tareas para empresas",
    "desc": "Hacemos que las tareas repetitivas de tu empresa se hagan solas: pasar datos entre programas, avisos e informes. Precio cerrado y llamada gratuita.",
    "chip": "Pedidos · Facturas · Avisos · Informes",
    "h1": [
      "Que el trabajo repetitivo ",
      "se haga solo."
    ],
    "lead": "Pasar datos de un programa a otro, preparar el mismo informe cada semana, enviar los mismos avisos… Lo automatizamos con las herramientas que ya usas, para que tu equipo dedique ese tiempo a lo que de verdad importa.",
    "stats": [
      [
        "30 min",
        "llamada gratuita"
      ],
      [
        "Desde 600 €",
        "por tarea automatizada"
      ],
      [
        "Sin permanencia",
        "en el mantenimiento"
      ]
    ],
    "svg": "<svg viewBox=\"0 0 520 330\" role=\"img\" aria-label=\"Ejemplo de tarea automática: de un pedido a la factura y el aviso\"><defs><linearGradient id=\"g\" x1=\"0\" x2=\"1\"><stop offset=\"0\" stop-color=\"#8b4fb0\"/><stop offset=\"1\" stop-color=\"#e50055\"/></linearGradient></defs> <text x=\"4\" y=\"22\" font-size=\"17\" font-family=\"Space Grotesk Variable, Space Grotesk, sans-serif\" font-weight=\"700\" fill=\"#17121c\">Cada vez que entra un pedido…</text> <g font-family=\"Inter Variable, Inter, sans-serif\" font-size=\"14\" fill=\"#17121c\"> <rect x=\"4\" y=\"50\" width=\"512\" height=\"60\" rx=\"14\" fill=\"#f5f1f6\"/><circle cx=\"36\" cy=\"80\" r=\"14\" fill=\"url(#g)\"/><text x=\"31\" y=\"85\" fill=\"#fff\" font-weight=\"700\">1</text> <text x=\"64\" y=\"76\" font-weight=\"600\">Llega un pedido por email</text><text x=\"64\" y=\"96\" font-size=\"12\" fill=\"#5d5566\">Se leen cliente, productos e importe</text> <rect x=\"4\" y=\"128\" width=\"512\" height=\"60\" rx=\"14\" fill=\"#f5f1f6\"/><circle cx=\"36\" cy=\"158\" r=\"14\" fill=\"url(#g)\"/><text x=\"31\" y=\"163\" fill=\"#fff\" font-weight=\"700\">2</text> <text x=\"64\" y=\"154\" font-weight=\"600\">Se crea en el programa de facturación</text><text x=\"64\" y=\"174\" font-size=\"12\" fill=\"#5d5566\">Sin copiar ni pegar</text> <rect x=\"4\" y=\"206\" width=\"512\" height=\"60\" rx=\"14\" fill=\"#f5f1f6\"/><circle cx=\"36\" cy=\"236\" r=\"14\" fill=\"url(#g)\"/><text x=\"31\" y=\"241\" fill=\"#fff\" font-weight=\"700\">3</text> <text x=\"64\" y=\"232\" font-weight=\"600\">Aviso al almacén y al cliente</text><text x=\"64\" y=\"252\" font-size=\"12\" fill=\"#5d5566\">Al momento, también en fin de semana</text> <g fill=\"#c0135a\" font-weight=\"700\" font-size=\"13\"><text x=\"440\" y=\"85\">✓ 2 s</text><text x=\"440\" y=\"163\">✓ 3 s</text><text x=\"440\" y=\"241\">✓ 1 s</text></g> </g> <text x=\"4\" y=\"300\" font-family=\"Inter Variable, Inter, sans-serif\" font-size=\"14\" font-weight=\"600\" fill=\"#17121c\">Antes: 10 minutos por pedido. Ahora: <tspan fill=\"#c0135a\">6 segundos.</tspan></text> <text x=\"4\" y=\"322\" font-family=\"Inter Variable, Inter, sans-serif\" font-size=\"13\" fill=\"#5d5566\">Ejemplo ilustrativo</text></svg>",
    "asunto": "Automatización",
    "problema": {
      "titulo": "Tu equipo hace de puente entre programas",
      "items": [
        [
          "clipboard-copy",
          "Copiar y pegar",
          "Los mismos datos se escriben a mano en el correo, el Excel y el programa de facturación."
        ],
        [
          "alarm-clock",
          "Tareas que nadie quiere",
          "Informes semanales, recordatorios de cobro, avisos de stock: siempre a última hora."
        ],
        [
          "triangle-alert",
          "Errores que cuestan dinero",
          "Un número mal copiado es una factura equivocada o un pedido que no sale."
        ]
      ]
    },
    "solucion": {
      "titulo": "Lo que hoy haces a mano, hecho en segundos y sin errores",
      "items": [
        [
          "link",
          "Programas conectados",
          "Tu correo, tus hojas de cálculo, tu programa de gestión y tu tienda online se pasan la información solos."
        ],
        [
          "bell-ring",
          "Avisos automáticos",
          "Al cliente cuando sale su pedido, al comercial cuando un cliente deja de comprar, a ti cuando algo se tuerce."
        ],
        [
          "chart-column",
          "Informes que llegan solos",
          "El resumen de ventas del lunes, en tu correo a primera hora, sin que nadie lo prepare."
        ]
      ]
    },
    "ejemplos": {
      "titulo": "Lo que más nos piden",
      "items": [
        [
          "Pedidos y facturas",
          "Los pedidos que llegan por email o por la tienda online se crean solos en el programa de facturación."
        ],
        [
          "Recordatorios de cobro",
          "Un aviso amable al cliente cuando una factura vence, y otro a ti si sigue sin pagar."
        ],
        [
          "Altas de clientes",
          "Los datos del formulario de la web pasan a tu lista de clientes y al comercial de su zona."
        ]
      ]
    },
    "pasos": [
      [
        "Llamada gratuita",
        "30 minutos para ver qué tareas os quitan más tiempo. Te decimos cuáles merece la pena automatizar."
      ],
      [
        "Puesta en marcha",
        "Montamos la automatización y la probamos con casos reales antes de dejarla funcionando."
      ],
      [
        "Entrega y seguimiento",
        "Te explicamos cómo funciona y vigilamos que siga funcionando bien."
      ]
    ],
    "precios": [
      {
        "nombre": "Automatización",
        "precio": "Desde 600 €",
        "unidad": "por tarea",
        "items": [
          "Una tarea completa, de principio a fin",
          "Pruebas con casos reales",
          "Explicación para tu equipo"
        ],
        "destacado": true
      },
      {
        "nombre": "Mantenimiento",
        "precio": "Desde 50 €",
        "unidad": "/ mes",
        "items": [
          "Vigilancia de que todo sigue funcionando",
          "Ajustes cuando cambian tus programas",
          "Sin permanencia"
        ],
        "destacado": false
      }
    ],
    "nota": "Precios sin IVA. Algunas herramientas tienen una cuota propia, que te diremos antes de empezar. El precio exacto se fija por escrito tras la llamada.",
    "quien": {
      "titulo": "Dos socios especialistas en datos e inteligencia artificial",
      "intro": []
    },
    "faq": [
      [
        "¿Tengo que cambiar de programas?",
        "No. Trabajamos con lo que ya usas: Gmail u Outlook, Excel, tu programa de facturación, tu tienda online…"
      ],
      [
        "¿Qué pasa si algo falla?",
        "Cada automatización avisa si algo no sale bien, para que nunca se pierda un pedido o un dato. Con el mantenimiento, lo arreglamos nosotros."
      ],
      [
        "¿Cuánto se tarda?",
        "Depende de cuántos programas haya que conectar. Una tarea sencilla puede estar en pocos días; te damos el plazo por escrito tras la llamada."
      ],
      [
        "¿Es seguro?",
        "Usamos los accesos oficiales de cada programa y firmamos un acuerdo de confidencialidad y protección de datos."
      ]
    ],
    "cta": [
      "¿Qué tarea te gustaría no volver a hacer?",
      "Cuéntanosla en 30 minutos y te decimos si se puede automatizar y cuánto costaría."
    ],
    "flota": [
      "−9 h",
      "de trabajo a mano cada semana"
    ]
  },
  {
    "slug": "ia",
    "icono": "bot",
    "corto": "Inteligencia artificial",
    "tarjeta": "Asistentes que responden a clientes, leen documentos o te ayudan en el día a día.",
    "title": "Inteligencia artificial para tu empresa",
    "desc": "Asistentes con inteligencia artificial que responden a tus clientes, leen facturas y documentos y ayudan a tu equipo. Adaptados a tu empresa y tus datos.",
    "chip": "Atención al cliente · Documentos · Ayuda al equipo",
    "h1": [
      "Inteligencia artificial que ",
      "trabaja con tus datos."
    ],
    "lead": "No hablamos de moda, hablamos de tareas concretas: responder a las preguntas de siempre, leer facturas y albaranes, o encontrar en segundos lo que está en cien documentos. Con la información de tu empresa y bajo tu control.",
    "stats": [
      [
        "30 min",
        "llamada gratuita"
      ],
      [
        "Desde 1.500 €",
        "asistente a medida"
      ],
      [
        "24 h",
        "atiende a cualquier hora"
      ]
    ],
    "svg": "<svg viewBox=\"0 0 520 330\" role=\"img\" aria-label=\"Ejemplo de asistente que responde a un cliente\"><defs><linearGradient id=\"g\" x1=\"0\" x2=\"1\"><stop offset=\"0\" stop-color=\"#8b4fb0\"/><stop offset=\"1\" stop-color=\"#e50055\"/></linearGradient></defs> <text x=\"4\" y=\"22\" font-size=\"17\" font-family=\"Space Grotesk Variable, Space Grotesk, sans-serif\" font-weight=\"700\" fill=\"#17121c\">Asistente de tu web · 23:47</text> <g font-family=\"Inter Variable, Inter, sans-serif\" font-size=\"14\"> <rect x=\"4\" y=\"44\" width=\"330\" height=\"52\" rx=\"16\" fill=\"#f5f1f6\"/><text x=\"20\" y=\"66\" fill=\"#17121c\">Hola, ¿tenéis disponible la referencia</text><text x=\"20\" y=\"86\" fill=\"#17121c\">A-220 en caja de 12? Lo necesito el lunes.</text> <rect x=\"150\" y=\"112\" width=\"366\" height=\"94\" rx=\"16\" fill=\"url(#g)\"/> <text x=\"168\" y=\"136\" fill=\"#fff\">Sí, quedan 40 cajas en el almacén. Si haces</text><text x=\"168\" y=\"156\" fill=\"#fff\">el pedido antes de las 14:00 del viernes, te</text><text x=\"168\" y=\"176\" fill=\"#fff\">llega el lunes. ¿Te preparo el pedido con tus</text><text x=\"168\" y=\"196\" fill=\"#fff\">precios de cliente?</text> <rect x=\"4\" y=\"222\" width=\"150\" height=\"40\" rx=\"16\" fill=\"#f5f1f6\"/><text x=\"20\" y=\"247\" fill=\"#17121c\">Sí, 6 cajas 👍</text> </g> <g font-family=\"Inter Variable, Inter, sans-serif\" font-size=\"12\" fill=\"#5d5566\"><rect x=\"4\" y=\"278\" width=\"512\" height=\"1\" fill=\"#ebe4ee\"/> <text x=\"4\" y=\"302\">Responde con tus datos reales · Pasa a una persona cuando hace falta</text> <text x=\"4\" y=\"322\" font-size=\"13\">Ejemplo ilustrativo</text></g></svg>",
    "asunto": "Inteligencia artificial",
    "problema": {
      "titulo": "Mucho tiempo en tareas que una máquina ya puede hacer",
      "items": [
        [
          "messages-square",
          "Las mismas preguntas",
          "Precios, plazos, disponibilidad, estado del pedido: tu equipo responde lo mismo una y otra vez."
        ],
        [
          "file-text",
          "Papeles que hay que leer",
          "Facturas, albaranes y contratos que alguien revisa y pasa a mano."
        ],
        [
          "search",
          "Información que no se encuentra",
          "La respuesta está en algún documento o correo, pero nadie sabe en cuál."
        ]
      ]
    },
    "solucion": {
      "titulo": "Un asistente hecho a medida de tu empresa",
      "items": [
        [
          "headset",
          "Atiende a tus clientes",
          "En tu web, WhatsApp o correo, con tus precios y tu catálogo. Si no sabe algo, pasa la conversación a una persona."
        ],
        [
          "receipt-text",
          "Lee documentos por ti",
          "Saca los datos de facturas, albaranes o pedidos y los deja listos en tu programa o en un Excel."
        ],
        [
          "library",
          "Responde a tu equipo",
          "Preguntas sobre procedimientos, fichas de producto o contratos, con la respuesta y el documento de donde sale."
        ]
      ]
    },
    "ejemplos": {
      "titulo": "Lo que más nos piden",
      "items": [
        [
          "Asistente en la web",
          "Resuelve dudas de producto y disponibilidad y recoge los datos de quien pide presupuesto."
        ],
        [
          "Lectura de facturas de proveedores",
          "Las facturas en PDF que llegan por email se pasan solas a una hoja revisable."
        ],
        [
          "Buscador interno",
          "Tu equipo pregunta «¿qué garantía tiene este producto?» y obtiene la respuesta al momento."
        ]
      ]
    },
    "pasos": [
      [
        "Llamada gratuita",
        "30 minutos para ver qué tarea concreta quieres resolver y con qué información."
      ],
      [
        "Prueba con tus datos",
        "Montamos una primera versión y la probáis con casos reales antes de abrirla a todos."
      ],
      [
        "Puesta en marcha",
        "Lo dejamos funcionando, con formación para tu equipo y seguimiento de cómo responde."
      ]
    ],
    "precios": [
      {
        "nombre": "Asistente a medida",
        "precio": "Desde 1.500 €",
        "unidad": "pago único",
        "items": [
          "Una tarea concreta, bien resuelta",
          "Con tu información y tu forma de hablar",
          "Prueba con casos reales antes de abrirlo",
          "Formación para tu equipo"
        ],
        "destacado": true
      },
      {
        "nombre": "Mantenimiento y mejora",
        "precio": "Desde 100 €",
        "unidad": "/ mes",
        "items": [
          "Revisión de las respuestas",
          "Actualización de la información",
          "Sin permanencia"
        ],
        "destacado": false
      }
    ],
    "nota": "Precios sin IVA. El uso de la inteligencia artificial tiene un coste mensual que suele ser de pocos euros y que te diremos antes de empezar.",
    "quien": {
      "titulo": "Dos socios especialistas en datos e inteligencia artificial",
      "intro": []
    },
    "faq": [
      [
        "¿Se va a inventar respuestas?",
        "Lo configuramos para que responda solo con tu información y diga «no lo sé» cuando no la tenga, pasando la conversación a una persona."
      ],
      [
        "¿Qué pasa con la privacidad de mis datos?",
        "Usamos servicios que no entrenan con tus datos y firmamos un acuerdo de confidencialidad y protección de datos."
      ],
      [
        "¿Necesito saber de tecnología?",
        "No. Lo usarás como un chat o recibirás los datos ya ordenados en tu Excel o programa."
      ],
      [
        "¿Cuánto se tarda?",
        "Depende de la tarea y de cuánta información haya que preparar. Te damos el plazo por escrito tras la llamada."
      ]
    ],
    "cta": [
      "¿Qué tarea le darías a un asistente?",
      "En 30 minutos vemos si la inteligencia artificial la puede resolver y cuánto costaría."
    ],
    "flota": [
      "24 h",
      "respondiendo a clientes"
    ]
  },
  {
    "slug": "previsiones",
    "icono": "trending-up",
    "corto": "Previsiones",
    "tarjeta": "Anticipar ventas, pedidos o stock a partir de tu propio histórico.",
    "title": "Previsión de ventas y stock para tu empresa",
    "desc": "Calculamos cuánto vas a vender y cuánto stock necesitarás a partir de tu propio histórico. Para comprar mejor y no quedarte sin producto ni con exceso.",
    "chip": "Ventas · Compras · Stock · Con tu propio histórico",
    "h1": [
      "Sabe cuánto vas a vender ",
      "antes de que pase."
    ],
    "lead": "Con el histórico de ventas que ya tienes calculamos cuánto venderás en los próximos meses, producto a producto. Así compras lo justo, evitas roturas de stock y dejas de tener dinero parado en el almacén.",
    "stats": [
      [
        "30 min",
        "llamada gratuita"
      ],
      [
        "Desde 2.000 €",
        "previsión inicial"
      ],
      [
        "Cada mes",
        "previsión actualizada"
      ]
    ],
    "svg": "<svg viewBox=\"0 0 520 330\" role=\"img\" aria-label=\"Ejemplo de previsión de ventas para los próximos meses\"><defs><linearGradient id=\"g\" x1=\"0\" x2=\"1\"><stop offset=\"0\" stop-color=\"#8b4fb0\"/><stop offset=\"1\" stop-color=\"#e50055\"/></linearGradient></defs> <text x=\"4\" y=\"22\" font-size=\"17\" font-family=\"Space Grotesk Variable, Space Grotesk, sans-serif\" font-weight=\"700\" fill=\"#17121c\">Previsión de ventas · próximos 6 meses</text> <g font-family=\"Inter Variable, Inter, sans-serif\" font-size=\"12\" fill=\"#5d5566\"> <rect x=\"4\" y=\"38\" width=\"160\" height=\"58\" rx=\"12\" fill=\"#f5f1f6\"/><text x=\"16\" y=\"58\">Próximo mes</text><text x=\"16\" y=\"84\" font-size=\"20\" font-weight=\"700\" fill=\"#17121c\">412.000 €</text> <rect x=\"180\" y=\"38\" width=\"160\" height=\"58\" rx=\"12\" fill=\"#f5f1f6\"/><text x=\"192\" y=\"58\">Pico previsto</text><text x=\"192\" y=\"84\" font-size=\"20\" font-weight=\"700\" fill=\"#c0135a\">Junio</text> <rect x=\"356\" y=\"38\" width=\"160\" height=\"58\" rx=\"12\" fill=\"#f5f1f6\"/><text x=\"368\" y=\"58\">Acierto histórico</text><text x=\"368\" y=\"84\" font-size=\"20\" font-weight=\"700\" fill=\"#17121c\">93 %</text> </g> <line x1=\"4\" y1=\"290\" x2=\"516\" y2=\"290\" stroke=\"#ebe4ee\"/><line x1=\"300\" y1=\"110\" x2=\"300\" y2=\"290\" stroke=\"#ebe4ee\" stroke-dasharray=\"4 4\"/> <path d=\"M300,200 C340,180 380,140 420,150 C460,160 490,130 516,140 L516,200 C490,190 460,215 420,205 C380,195 340,230 300,215 Z\" fill=\"#e50055\" opacity=\"0.12\"/> <polyline points=\"10,250 45,236 80,244 115,220 150,226 185,204 220,214 255,196 300,207\" fill=\"none\" stroke=\"url(#g)\" stroke-width=\"4\" stroke-linecap=\"round\"/> <polyline points=\"300,207 340,196 380,168 420,178 460,174 516,170\" fill=\"none\" stroke=\"#c0135a\" stroke-width=\"3\" stroke-dasharray=\"7 6\"/> <g font-family=\"Inter Variable, Inter, sans-serif\" font-size=\"13\" fill=\"#5d5566\"><text x=\"10\" y=\"306\">Histórico</text><text x=\"306\" y=\"306\">Previsión (zona sombreada = margen de error)</text><text x=\"4\" y=\"324\">Datos de ejemplo</text></g></svg>",
    "asunto": "Previsiones",
    "problema": {
      "titulo": "Comprar a ojo sale caro",
      "items": [
        [
          "package",
          "Almacén lleno de lo que no sale",
          "Dinero parado en productos que tardarán meses en venderse."
        ],
        [
          "package-x",
          "Roturas de lo que sí se vende",
          "Pedidos perdidos porque el producto más vendido se agotó en el peor momento."
        ],
        [
          "shuffle",
          "Cada uno con su cálculo",
          "Las compras se deciden por intuición o con un Excel que solo entiende una persona."
        ]
      ]
    },
    "solucion": {
      "titulo": "Una previsión clara, actualizada cada mes",
      "items": [
        [
          "chart-spline",
          "Ventas por producto y mes",
          "Teniendo en cuenta la temporada, las tendencias y los picos de cada año."
        ],
        [
          "shopping-cart",
          "Qué y cuánto comprar",
          "Una propuesta de pedido a proveedores según lo que vas a vender y lo que ya tienes."
        ],
        [
          "target",
          "Lo honesto: el margen de error",
          "Te decimos cuánto se puede fiar cada previsión, comparándola con lo que pasó de verdad."
        ]
      ]
    },
    "ejemplos": {
      "titulo": "Lo que más nos piden",
      "items": [
        [
          "Campaña de verano o Navidad",
          "Cuánto pedir de cada producto antes de la temporada alta."
        ],
        [
          "Productos que se agotan",
          "Aviso de qué referencias se van a quedar sin stock en las próximas semanas."
        ],
        [
          "Presupuesto del año",
          "Una previsión de ventas por mes y por zona como punto de partida para los objetivos."
        ]
      ]
    },
    "pasos": [
      [
        "Llamada gratuita",
        "30 minutos para ver qué datos tienes y qué decisión quieres mejorar."
      ],
      [
        "Cálculo y prueba",
        "Preparamos la previsión y la comparamos con meses pasados para ver cuánto acierta."
      ],
      [
        "Entrega",
        "Recibes la previsión en un Excel o en tu panel, con una explicación de cómo usarla."
      ]
    ],
    "precios": [
      {
        "nombre": "Previsión inicial",
        "precio": "Desde 2.000 €",
        "unidad": "pago único",
        "items": [
          "Previsión por producto y mes",
          "Prueba de acierto con tu histórico",
          "Entrega en Excel o en tu panel",
          "Explicación para tu equipo"
        ],
        "destacado": true
      },
      {
        "nombre": "Actualización mensual",
        "precio": "Desde 200 €",
        "unidad": "/ mes",
        "items": [
          "Nueva previsión cada mes",
          "Seguimiento del acierto",
          "Sin permanencia"
        ],
        "destacado": false
      }
    ],
    "nota": "Precios sin IVA. Hace falta al menos un año de histórico de ventas; mejor dos o tres. El precio exacto se fija por escrito tras la llamada.",
    "quien": {
      "titulo": "Dos socios especialistas en datos e inteligencia artificial",
      "intro": []
    },
    "faq": [
      [
        "¿Cuántos datos necesito?",
        "Con uno o dos años de ventas por producto se puede empezar. Si tienes más, mejor."
      ],
      [
        "¿Va a acertar siempre?",
        "No, ninguna previsión lo hace. Por eso te decimos cuánto se equivoca de media y la revisamos cada mes."
      ],
      [
        "¿Lo puedo ver en mi panel de Power BI?",
        "Sí. Si ya tienes un panel, añadimos la previsión como una página más. Si no, te la entregamos en Excel."
      ],
      [
        "¿Cuánto se tarda?",
        "Depende de cuántos productos y de lo ordenados que estén los datos. Te damos el plazo por escrito tras la llamada."
      ]
    ],
    "cta": [
      "¿Cuánto vas a vender el próximo trimestre?",
      "En 30 minutos vemos tus datos y te decimos qué se puede prever y con qué fiabilidad."
    ],
    "flota": [
      "93 %",
      "de acierto con tu histórico"
    ]
  },
  {
    "slug": "seo",
    "icono": "search-check",
    "corto": "SEO",
    "tarjeta": "Que tus clientes te encuentren en Google cuando buscan lo que vendes.",
    "title": "Posicionamiento en Google (SEO) para empresas",
    "desc": "Hacemos que tus clientes te encuentren en Google cuando buscan lo que vendes: revisión de tu web, ficha de Google y contenidos. Informe mensual claro.",
    "chip": "Google · Ficha de empresa · Contenidos",
    "h1": [
      "Que te encuentren en Google ",
      "cuando te buscan."
    ],
    "lead": "Tus clientes buscan en Google lo que vendes. Si no apareces en los primeros resultados, se lo compran a otro. Revisamos tu web y tu ficha de Google y hacemos el trabajo mes a mes para que subas, con un informe que se entiende.",
    "stats": [
      [
        "0 €",
        "revisión inicial"
      ],
      [
        "Desde 300 €",
        "al mes"
      ],
      [
        "Sin permanencia",
        "en el plan mensual"
      ]
    ],
    "svg": "<svg viewBox=\"0 0 520 330\" role=\"img\" aria-label=\"Ejemplo de resultado de búsqueda en Google con tu empresa la primera y las visitas subiendo\"><defs><linearGradient id=\"g\" x1=\"0\" x2=\"1\"><stop offset=\"0\" stop-color=\"#8b4fb0\"/><stop offset=\"1\" stop-color=\"#e50055\"/></linearGradient></defs><rect x=\"4\" y=\"4\" width=\"512\" height=\"40\" rx=\"20\" fill=\"#fff\" stroke=\"#ebe4ee\"/><text x=\"24\" y=\"29\" font-family=\"Inter Variable, Inter, sans-serif\" font-size=\"14\" fill=\"#17121c\">distribuidor de envases en valencia</text><circle cx=\"490\" cy=\"24\" r=\"8\" fill=\"none\" stroke=\"#8b4fb0\" stroke-width=\"2.5\"/><line x1=\"496\" y1=\"30\" x2=\"502\" y2=\"36\" stroke=\"#8b4fb0\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<rect x=\"4\" y=\"56\" width=\"512\" height=\"86\" rx=\"14\" fill=\"#fff\" stroke=\"url(#g)\" stroke-width=\"2\"/><rect x=\"20\" y=\"70\" width=\"22\" height=\"22\" rx=\"6\" fill=\"url(#g)\"/><text x=\"26\" y=\"86\" font-family=\"Inter Variable, Inter, sans-serif\" font-size=\"12\" font-weight=\"700\" fill=\"#fff\">T</text>\n<text x=\"50\" y=\"80\" font-family=\"Inter Variable, Inter, sans-serif\" font-size=\"12\" fill=\"#17121c\">tuempresa.es</text><text x=\"50\" y=\"94\" font-family=\"Inter Variable, Inter, sans-serif\" font-size=\"13\" fill=\"#5d5566\">› envases-alimentacion</text>\n<text x=\"20\" y=\"116\" font-family=\"Inter Variable, Inter, sans-serif\" font-size=\"16\" font-weight=\"600\" fill=\"#8b4fb0\">Envases para alimentación · Entrega en 24 h</text><text x=\"20\" y=\"134\" font-family=\"Inter Variable, Inter, sans-serif\" font-size=\"12\" fill=\"#5d5566\"><tspan fill=\"#e8a400\">★★★★★</tspan> 4,8 (126 opiniones) · Abierto ahora</text>\n<rect x=\"436\" y=\"68\" width=\"66\" height=\"24\" rx=\"12\" fill=\"#fde7ef\"/><text x=\"449\" y=\"85\" font-family=\"Inter Variable, Inter, sans-serif\" font-size=\"12\" font-weight=\"700\" fill=\"#c0135a\">1.º</text>\n<text x=\"20\" y=\"166\" font-family=\"Inter Variable, Inter, sans-serif\" font-size=\"12\" fill=\"#5d5566\">otraempresa.com › envases</text><text x=\"20\" y=\"184\" font-family=\"Inter Variable, Inter, sans-serif\" font-size=\"14\" fill=\"#5d5566\">Envases y embalajes para todo tipo de sectores</text>\n<rect x=\"4\" y=\"204\" width=\"512\" height=\"104\" rx=\"14\" fill=\"#f3ecf6\"/><text x=\"20\" y=\"228\" font-family=\"Inter Variable, Inter, sans-serif\" font-size=\"13\" font-weight=\"600\" fill=\"#17121c\">Visitas desde Google</text><text x=\"400\" y=\"228\" font-family=\"Inter Variable, Inter, sans-serif\" font-size=\"12\" fill=\"#5d5566\">últimos 6 meses</text>\n<g fill=\"url(#g)\"><rect x=\"24\" y=\"276\" width=\"56\" height=\"20\" rx=\"5\" opacity=\".45\"/><rect x=\"104\" y=\"268\" width=\"56\" height=\"28\" rx=\"5\" opacity=\".55\"/><rect x=\"184\" y=\"258\" width=\"56\" height=\"38\" rx=\"5\" opacity=\".65\"/><rect x=\"264\" y=\"250\" width=\"56\" height=\"46\" rx=\"5\" opacity=\".75\"/><rect x=\"344\" y=\"242\" width=\"56\" height=\"54\" rx=\"5\" opacity=\".88\"/><rect x=\"424\" y=\"236\" width=\"56\" height=\"60\" rx=\"5\"/></g>\n<text x=\"4\" y=\"326\" font-family=\"Inter Variable, Inter, sans-serif\" font-size=\"13\" fill=\"#5d5566\">Ejemplo ilustrativo</text></svg>",
    "asunto": "SEO",
    "problema": {
      "titulo": "Si no apareces en Google, no existes",
      "items": [
        [
          "trending-down",
          "Apareces en la página 3",
          "Y casi nadie pasa de la primera página de resultados."
        ],
        [
          "map-pin",
          "Tu ficha de Google, a medias",
          "Sin fotos, sin horarios correctos y sin opiniones, mientras tu competencia lo tiene todo."
        ],
        [
          "wallet",
          "Pagas por cada visita",
          "Todo el tráfico llega por anuncios; cuando dejas de pagar, dejan de llegar clientes."
        ]
      ]
    },
    "solucion": {
      "titulo": "Trabajo constante para subir posiciones",
      "items": [
        [
          "wrench",
          "Web en orden",
          "Revisamos lo que impide a Google entender tu web y lo corregimos: velocidad, textos y estructura."
        ],
        [
          "map-pin",
          "Ficha de Google completa",
          "Fotos, horarios, servicios y una forma sencilla de conseguir más opiniones de clientes."
        ],
        [
          "pen-line",
          "Contenidos que atraen clientes",
          "Páginas y artículos que responden a lo que tus clientes buscan de verdad."
        ]
      ]
    },
    "ejemplos": {
      "titulo": "Qué recibes cada mes",
      "items": [
        [
          "Informe claro",
          "En qué posición estás para las búsquedas que importan y cuántas visitas y contactos llegan."
        ],
        [
          "Mejoras hechas",
          "La lista de lo que hemos cambiado ese mes y por qué."
        ],
        [
          "Siguiente paso",
          "Qué haremos el mes siguiente, para que siempre sepas en qué se invierte tu dinero."
        ]
      ]
    },
    "pasos": [
      [
        "Revisión gratuita",
        "Miramos tu web y tu ficha de Google y te decimos qué está fallando y qué se puede ganar."
      ],
      [
        "Puesta a punto",
        "Corregimos lo urgente y completamos tu ficha de Google en las primeras semanas."
      ],
      [
        "Trabajo mensual",
        "Contenidos, mejoras y un informe cada mes con los resultados."
      ]
    ],
    "precios": [
      {
        "nombre": "Puesta a punto",
        "precio": "Desde 500 €",
        "unidad": "pago único",
        "items": [
          "Revisión completa de la web",
          "Corrección de errores",
          "Ficha de Google completa"
        ],
        "destacado": false
      },
      {
        "nombre": "Plan mensual",
        "precio": "Desde 300 €",
        "unidad": "/ mes",
        "items": [
          "Contenidos nuevos cada mes",
          "Mejoras continuas",
          "Informe mensual claro",
          "Sin permanencia"
        ],
        "destacado": true
      }
    ],
    "nota": "Precios sin IVA. Los resultados en Google se notan a partir del tercer o cuarto mes; te lo decimos claro desde el principio.",
    "quien": {
      "titulo": "Un solo interlocutor, especialistas en cada tarea",
      "intro": [
        "En alwaysInDEV trabajamos con profesionales de posicionamiento en Google que seleccionamos y coordinamos nosotros. Tú hablas siempre con uno de nosotros dos, que se encarga de que se cumpla lo acordado.",
        "Antes de empezar te enseñamos los resultados que se pueden esperar, y cada mes ves en un informe sencillo si se están cumpliendo."
      ]
    },
    "faq": [
      [
        "¿Cuándo veré resultados?",
        "Las primeras mejoras se notan en pocas semanas, pero los resultados sólidos llegan a partir del tercer o cuarto mes."
      ],
      [
        "¿Me garantizáis salir el primero?",
        "Nadie puede garantizarlo honestamente. Lo que sí garantizamos es el trabajo hecho cada mes y un informe claro de cómo avanzas."
      ],
      [
        "¿Tengo que cambiar de web?",
        "Normalmente no. Si tu web tiene problemas graves te lo diremos, y te podemos ayudar con una nueva."
      ],
      [
        "¿Puedo dejarlo cuando quiera?",
        "Sí, el plan mensual no tiene permanencia."
      ]
    ],
    "cta": [
      "¿En qué posición apareces hoy?",
      "Te hacemos una revisión gratuita de tu web y tu ficha de Google y te contamos qué se puede ganar."
    ],
    "flota": [
      "1.º",
      "en tu búsqueda clave"
    ]
  },
  {
    "slug": "marketing",
    "icono": "megaphone",
    "corto": "Marketing digital",
    "tarjeta": "Campañas, redes sociales y email para conseguir más clientes.",
    "title": "Marketing digital para conseguir clientes",
    "desc": "Campañas en Google y redes sociales, email y gestión de redes para conseguir más clientes. Con un informe mensual que dice cuánto cuesta cada contacto.",
    "chip": "Anuncios · Redes sociales · Email",
    "h1": [
      "Más clientes, ",
      "no solo más «me gusta»."
    ],
    "lead": "Campañas en Google y en redes sociales, emails y publicaciones pensadas para un objetivo: que te llamen o te escriban clientes nuevos. Y cada mes, un informe que te dice cuánto te ha costado cada contacto.",
    "stats": [
      [
        "30 min",
        "llamada gratuita"
      ],
      [
        "Desde 450 €",
        "gestión al mes"
      ],
      [
        "Sin permanencia",
        "en la gestión"
      ]
    ],
    "svg": "<svg viewBox=\"0 0 520 330\" role=\"img\" aria-label=\"Ejemplo de resumen mensual de una campaña\"><defs><linearGradient id=\"g\" x1=\"0\" x2=\"1\"><stop offset=\"0\" stop-color=\"#8b4fb0\"/><stop offset=\"1\" stop-color=\"#e50055\"/></linearGradient></defs> <text x=\"4\" y=\"22\" font-size=\"17\" font-family=\"Space Grotesk Variable, Space Grotesk, sans-serif\" font-weight=\"700\" fill=\"#17121c\">Resumen de noviembre</text> <g font-family=\"Inter Variable, Inter, sans-serif\" font-size=\"12\" fill=\"#5d5566\"> <rect x=\"4\" y=\"38\" width=\"160\" height=\"62\" rx=\"12\" fill=\"#f5f1f6\"/><text x=\"16\" y=\"58\">Personas alcanzadas</text><text x=\"16\" y=\"86\" font-size=\"20\" font-weight=\"700\" fill=\"#17121c\">48.300</text> <rect x=\"180\" y=\"38\" width=\"160\" height=\"62\" rx=\"12\" fill=\"#f5f1f6\"/><text x=\"192\" y=\"58\">Peticiones de contacto</text><text x=\"192\" y=\"86\" font-size=\"20\" font-weight=\"700\" fill=\"#c0135a\">64</text> <rect x=\"356\" y=\"38\" width=\"160\" height=\"62\" rx=\"12\" fill=\"#f5f1f6\"/><text x=\"368\" y=\"58\">Coste por contacto</text><text x=\"368\" y=\"86\" font-size=\"20\" font-weight=\"700\" fill=\"#17121c\">18 €</text> </g> <g font-family=\"Inter Variable, Inter, sans-serif\" font-size=\"13\" fill=\"#17121c\"> <text x=\"4\" y=\"140\">Google</text><rect x=\"110\" y=\"126\" width=\"300\" height=\"20\" rx=\"10\" fill=\"url(#g)\"/><text x=\"420\" y=\"141\" font-weight=\"600\">29</text> <text x=\"4\" y=\"180\">LinkedIn</text><rect x=\"110\" y=\"166\" width=\"190\" height=\"20\" rx=\"10\" fill=\"url(#g)\" opacity=\"0.85\"/><text x=\"310\" y=\"181\" font-weight=\"600\">17</text> <text x=\"4\" y=\"220\">Email</text><rect x=\"110\" y=\"206\" width=\"140\" height=\"20\" rx=\"10\" fill=\"url(#g)\" opacity=\"0.7\"/><text x=\"260\" y=\"221\" font-weight=\"600\">12</text> <text x=\"4\" y=\"260\">Instagram</text><rect x=\"110\" y=\"246\" width=\"70\" height=\"20\" rx=\"10\" fill=\"url(#g)\" opacity=\"0.55\"/><text x=\"190\" y=\"261\" font-weight=\"600\">6</text> </g> <text x=\"4\" y=\"300\" font-family=\"Inter Variable, Inter, sans-serif\" font-size=\"12\" fill=\"#5d5566\">Peticiones de contacto por canal</text> <text x=\"4\" y=\"322\" font-family=\"Inter Variable, Inter, sans-serif\" font-size=\"13\" fill=\"#5d5566\">Datos de ejemplo</text></svg>",
    "asunto": "Marketing digital",
    "problema": {
      "titulo": "Inviertes en marketing, pero no sabes qué funciona",
      "items": [
        [
          "dices",
          "Anuncios a ciegas",
          "Se gasta dinero cada mes sin saber cuántos clientes ha traído."
        ],
        [
          "smartphone",
          "Redes abandonadas",
          "Las publicaciones salen cuando alguien tiene un rato, o no salen."
        ],
        [
          "mailbox",
          "Clientes olvidados",
          "Tienes una lista de clientes y contactos a la que nunca escribes."
        ]
      ]
    },
    "solucion": {
      "titulo": "Un plan sencillo, medido y constante",
      "items": [
        [
          "target",
          "Anuncios con objetivo",
          "En Google, Meta o LinkedIn, dirigidos a quien de verdad puede comprarte."
        ],
        [
          "calendar-days",
          "Redes al día",
          "Un calendario de publicaciones que preparamos nosotros y tú apruebas."
        ],
        [
          "mail",
          "Email que vende",
          "Boletines y campañas a tus clientes para que vuelvan a comprar."
        ]
      ]
    },
    "ejemplos": {
      "titulo": "Qué recibes cada mes",
      "items": [
        [
          "Campañas gestionadas",
          "Las creamos, las vigilamos y movemos el presupuesto hacia lo que funciona."
        ],
        [
          "Contenido listo",
          "Textos e imágenes para tus redes y emails, aprobados por ti antes de publicarse."
        ],
        [
          "Informe con euros",
          "Cuánto has invertido, cuántos contactos han llegado y cuánto ha costado cada uno."
        ]
      ]
    },
    "pasos": [
      [
        "Llamada gratuita",
        "30 minutos para entender a quién vendes y qué has probado hasta ahora."
      ],
      [
        "Plan y puesta en marcha",
        "Te proponemos canales, mensajes y presupuesto, y lo ponemos en marcha cuando lo apruebes."
      ],
      [
        "Gestión mensual",
        "Ajustes continuos e informe mensual con los resultados."
      ]
    ],
    "precios": [
      {
        "nombre": "Puesta en marcha",
        "precio": "Desde 400 €",
        "unidad": "pago único",
        "items": [
          "Plan de canales y mensajes",
          "Configuración de cuentas y medición",
          "Primeras campañas"
        ],
        "destacado": false
      },
      {
        "nombre": "Gestión mensual",
        "precio": "Desde 450 €",
        "unidad": "/ mes",
        "items": [
          "Gestión de campañas",
          "Contenido para redes y email",
          "Informe mensual con resultados",
          "Sin permanencia"
        ],
        "destacado": true
      }
    ],
    "nota": "Precios sin IVA. El dinero que se invierte en anuncios va aparte y lo pagas directamente a Google, Meta o LinkedIn; tú decides cuánto.",
    "quien": {
      "titulo": "Un solo interlocutor, especialistas en cada tarea",
      "intro": [
        "En alwaysInDEV trabajamos con profesionales de marketing digital que seleccionamos y coordinamos nosotros. Tú hablas siempre con uno de nosotros dos, que se encarga de que se cumpla lo acordado.",
        "Nos fijamos en lo que importa a una empresa: cuántos contactos y clientes llegan y cuánto cuestan, y lo medimos con el mismo rigor con el que trabajamos los datos."
      ]
    },
    "faq": [
      [
        "¿Cuánto tengo que invertir en anuncios?",
        "Depende del sector y la zona. Para empezar a sacar conclusiones, suele bastar con 300 a 600 € al mes."
      ],
      [
        "¿Quién escribe las publicaciones?",
        "Nosotros. Tú solo las revisas y apruebas antes de que salgan."
      ],
      [
        "¿Las cuentas son mías?",
        "Sí, siempre. Las campañas y redes se quedan a tu nombre aunque dejes de trabajar con nosotros."
      ],
      [
        "¿Puedo dejarlo cuando quiera?",
        "Sí, la gestión mensual no tiene permanencia."
      ]
    ],
    "cta": [
      "¿Cuántos clientes te trae hoy internet?",
      "En 30 minutos revisamos lo que haces y te proponemos un plan con números."
    ],
    "flota": [
      "64",
      "contactos nuevos este mes"
    ]
  },
  {
    "slug": "video",
    "icono": "clapperboard",
    "corto": "Contenido audiovisual",
    "tarjeta": "Vídeos para tu web, redes o YouTube, del guion a la edición.",
    "title": "Vídeos para empresas: web, redes y YouTube",
    "desc": "Vídeos para tu web, tus redes sociales o YouTube, del guion a la edición. Packs de vídeos cortos y vídeos de empresa con precio cerrado.",
    "chip": "Redes sociales · Web · YouTube",
    "h1": [
      "Vídeos que explican ",
      "lo que haces mejor que un texto."
    ],
    "lead": "Te ayudamos con todo el proceso: la idea, el guion, la grabación y la edición. Vídeos cortos para redes sociales, vídeos de presentación para tu web o contenido para un canal de YouTube.",
    "stats": [
      [
        "30 min",
        "llamada gratuita"
      ],
      [
        "Desde 600 €",
        "pack de 4 vídeos"
      ],
      [
        "Precio cerrado",
        "antes de grabar"
      ]
    ],
    "svg": "<svg viewBox=\"0 0 520 330\" role=\"img\" aria-label=\"Ejemplo de vídeo en formato horizontal y vertical, con subtítulos\"><defs><linearGradient id=\"g\" x1=\"0\" x2=\"1\"><stop offset=\"0\" stop-color=\"#8b4fb0\"/><stop offset=\"1\" stop-color=\"#e50055\"/></linearGradient></defs><rect x=\"4\" y=\"4\" width=\"370\" height=\"210\" rx=\"14\" fill=\"#2a1f33\"/><rect x=\"4\" y=\"4\" width=\"370\" height=\"210\" rx=\"14\" fill=\"url(#g)\" opacity=\".35\"/>\n<rect x=\"30\" y=\"40\" width=\"120\" height=\"120\" rx=\"60\" fill=\"#fff\" opacity=\".12\"/><rect x=\"200\" y=\"70\" width=\"140\" height=\"90\" rx=\"10\" fill=\"#fff\" opacity=\".1\"/><circle cx=\"189\" cy=\"104\" r=\"28\" fill=\"#fff\" opacity=\".95\"/><path d=\"M181,91 L201,104 L181,117 Z\" fill=\"#c0135a\"/>\n<rect x=\"64\" y=\"168\" width=\"250\" height=\"28\" rx=\"6\" fill=\"#000\" opacity=\".55\"/><text x=\"78\" y=\"187\" font-family=\"Inter Variable, Inter, sans-serif\" font-size=\"13\" fill=\"#fff\">«Fabricamos cada envase a medida»</text>\n<text x=\"20\" y=\"26\" font-family=\"Inter Variable, Inter, sans-serif\" font-size=\"12\" font-weight=\"600\" fill=\"#fff\" opacity=\".9\">Vídeo de presentación · 1:12</text>\n<rect x=\"392\" y=\"4\" width=\"124\" height=\"220\" rx=\"16\" fill=\"#17121c\"/><rect x=\"398\" y=\"12\" width=\"112\" height=\"204\" rx=\"11\" fill=\"url(#g)\"/><rect x=\"398\" y=\"12\" width=\"112\" height=\"204\" rx=\"11\" fill=\"#2a1f33\" opacity=\".35\"/>\n<circle cx=\"454\" cy=\"88\" r=\"22\" fill=\"#fff\" opacity=\".9\"/><path d=\"M448,78 L464,88 L448,98 Z\" fill=\"#c0135a\"/><rect x=\"408\" y=\"150\" width=\"92\" height=\"40\" rx=\"6\" fill=\"#000\" opacity=\".5\"/><text x=\"416\" y=\"167\" font-family=\"Inter Variable, Inter, sans-serif\" font-size=\"11\" fill=\"#fff\">Así se hace</text><text x=\"416\" y=\"182\" font-family=\"Inter Variable, Inter, sans-serif\" font-size=\"11\" fill=\"#fff\">en 30 segundos</text><text x=\"408\" y=\"208\" font-family=\"Inter Variable, Inter, sans-serif\" font-size=\"10\" fill=\"#fff\" opacity=\".85\">♥ 1,2 mil</text>\n<g font-family=\"Inter Variable, Inter, sans-serif\" font-size=\"12\" fill=\"#5d5566\"><text x=\"4\" y=\"246\">Guion</text><text x=\"96\" y=\"246\">Grabación</text><text x=\"214\" y=\"246\">Edición</text><text x=\"330\" y=\"246\">Subtítulos</text></g>\n<rect x=\"4\" y=\"256\" width=\"512\" height=\"10\" rx=\"5\" fill=\"#ebe4ee\"/><rect x=\"4\" y=\"256\" width=\"330\" height=\"10\" rx=\"5\" fill=\"url(#g)\"/>\n<g><rect x=\"4\" y=\"276\" width=\"86\" height=\"22\" rx=\"6\" fill=\"#efe1f4\"/><rect x=\"96\" y=\"276\" width=\"112\" height=\"22\" rx=\"6\" fill=\"#f8d9e6\"/><rect x=\"214\" y=\"276\" width=\"110\" height=\"22\" rx=\"6\" fill=\"#efe1f4\"/><rect x=\"330\" y=\"276\" width=\"90\" height=\"22\" rx=\"6\" fill=\"#f8d9e6\"/><rect x=\"426\" y=\"276\" width=\"90\" height=\"22\" rx=\"6\" fill=\"#efe1f4\"/></g>\n<text x=\"4\" y=\"326\" font-family=\"Inter Variable, Inter, sans-serif\" font-size=\"13\" fill=\"#5d5566\">Horizontal para web y YouTube · vertical para redes · Ejemplo ilustrativo</text></svg>",
    "asunto": "Contenido audiovisual",
    "problema": {
      "titulo": "Sabes que necesitas vídeo, pero no sabes por dónde empezar",
      "items": [
        [
          "video",
          "Nadie tiene tiempo",
          "Grabar, editar y publicar requiere horas que tu equipo no tiene."
        ],
        [
          "eye-off",
          "Resultados caseros",
          "Vídeos grabados con prisa que no transmiten lo bien que trabajas."
        ],
        [
          "puzzle",
          "Sin un plan",
          "Se graba algo de vez en cuando, sin una idea clara de para qué sirve."
        ]
      ]
    },
    "solucion": {
      "titulo": "Contenido con un objetivo, hecho por profesionales",
      "items": [
        [
          "notebook-pen",
          "Idea y guion",
          "Pensamos qué contar y cómo, según a quién quieres llegar."
        ],
        [
          "mic",
          "Grabación",
          "En tu empresa o en remoto, con equipo profesional y sin interrumpir vuestro trabajo."
        ],
        [
          "scissors",
          "Edición lista para publicar",
          "Con subtítulos, en vertical para redes y en horizontal para web y YouTube."
        ]
      ]
    },
    "ejemplos": {
      "titulo": "Lo que más nos piden",
      "items": [
        [
          "Vídeo de presentación",
          "Quiénes sois y qué hacéis, en uno o dos minutos, para la web y las presentaciones a clientes."
        ],
        [
          "Pack de vídeos cortos",
          "Varias piezas para redes a partir de una sola jornada de grabación."
        ],
        [
          "Canal de YouTube",
          "Plan de contenidos, edición y publicación para un canal de empresa."
        ]
      ]
    },
    "pasos": [
      [
        "Llamada gratuita",
        "30 minutos para ver qué quieres contar, a quién y dónde se va a publicar."
      ],
      [
        "Guion y grabación",
        "Te pasamos el guion para que lo apruebes y organizamos la grabación."
      ],
      [
        "Edición y entrega",
        "Recibes los vídeos con una ronda de cambios incluida."
      ]
    ],
    "precios": [
      {
        "nombre": "Pack de vídeos cortos",
        "precio": "Desde 600 €",
        "unidad": "4 vídeos",
        "items": [
          "Idea y guion de cada vídeo",
          "Edición con subtítulos",
          "Formato vertical para redes",
          "1 ronda de cambios"
        ],
        "destacado": true
      },
      {
        "nombre": "Vídeo de presentación",
        "precio": "Desde 1.200 €",
        "unidad": "por vídeo",
        "items": [
          "Guion y grabación",
          "Edición profesional con música",
          "Versión para web y para redes"
        ],
        "destacado": false
      }
    ],
    "nota": "Precios sin IVA. Los desplazamientos, si hacen falta, se presupuestan aparte. El precio exacto se fija por escrito tras la llamada.",
    "quien": {
      "titulo": "Un solo interlocutor, especialistas en cada tarea",
      "intro": [
        "Coordinamos a profesionales del vídeo que seleccionamos nosotros, y tú hablas siempre con uno de nosotros dos."
      ]
    },
    "faq": [
      [
        "¿Tenemos que salir nosotros en el vídeo?",
        "No es obligatorio. Se puede contar con imágenes de vuestro trabajo, voz en off o animaciones."
      ],
      [
        "¿Grabáis en nuestra empresa?",
        "Sí, o en remoto si lo preferís. Organizamos la jornada para molestar lo menos posible."
      ],
      [
        "¿Los vídeos son nuestros?",
        "Sí. Los puedes usar donde quieras, sin límite de tiempo."
      ],
      [
        "¿Cuánto se tarda?",
        "Depende de cuántos vídeos y de la grabación. Te damos las fechas por escrito tras la llamada."
      ]
    ],
    "cta": [
      "¿Qué te gustaría contar en vídeo?",
      "En 30 minutos te proponemos la idea, el formato y el precio."
    ],
    "flota": [
      "2 formatos",
      "de una sola grabación"
    ]
  },
  {
    "slug": "web",
    "icono": "monitor-smartphone",
    "corto": "Páginas web",
    "tarjeta": "Webs y páginas de producto claras, rápidas y fáciles de mantener.",
    "title": "Páginas web para empresas, claras y rápidas",
    "desc": "Diseñamos webs de empresa y páginas de producto claras, rápidas y fáciles de mantener, pensadas para que te pidan presupuesto. Precio cerrado.",
    "chip": "Web de empresa · Páginas de producto · Precio cerrado",
    "h1": [
      "Una web que trabaja ",
      "para conseguirte clientes."
    ],
    "lead": "Webs claras, rápidas y fáciles de actualizar, pensadas para que quien entra entienda en segundos qué haces y te pida presupuesto. Te la entregamos con los textos, preparada para Google y lista para crecer.",
    "stats": [
      [
        "30 min",
        "llamada gratuita"
      ],
      [
        "Desde 1.200 €",
        "web de empresa"
      ],
      [
        "Tuya",
        "dominio, textos y diseño"
      ]
    ],
    "svg": "<svg viewBox=\"0 0 520 330\" role=\"img\" aria-label=\"Ejemplo de página web de empresa en ordenador y en móvil\"><defs><linearGradient id=\"g\" x1=\"0\" x2=\"1\"><stop offset=\"0\" stop-color=\"#8b4fb0\"/><stop offset=\"1\" stop-color=\"#e50055\"/></linearGradient></defs><rect x=\"4\" y=\"4\" width=\"430\" height=\"290\" rx=\"14\" fill=\"#fff\" stroke=\"#ebe4ee\"/><rect x=\"4\" y=\"4\" width=\"430\" height=\"30\" rx=\"14\" fill=\"#f3ecf6\"/><circle cx=\"22\" cy=\"19\" r=\"5\" fill=\"#e50055\"/><circle cx=\"38\" cy=\"19\" r=\"5\" fill=\"#d9a5e6\"/><circle cx=\"54\" cy=\"19\" r=\"5\" fill=\"#ebe4ee\"/><rect x=\"140\" y=\"10\" width=\"170\" height=\"18\" rx=\"9\" fill=\"#fff\"/><text x=\"156\" y=\"23\" font-family=\"Inter Variable, Inter, sans-serif\" font-size=\"11\" fill=\"#5d5566\">tuempresa.es</text>\n<text x=\"22\" y=\"60\" font-family=\"Inter Variable, Inter, sans-serif\" font-size=\"13\" font-weight=\"700\" fill=\"#17121c\">TuEmpresa</text><text x=\"230\" y=\"60\" font-family=\"Inter Variable, Inter, sans-serif\" font-size=\"11\" fill=\"#5d5566\">Productos   Empresa   Contacto</text>\n<text x=\"22\" y=\"100\" font-size=\"21\" font-family=\"Space Grotesk Variable, Space Grotesk, sans-serif\" font-weight=\"700\" fill=\"#17121c\">Envases para</text><text x=\"22\" y=\"124\" font-size=\"21\" font-family=\"Space Grotesk Variable, Space Grotesk, sans-serif\" font-weight=\"700\" fill=\"#17121c\">alimentación</text><text x=\"22\" y=\"148\" font-size=\"21\" font-family=\"Space Grotesk Variable, Space Grotesk, sans-serif\" font-weight=\"700\" fill=\"#c0135a\">en 24 h</text>\n<text x=\"22\" y=\"172\" font-family=\"Inter Variable, Inter, sans-serif\" font-size=\"12\" fill=\"#5d5566\">Fabricamos y enviamos a toda España.</text>\n<rect x=\"22\" y=\"186\" width=\"124\" height=\"32\" rx=\"16\" fill=\"url(#g)\"/><text x=\"37\" y=\"207\" font-family=\"Inter Variable, Inter, sans-serif\" font-size=\"12\" font-weight=\"600\" fill=\"#fff\">Pedir presupuesto</text>\n<rect x=\"236\" y=\"76\" width=\"180\" height=\"142\" rx=\"14\" fill=\"url(#g)\" opacity=\".16\"/><rect x=\"286\" y=\"112\" width=\"80\" height=\"70\" rx=\"8\" fill=\"#fff\" stroke=\"#8b4fb0\" stroke-width=\"2\"/><path d=\"M286,130 L366,130 M326,112 L326,182\" stroke=\"#8b4fb0\" stroke-width=\"2\"/>\n<g font-family=\"Inter Variable, Inter, sans-serif\" font-size=\"12\" fill=\"#17121c\"><rect x=\"22\" y=\"236\" width=\"122\" height=\"42\" rx=\"10\" fill=\"#f3ecf6\"/><text x=\"36\" y=\"262\">✓ Entrega 24 h</text><rect x=\"156\" y=\"236\" width=\"122\" height=\"42\" rx=\"10\" fill=\"#f3ecf6\"/><text x=\"170\" y=\"262\">✓ Envío gratis</text><rect x=\"290\" y=\"236\" width=\"126\" height=\"42\" rx=\"10\" fill=\"#f3ecf6\"/><text x=\"304\" y=\"262\">✓ Atención directa</text></g>\n<rect x=\"400\" y=\"96\" width=\"114\" height=\"212\" rx=\"18\" fill=\"#17121c\"/><rect x=\"407\" y=\"110\" width=\"100\" height=\"186\" rx=\"10\" fill=\"#fff\"/><text x=\"415\" y=\"134\" font-size=\"13\" font-family=\"Space Grotesk Variable, Space Grotesk, sans-serif\" font-weight=\"700\" fill=\"#17121c\">Envases para</text><text x=\"415\" y=\"150\" font-size=\"13\" font-family=\"Space Grotesk Variable, Space Grotesk, sans-serif\" font-weight=\"700\" fill=\"#c0135a\">alimentación</text><rect x=\"415\" y=\"162\" width=\"84\" height=\"56\" rx=\"8\" fill=\"url(#g)\" opacity=\".18\"/><rect x=\"415\" y=\"230\" width=\"84\" height=\"22\" rx=\"11\" fill=\"url(#g)\"/><text x=\"425\" y=\"245\" font-family=\"Inter Variable, Inter, sans-serif\" font-size=\"10\" font-weight=\"600\" fill=\"#fff\">Pedir presupuesto</text><rect x=\"415\" y=\"262\" width=\"84\" height=\"8\" rx=\"4\" fill=\"#ebe4ee\"/><rect x=\"415\" y=\"276\" width=\"60\" height=\"8\" rx=\"4\" fill=\"#ebe4ee\"/>\n<text x=\"4\" y=\"326\" font-family=\"Inter Variable, Inter, sans-serif\" font-size=\"13\" fill=\"#5d5566\">Se ve bien en ordenador y en móvil · Ejemplo ilustrativo</text></svg>",
    "asunto": "Páginas web",
    "problema": {
      "titulo": "Tu web no está a la altura de tu empresa",
      "items": [
        [
          "gauge",
          "Lenta y anticuada",
          "Tarda en cargar, no se ve bien en el móvil y da una imagen que no te representa."
        ],
        [
          "message-circle-question",
          "No dice lo que haces",
          "Quien entra no entiende en qué eres bueno ni cómo contactarte."
        ],
        [
          "lock",
          "Imposible de cambiar",
          "Cada pequeño cambio depende de alguien que tarda semanas en hacerlo."
        ]
      ]
    },
    "solucion": {
      "titulo": "Una web pensada para vender",
      "items": [
        [
          "compass",
          "Mensaje claro",
          "Te ayudamos con los textos para que se entienda qué haces y por qué elegirte."
        ],
        [
          "zap",
          "Rápida y en el móvil",
          "Carga al instante y se ve perfecta en cualquier pantalla."
        ],
        [
          "pencil",
          "Fácil de mantener",
          "Podrás cambiar textos e imágenes tú mismo, o pedírnoslo con el mantenimiento."
        ]
      ]
    },
    "ejemplos": {
      "titulo": "Lo que más nos piden",
      "items": [
        [
          "Web de empresa",
          "Inicio, servicios, quiénes somos y contacto, con formulario de presupuesto."
        ],
        [
          "Página de producto o servicio",
          "Una página específica para una campaña o un producto concreto."
        ],
        [
          "Renovación",
          "Nueva imagen y textos para una web que ya existe, sin perder lo que ya funciona en Google."
        ]
      ]
    },
    "pasos": [
      [
        "Llamada gratuita",
        "30 minutos para ver qué necesitas, qué te gusta y qué no."
      ],
      [
        "Diseño y textos",
        "Te enseñamos la propuesta y la ajustamos contigo antes de construirla."
      ],
      [
        "Publicación",
        "La ponemos en marcha con tu dominio, el formulario de contacto y lo necesario para Google."
      ]
    ],
    "precios": [
      {
        "nombre": "Web de empresa",
        "precio": "Desde 1.200 €",
        "unidad": "pago único",
        "items": [
          "Hasta 5 páginas",
          "Textos revisados",
          "Formulario de contacto",
          "Preparada para Google y para móvil"
        ],
        "destacado": true
      },
      {
        "nombre": "Mantenimiento",
        "precio": "Desde 40 €",
        "unidad": "/ mes",
        "items": [
          "Copias de seguridad y actualizaciones",
          "Pequeños cambios de contenido",
          "Sin permanencia"
        ],
        "destacado": false
      }
    ],
    "nota": "Precios sin IVA. El dominio y el alojamiento tienen un coste propio, normalmente bajo, que te diremos antes de empezar.",
    "quien": {
      "titulo": "Un solo interlocutor, especialistas en cada tarea",
      "intro": [
        "En alwaysInDEV trabajamos con profesionales de diseño y desarrollo web que seleccionamos y coordinamos nosotros. Tú hablas siempre con uno de nosotros dos, que se encarga de que se cumpla lo acordado.",
        "Antes de construir nada te enseñamos el diseño y lo ajustamos contigo, para que la web final sea exactamente la que esperabas."
      ]
    },
    "faq": [
      [
        "¿La web será mía?",
        "Sí. El dominio, los textos y el diseño son tuyos, y te damos todos los accesos."
      ],
      [
        "¿Me ayudáis con los textos?",
        "Sí. Partimos de lo que nos cuentes y te proponemos textos claros que luego revisas."
      ],
      [
        "¿Podré cambiar cosas yo?",
        "Sí, te enseñamos a cambiar textos e imágenes. Si prefieres no tocarla, lo hacemos nosotros con el mantenimiento."
      ],
      [
        "¿Cuánto se tarda?",
        "Depende del número de páginas y de cuándo tengamos los textos e imágenes. Te damos las fechas por escrito tras la llamada."
      ]
    ],
    "cta": [
      "¿Hablamos de tu nueva web?",
      "En 30 minutos vemos qué necesitas y te damos un precio cerrado."
    ],
    "flota": [
      "Móvil",
      "y ordenador, sin esfuerzo"
    ]
  },
  {
    "slug": "formacion-empresas",
    "icono": "graduation-cap",
    "corto": "Formación",
    "tarjeta": "Cursos prácticos para que tu equipo saque partido a Excel, Power BI y la IA.",
    "title": "Formación en Excel, Power BI e IA para equipos",
    "desc": "Cursos prácticos para que tu equipo saque partido a Excel, Power BI y la inteligencia artificial, con ejercicios sobre vuestros propios archivos.",
    "chip": "Excel · Power BI · Inteligencia artificial",
    "h1": [
      "Que tu equipo trabaje mejor ",
      "con las herramientas que ya tiene."
    ],
    "lead": "Cursos prácticos de Excel, Power BI e inteligencia artificial para equipos de empresa, en vuestras oficinas o en remoto. Sin teoría de más: cada ejercicio se hace con vuestros propios archivos y casos.",
    "stats": [
      [
        "30 min",
        "llamada gratuita"
      ],
      [
        "Desde 600 €",
        "taller de 4 horas"
      ],
      [
        "FUNDAE",
        "bonificable en muchos casos"
      ]
    ],
    "svg": "<svg viewBox=\"0 0 520 330\" role=\"img\" aria-label=\"Ejemplo de programa de formación para un equipo\"><defs><linearGradient id=\"g\" x1=\"0\" x2=\"1\"><stop offset=\"0\" stop-color=\"#8b4fb0\"/><stop offset=\"1\" stop-color=\"#e50055\"/></linearGradient></defs> <text x=\"4\" y=\"22\" font-size=\"17\" font-family=\"Space Grotesk Variable, Space Grotesk, sans-serif\" font-weight=\"700\" fill=\"#17121c\">Taller para tu equipo · 4 sesiones</text> <g font-family=\"Inter Variable, Inter, sans-serif\" font-size=\"14\" fill=\"#17121c\"> <rect x=\"4\" y=\"40\" width=\"512\" height=\"50\" rx=\"12\" fill=\"#f5f1f6\"/><text x=\"22\" y=\"70\" font-weight=\"600\">1. Excel sin perder tiempo</text><text x=\"440\" y=\"70\" fill=\"#c0135a\" font-weight=\"700\">✓ Hecho</text> <rect x=\"4\" y=\"100\" width=\"512\" height=\"50\" rx=\"12\" fill=\"#f5f1f6\"/><text x=\"22\" y=\"130\" font-weight=\"600\">2. Tu primer panel en Power BI</text><text x=\"440\" y=\"130\" fill=\"#c0135a\" font-weight=\"700\">✓ Hecho</text> <rect x=\"4\" y=\"160\" width=\"512\" height=\"50\" rx=\"12\" fill=\"#fff\" stroke=\"url(#g)\" stroke-width=\"2\"/><text x=\"22\" y=\"190\" font-weight=\"600\">3. IA en el día a día: ChatGPT y Copilot</text><text x=\"440\" y=\"190\" fill=\"#8b4fb0\" font-weight=\"700\">Hoy</text> <rect x=\"4\" y=\"220\" width=\"512\" height=\"50\" rx=\"12\" fill=\"#f5f1f6\"/><text x=\"22\" y=\"250\" font-weight=\"600\" fill=\"#5d5566\">4. Caso práctico con vuestros datos</text> </g> <rect x=\"4\" y=\"290\" width=\"512\" height=\"10\" rx=\"5\" fill=\"#ebe4ee\"/><rect x=\"4\" y=\"290\" width=\"300\" height=\"10\" rx=\"5\" fill=\"url(#g)\"/> <text x=\"4\" y=\"322\" font-family=\"Inter Variable, Inter, sans-serif\" font-size=\"13\" fill=\"#5d5566\">Con ejercicios sobre vuestros propios archivos · Ejemplo ilustrativo</text></svg>",
    "asunto": "Formación",
    "problema": {
      "titulo": "Las herramientas están, pero se usan a medias",
      "items": [
        [
          "timer",
          "Horas en Excel",
          "Tareas que se podrían hacer en minutos llevan una mañana entera."
        ],
        [
          "chart-column",
          "Power BI sin usar",
          "La empresa paga las licencias, pero los informes los sigue haciendo una sola persona."
        ],
        [
          "bot",
          "La IA, a escondidas",
          "Cada uno la usa a su manera, sin criterio y sin cuidar los datos de la empresa."
        ]
      ]
    },
    "solucion": {
      "titulo": "Formación práctica y a medida",
      "items": [
        [
          "target",
          "Adaptada a tu equipo",
          "Partimos de lo que hacéis cada día y del nivel de cada persona."
        ],
        [
          "flask-conical",
          "Con casos reales",
          "Los ejercicios se hacen con vuestros archivos, no con ejemplos de libro."
        ],
        [
          "bookmark",
          "Material para quedarse",
          "Guías y plantillas para seguir aplicándolo después del curso."
        ]
      ]
    },
    "ejemplos": {
      "titulo": "Los cursos más pedidos",
      "items": [
        [
          "Excel para el día a día",
          "Tablas, fórmulas útiles y tablas dinámicas para dejar de hacer cosas a mano."
        ],
        [
          "Power BI desde cero",
          "Cómo leer, filtrar y crear vuestros propios paneles."
        ],
        [
          "IA en la oficina",
          "Cómo usar ChatGPT, Copilot y otras herramientas con criterio y de forma segura."
        ]
      ]
    },
    "pasos": [
      [
        "Llamada gratuita",
        "30 minutos para ver qué hace tu equipo, qué nivel tiene y qué quieres conseguir."
      ],
      [
        "Programa a medida",
        "Te proponemos contenidos, duración y fechas para que los apruebes."
      ],
      [
        "Formación y seguimiento",
        "Las sesiones, el material y una sesión de dudas unas semanas después."
      ]
    ],
    "precios": [
      {
        "nombre": "Taller",
        "precio": "Desde 600 €",
        "unidad": "4 horas",
        "items": [
          "Hasta 10 personas",
          "Presencial o en remoto",
          "Material y plantillas"
        ],
        "destacado": false
      },
      {
        "nombre": "Curso a medida",
        "precio": "Desde 1.500 €",
        "unidad": "programa completo",
        "items": [
          "Varias sesiones adaptadas a tu equipo",
          "Ejercicios con vuestros archivos",
          "Sesión de dudas posterior",
          "Material y plantillas"
        ],
        "destacado": true
      }
    ],
    "nota": "Precios sin IVA. Los desplazamientos, si hacen falta, se presupuestan aparte. En muchos casos se puede bonificar con el crédito de formación de la empresa (FUNDAE).",
    "quien": {
      "titulo": "Dos socios especialistas en datos e inteligencia artificial",
      "intro": [
        "Explicamos estas herramientas cada día a personas que no son técnicas, en empresas, escuelas y en el canal de YouTube de alwaysInDEV."
      ]
    },
    "faq": [
      [
        "¿Para qué nivel es?",
        "Para cualquiera. Antes del curso vemos el nivel de cada persona y adaptamos el contenido."
      ],
      [
        "¿Se puede bonificar?",
        "En muchos casos sí, a través de FUNDAE, con el crédito de formación que tiene tu empresa. Te explicamos cómo."
      ],
      [
        "¿Lo hacéis en nuestras oficinas?",
        "Sí, o en remoto por videollamada, como prefiráis."
      ],
      [
        "¿Hay certificado?",
        "Sí, cada persona recibe un certificado de asistencia con los contenidos y las horas."
      ]
    ],
    "cta": [
      "¿Qué le vendría bien aprender a tu equipo?",
      "En 30 minutos te proponemos un programa a medida y un precio."
    ],
    "flota": [
      "4 sesiones",
      "con vuestros propios archivos"
    ]
  }
];
