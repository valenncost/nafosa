/*
  ============================================================
  Nafosa Argentina · DATOS Y TEXTOS DE LA WEB
  ============================================================
  Todo lo que se puede cambiar sin tocar el diseño está acá:
  datos de contacto, números, productos, fotos y TODOS los textos
  en español (es) e inglés (en).

  - Cambiá lo que está entre comillas (o los números) y guardá.
  - Ojo: no borres las comas ni las llaves { } [ ].
  - Lo que dice "A CONFIRMAR" no estaba en la web de Nafosa o
    aparecía distinto en dos lugares: hay que preguntarlo.

  PARA SUMAR CHINO (u otro idioma):
  1. Copiá el bloque entero textos.en, pegalo abajo como textos.zh
     y traducí los textos (no las claves).
  2. Agregá "zh" en idiomas: ["es", "en", "zh"].
  3. En index.html sumá un botón <button data-idioma="zh">中文</button>
     al lado de ES / EN (en la barra y en el menú).
  ============================================================
*/
window.CONFIG = {

  /* ---------- MODO MUESTRA ----------
     true  = el formulario y los botones de contacto NO mandan nada:
             muestran cómo llegaría el mensaje. (Para mostrar la demo.)
     false = funciona de verdad (abre el mail, WhatsApp o el teléfono).
     También se activa sola si la dirección termina en ?muestra  */
  modoMuestra: true,

  /* ---------- IDIOMAS ---------- */
  idiomas: ["es", "en"],
  idiomaPorDefecto: "es",   // si el navegador de la visita no está en ninguno de los idiomas

  /* ---------- COLORES ----------
     verde: sacado de los píxeles del logo original de Nafosa Argentina
     (NAFOSA_PATAGONIA_LOGO-03.png de alfalfadelapatagonia.com): #34D176.
     El manual de identidad de Nafosa (2019) dice Pantone 2420 C / #00C65E;
     el logo argentino usa este otro, un poco más claro.
     Sobre este verde el texto blanco NO se lee (2:1): va en pizarra (sobreVerde). */
  colores: {
    verde: "#34D176",        // el del logo · botones, franja de China y marcas
    verdeHondo: "#2ABB67",   // el verde al pasar el mouse (con texto pizarra: 5,9:1)
    verdeClaro: "#34D176",   // el verde para texto sobre fondo oscuro (7,4:1)
    verdeTexto: "#1C7D45",   // el mismo verde, oscuro, para texto y bordes sobre blanco (5,2:1)
    sobreVerde: "#1F2A30",   // el texto encima del verde
    pizarra: "#1F2A30"       // gris pizarra: textos y fondos oscuros
  },

  /* ---------- LOGO ----------
     Los archivos originales de la web de Nafosa, en img/, sin tocar.
     Si todavía no están, queda null y se ve el nombre en texto común
     (no se dibuja ningún logo). */
  logo: {
    oscuro: "img/logo-nafosa-patagonia.png",   // el original de alfalfadelapatagonia.com (2051 x 411, verde y gris, fondo transparente)
    // A CONFIRMAR: no hay versión blanca original de este logo en sus webs. Pedirla.
    // (Hay una blanca de "nafosa · Quality Nutrition" del grupo, que no es la de Argentina.)
    claro: null
  },

  /* ---------- LA EMPRESA ---------- */
  empresa: {
    razonSocial: "Alfalfa y Forraje de la Patagonia S.A.",
    nombre: "Nafosa Argentina",
    grupo: "Nafosa · Grupo Osés",
    webGrupo: "https://nafosa.es"
  },

  /* ---------- CONTACTO (de alfalfadelapatagonia.com) ---------- */
  contacto: {
    direccion: "Calle Ecuador 3551",
    zona: "Parque Industrial",
    ciudad: "Bahía Blanca",
    provincia: "Buenos Aires",
    codigoPostal: "8000",
    mapaUrl: "https://www.google.com/maps/search/?api=1&query=Calle+Ecuador+3551,+Parque+Industrial,+Bah%C3%ADa+Blanca,+Buenos+Aires",
    // el pin exacto del mapa de alfalfadelapatagonia.com ("NAFOSA - ARGENTINA, Calle Ecuador 3551").
    // q = dónde va el pin, ll = el centro del recuadro (las mismas coordenadas: el pin queda al medio), z = el zoom.
    // El idioma de las calles (hl) lo pone la página sola.
    mapaEmbed: "https://maps.google.com/maps?q=-38.7582319,-62.2857623&ll=-38.7582319,-62.2857623&z=16&t=m&output=embed",
    mail: "info@alfalfadelapatagonia.com",
    // También usan info.ar@nafosa.es (pie de alfalfadelapatagonia.com, 2026, y folleto de productores, 2021).
    mailComercial: "",      // A CONFIRMAR · si hay un mail aparte para ventas. Vacío = usa el de arriba
    // Los dos de "Contacto equipo técnico Argentina" de alfalfadelapatagonia.com (página actualizada el 21/07/2026).
    // Los dos que muestra nafosa.es (291 459-2157 y 2920 56-7720) son de una página de 2020: el 56-7720
    // era la línea de Maximiliano Marroni, el gerente anterior. No usarlos.
    telefonos: [
      { visible: "+54 9 291 403-0302", tel: "+5492914030302" },
      { visible: "+54 9 2920 56-7220", tel: "+5492920567220" }
    ]
  },

  /* ---------- NAFOSA ESPAÑA (figura en alfalfadelapatagonia.com) ---------- */
  grupoContacto: {
    telVisible: "+34 974 435 035",
    tel: "+34974435035",
    mail: "sales@nafosa.es"
  },

  /* ---------- EQUIPO ----------
     El equipo de hoy, del pie "Cont. general" de alfalfadelapatagonia.com (actualizada el 21/07/2026).
     rol = una de las claves de textos.*.contacto.roles. mail y tel son opcionales.
     Si se vacía (equipo: []), se ven las dos oficinas (planta y Nafosa España). */
  // A CONFIRMAR: que estén de acuerdo en mostrar sus celulares. Maximiliano Marroni ya no es el gerente.
  equipo: [
    { nombre: "Guillermo Borrajo", rol: "gerencia", mail: "guillermo.borrajo@nafosa.es", telVisible: "+54 9 291 414-8505", tel: "+5492914148505" },
    { nombre: "Julián Tirabasso", rol: "planta", mail: "julian.tirabasso@nafosa.es", telVisible: "+54 9 2920 56-7680", tel: "+5492920567680" },
    { nombre: "Nicolás Maico", rol: "productores", mail: "nicolas.maico@nafosa.es", telVisible: "+54 9 291 464-5793", tel: "+5492914645793" },
    { nombre: "Matías Costanzo", rol: "administracion", mail: "matiasdaniel.costanzo@nafosa.ar", telVisible: "+54 9 291 477-4778", tel: "+5492914774778" }
  ],

  /* ---------- PRODUCTORES ----------
     Adónde llega el formulario "Buscamos productores".
     whatsapp: el número sin + ni espacios (ej: "5492914030302"). Si queda vacío, llega por mail. */
  productores: {
    // A CONFIRMAR. El folleto de 2021 da el WhatsApp +54 9 2920 56-7720, pero era la línea de Marroni.
    // Hoy compra a productores Nicolás Maico (Abastecimiento, +54 9 291 464-5793): confirmar si llega a su WhatsApp.
    whatsapp: "",
    whatsappVisible: "",
    mail: "info@alfalfadelapatagonia.com"
  },

  /* ---------- REDES ---------- */
  redes: {
    // La única cuenta de Instagram de Nafosa es la del grupo, @_nafosa (abierta en nov. 2023, nafosa.es).
    // @nafosa.arg no aparece en ningún lado. LinkedIn y YouTube: los que linkea alfalfadelapatagonia.com (del grupo).
    instagram: { usuario: "@_nafosa", url: "https://www.instagram.com/_nafosa/" },
    linkedin: { url: "https://www.linkedin.com/company/37402785" },
    youtube: { url: "https://www.youtube.com/channel/UCunkv82a8zrIMNSyDi0Y4GA" }
  },

  /* ---------- DOCUMENTOS (en docs/) ---------- */
  documentos: {
    // Catálogo de Nafosa Argentina (16 págs., dic. 2020, solo en castellano): el que abre "Catálogo Clientes"
    // en alfalfadelapatagonia.com (wp-content/uploads/2020/12/catalogo.pdf), que lo sigue linkeando en 2026.
    // El "Argentina Edition" de nafosa.es es el catálogo del grupo español con otra tapa: no se usa.
    catalogo: "docs/catalogo-nafosa-argentina.pdf",
    // Folleto para productores (sept. 2021): el "Catálogo Productores" de alfalfadelapatagonia.com
    folletoProductores: "docs/folleto-productores-2021.pdf"
  },

  /* ---------- NÚMEROS ----------
     El primero va grande sobre la foto. Los demás, abajo.
     antes: lo que va antes del número (ej: "+"). La unidad y el texto están en textos.*.numeros */
  numeros: [
    // La última campaña argentina (2023/24): "volúmenes que superan 30.000 toneladas" (nafosa.es, 10/05/2024).
    // Reemplaza al "+10.000 ha", que es texto de 2020 e incluía Agrónica (el campo de Río Negro, vendido en enero de 2026).
    { id: "toneladas", antes: "+", valor: 30000 },
    { id: "kilos", valor: 800 },
    { id: "dias", valor: 365 },
    { id: "anios", antes: "+", valor: 80 },
    { id: "paises", antes: "+", valor: 35 }
  ],

  /* ---------- PRODUCTOS ----------
     La gama que se vende desde la Argentina, según su catálogo (docs/catalogo-nafosa-argentina.pdf,
     págs. 5-9): alfalfa al sol en megafardos de 800 y 400 kg, festuca, ryegrass, moha, avena granada,
     rastrojo y granos. Los datos de cada tarjeta salen de las tablas de ese catálogo.
     foto: { src, w, h } en img/ · ficha: el PDF en docs/ ("catalogo" = abre el catálogo; null = sin botón).
     Nombre, datos y descripción de la foto están en textos.*.productos.items */
  // Las fichas técnicas de nafosa.es (TDS y CAL-APPCC) son todas de la planta de Esplús (Huesca, España)
  // y traen otros formatos (pacas de 420-450 kg, alfalfa al sol de 400-700 kg): no sirven para estas tarjetas.
  // Por eso "Ficha técnica" abre el catálogo argentino, que tiene la tabla de cada producto.
  // A CONFIRMAR: el catálogo es de 2020 (su web lo sigue linkeando). En su tabla de formatos festuca, ryegrass
  // y avena figuran en megafardos de 400 kg, y en la ficha de cada uno, de 350 kg: se usó 350.
  // Moha y granos no tienen foto propia: quedan nombrados en la bajada. La del rastrojo es un megafardo de paja
  // de nafosa.es (2017). Ojo: las fotos grandes de paja y cebada de nafosa.es (2024) son de iStock: no se usan.
  productos: [
    { id: "alfalfaSol", foto: { src: "img/prod-alfalfa-800.webp", w: 900, h: 720 }, ficha: "catalogo" },
    { id: "alfalfaSol400", foto: { src: "img/prod-alfalfa-400.webp", w: 750, h: 600 }, ficha: "catalogo" },
    { id: "festuca", foto: { src: "img/prod-festuca.webp", w: 750, h: 600 }, ficha: "catalogo" },
    { id: "ryegrass", foto: { src: "img/prod-ryegrass.webp", w: 750, h: 600 }, ficha: "catalogo" },
    { id: "avena", foto: { src: "img/prod-avena.webp", w: 885, h: 708, pos: "65% 50%" }, ficha: "catalogo" },
    { id: "rastrojo", foto: { src: "img/prod-rastrojo.webp", w: 750, h: 600 }, ficha: "catalogo" }
  ],

  /* ---------- PROCESO (en orden) ---------- */
  proceso: [
    // De dónde sale cada foto: notas/nafosa/DATOS-INVESTIGADOS.md (sección Fotos)
    { id: "corte", foto: { src: "img/paso-corte-patagonia.webp", w: 1280, h: 720, pos: "50% 45%" } },
    { id: "secado", foto: { src: "img/paso-secado-hileras.webp", w: 1279, h: 600 } },
    { id: "prensado", foto: { src: "img/paso-prensado-planta-bahia-blanca.webp", w: 1282, h: 728, pos: "60% 60%" } },
    { id: "laboratorio", foto: { src: "img/paso-laboratorio-muestras.webp", w: 1600, h: 900 } },   // Nafosa Labs, España (no hay fotos del laboratorio argentino)
    { id: "contenedor", foto: { src: "img/paso-contenedor-planta-bahia-blanca.webp", w: 1600, h: 900 } }
  ],

  /* ---------- CERTIFICADOS Y CONTROLES ----------
     archivo: el PDF en docs/ (null = sin link). */
  // Son los más nuevos que hay en sus webs: todos de Nafosa España (Peralta y Monzón) y TODOS VENCIDOS.
  // Ninguno cubre la planta de Bahía Blanca. Pedir los vigentes y los argentinos. El registro de la planta
  // de Bahía Blanca ante China (CIQ) es 9874/A/E (catálogo en chino de nafosa.es, 2021, pág. 10): no hay PDF.
  // HACCP es un sistema interno, no un certificado.
  // (También hay uno ecológico de Corea, WECERT, vencido el 10/07/2025: notas/nafosa/material.)
  // El nombre de cada uno, en cada idioma, está en textos.*.calidad.certificados
  certificados: [
    { id: "gmp", archivo: "docs/certificado-gmp-b1-2023-2026.pdf" },              // VENCIDO (08/03/2026) · reemplazar
    { id: "haccp", archivo: null },
    { id: "cpaen", archivo: "docs/certificado-ecologico-cpaen-2022-2024.pdf" },    // VENCIDO (29/06/2024) · reemplazar
    { id: "ofdc", archivo: "docs/certificado-ofdc-china-2024-2025.pdf" },          // VENCIDO (14/06/2025) · reemplazar
    { id: "usda", archivo: null },
    { id: "senasa", archivo: null },
    { id: "nogm", archivo: null }
  ],

  /* ---------- VIDEO DE LA PORTADA ----------
     El de fondo de alfalfadelapatagonia.com: "Web de Alfalfa y Forraje de la Patagonia"
     (https://www.youtube.com/watch?v=QwfuEAWVLDY), como archivo propio, sin sonido y en loop.
     Sin el logo del principio ni el cierre gris: arranca en la toma del pivote (la misma de la foto
     de portada, del segundo 32,6 al 59,6) y sigue con el río, el campo y el corte (6,3 a 32,0).
     ancho: compu y celu acostado (1280×720, 6,4 MB) · alto: celu parado, el centro del video
     recortado en vertical (406×720, 2,9 MB) · null = solo la foto.
     Se ve la foto hasta que el video arranca; si no carga, si el navegador no lo deja arrancar solo
     (iPhone en modo de bajo consumo), si se pidió menos movimiento o si el celu ahorra datos, queda la foto. */
  videoPortada: { ancho: "video/portada-ancho.mp4", alto: "video/portada-alto.mp4" },

  /* ---------- FOTOS SUELTAS ----------
     src: la foto en img/ (webp) · w y h: su tamaño en píxeles.
     Si src queda null se ve un bloque gris con lo que falta. */
  fotos: {
    // pos / posMovil: el encuadre en compu y en celular ("50% 50%" = el centro). De dónde sale cada una:
    // notas/nafosa/DATOS-INVESTIGADOS.md (sección Fotos). Ninguna se agrandó: la portada queda en su tamaño original.
    portada: { src: "img/portada-pivote-hileras-patagonia.webp", w: 1280, h: 720, alt: { clave: "fotos.portada" }, falta: "fotos.portada" },
    numeros: { src: "img/numeros-enfardado-patagonia.webp", w: 1366, h: 700, posMovil: "42% 50%", alt: { clave: "fotos.numeros" }, falta: "fotos.numeros" },
    // del folleto para productores 2021 (pág. 2), recortada a 4:3 sin agrandar; no dice el país
    agricultura: { src: "img/agricultura-pivote-riego.webp", w: 633, h: 475, alt: { clave: "fotos.agricultura" }, falta: "fotos.agricultura" },
    labs: { src: "img/labs-nir.webp", w: 1312, h: 984, alt: { clave: "fotos.labs" }, falta: "fotos.labs" },   // Nafosa Labs, España
    tracking: { src: "img/tracking-camion-bahia-blanca.webp", w: 873, h: 655, alt: { clave: "fotos.tracking" }, falta: "fotos.tracking" },
    productores: { src: "img/productores-mano-alfalfa.webp", w: 1136, h: 1420, pos: "50% 70%", alt: { clave: "fotos.productores" }, falta: "fotos.productores" }
  },

  /* ============================================================
     TEXTOS
     ============================================================ */
  textos: {

    /* ------------------------------ ESPAÑOL ------------------------------ */
    es: {
      _lang: "es-AR",
      _locale: "es-AR",
      meta: {
        titulo: "Nafosa Argentina · Alfalfa curada al sol de la Patagonia",
        // A CONFIRMAR: "la única planta habilitada para China" lo dice su web, pero notas de 2021–2023 nombran otras plantas
        descripcion: "Alfalfa y Forraje de la Patagonia: megafardos de alfalfa secada al sol de 400 y 800 kg, doble prensado, desde Bahía Blanca. La única planta del país habilitada para exportar alfalfa a China."
      },
      aConfirmar: "A confirmar",
      faltaFoto: "Foto a sumar",
      nav: {
        saltar: "Saltar al contenido",
        inicio: "Nafosa Argentina, inicio",
        secciones: "Secciones",
        productos: "Productos",
        proceso: "Proceso",
        calidad: "Calidad",
        productores: "Productores",
        contacto: "Contacto",
        cta: "Contacto comercial",
        menu: "Menú",
        cerrar: "Cerrar"
      },
      portada: {
        titulo: ["Alfalfa curada", "al sol."],
        bajada: "De la Patagonia al mundo. Megafardos de 400 y 800 kg, secados al sol en el campo y doble prensados en Bahía Blanca.",
        comercial: "Contacto comercial",
        productor: "Soy productor",
        videoPausar: "Pausar el video",
        videoSeguir: "Seguir el video"
      },
      china: {
        // A CONFIRMAR: lo dice su web (y prensa de 2018–2020); un informe de 2021 y notas de 2023 nombran otras plantas registradas
        frase: "La única planta del país habilitada para exportar alfalfa a China",
        // "En 2015 es autorizada para comenzar a exportar a China" (catálogo de Nafosa Argentina, pág. 3).
        // Registro de la planta ante China: catálogo en chino de nafosa.es (Catalogo_CN.pdf, pág. 10).
        nota: "Autorizada desde 2015 · Registro CIQ 9874/A/E"
      },
      quienes: {
        titulo: "Quiénes somos",
        // Su texto, de la página de Nafosa sobre la planta (nafosa.es/es/alfalfa-y-forraje-de-la-patagonia/)
        // y de alfalfadelapatagonia.com. A CONFIRMAR lo de "la única autorizada" (ver china).
        frase: "Alfalfa y Forraje de la Patagonia es una empresa especializada en la producción y comercialización de forrajes de alta calidad nutricional.",
        texto: "En Argentina, la planta está ubicada dentro del Parque Industrial de Bahía Blanca, y es pionera en el país en la exportación de megafardos de alfalfa henificados al sol. Además, es la única autorizada en el país para exportar a China."
      },
      numeros: {
        titulo: "Escala de exportador",
        bajada: "Alfalfa de la Patagonia y una planta que abastece a sus clientes los 365 días del año.",
        unidades: { toneladas: "t", kilos: "kg", dias: "días", anios: "años", paises: "países" },
        textos: {
          toneladas: "de alfalfa en la última campaña argentina (2023/24), de la Patagonia y Calchín.",
          kilos: "por megafardo, doble prensado en Bahía Blanca. También en 400 kg.",
          dias: "de producción, con plantas en los dos hemisferios.",
          anios: "de Nafosa · Grupo Osés, desde 1940 en Peralta, Navarra.",
          paises: "reciben forraje de Nafosa, en los cinco continentes."
        }
      },
      productos: {
        titulo: "Productos",
        bajada: "Alfalfa secada al sol y forrajes en megafardos, listos para contenedor. Moha y granos, en el catálogo.",
        anterior: "Producto anterior",
        siguiente: "Producto siguiente",
        ficha: "Ficha técnica",
        catalogo: "Descargar catálogo",
        catalogoTexto: "Todos los productos de Nafosa Argentina, con su tabla técnica, en un solo PDF.",
        items: {
          // Todo del catálogo de Nafosa Argentina (págs. 5-7). Valores sobre materia seca.
          alfalfaSol: { nombre: "Alfalfa al sol · 800 kg", alt: "Enfardadora soltando un megafardo de alfalfa en un campo de la Patagonia", datos: [["Formato", "Megafardo de 800 kg, doble prensado"], ["Proteína", "18–22 % (Supreme, Premium y Good)"], ["Humedad", "Máx. 15 %"], ["Uso", "Vacas lecheras, ovejas, caballos y feedlots"]] },
          alfalfaSol400: { nombre: "Alfalfa al sol · 400 kg", alt: "Megafardo de alfalfa henificada", datos: [["Formato", "Megafardo de 400 kg"], ["Proteína", "16–20 % (Good, Fair y Utility)"], ["Humedad", "Máx. 15 %"], ["Uso", "Vacas lecheras, ovejas, caballos y feedlots"]] },
          festuca: { nombre: "Festuca", alt: "Festuca henificada, de cerca", datos: [["Formato", "Megafardo de 350 kg"], ["Proteína", "10–14 %"], ["Humedad", "Máx. 12 %"], ["Uso", "Vacas lecheras, feedlots, recría de terneros y ovejas"]] },
          ryegrass: { nombre: "Ryegrass", alt: "Megafardo de ryegrass", datos: [["Formato", "Megafardo de 350 kg"], ["Proteína", "8–14 %"], ["Humedad", "Máx. 12 %"], ["Uso", "Vacas lecheras, feedlots, recría de terneros y ovejas"]] },
          avena: { nombre: "Avena granada", alt: "Megafardos de heno de avena en el campo", datos: [["Formato", "Megafardo de 350 kg"], ["Proteína", "8–14 %"], ["Humedad", "Máx. 12 %"], ["Uso", "Feedlots, vacas, ovejas y recría"]] },
          rastrojo: { nombre: "Rastrojo", alt: "Megafardo de rastrojo de cereal", datos: [["Formato", "Megafardo de 250 kg: maíz, cebada o trigo, picado"], ["Proteína", "Mín. 3 %"], ["Humedad", "Máx. 12 %"], ["Uso", "Vacas y ovejas"]] }
        }
      },
      proceso: {
        titulo: "Del campo al contenedor",
        bajada: "Así se hace un megafardo de alfalfa curada al sol.",
        cuenta: "{n} de {total}",
        etapas: {
          corte: { palabra: "Corte", texto: "En campaña, la alfalfa se corta en el campo, en la Patagonia.", alt: "Hileradora cortando alfalfa en un campo de la Patagonia" },
          secado: { palabra: "Secado al sol", texto: "Un rastrillo la ordena en hileras y se da vuelta todos los días, al sol, hasta llegar a 12–14 % de humedad.", alt: "Hileras de alfalfa secándose al sol en la Patagonia" },
          prensado: { palabra: "Prensado", texto: "En la planta de Bahía Blanca se recompacta a doble presión: megafardos de 800 kg que duran más almacenados.", alt: "Galpones de la planta de Bahía Blanca con megafardos de alfalfa" },
          // Calidades: Supreme, Premium y Good en el megafardo de 800 kg; Good, Fair y Utility en el de 400 kg (catálogo, pág. 5)
          laboratorio: { palabra: "Laboratorio", texto: "Muestreo, humedad, proteína, micotoxinas y residuos. Cada lote sale clasificado por calidad, de Supreme a Utility.", alt: "Muestras de forraje embolsadas y etiquetadas en el laboratorio" },
          // Destinos: "Europa, Oriente Medio, Asia y el Mercosur" (folleto de productores, 2021)
          contenedor: { palabra: "Contenedor", texto: "Sale en contenedor hacia Asia, Medio Oriente, Europa y el Mercosur.", alt: "Vista aérea de la planta de Bahía Blanca con megafardos listos para cargar" }
        }
      },
      calidad: {
        titulo: "Calidad comprobada",
        bajada: "Trazabilidad desde que llega la materia prima hasta el producto final.",
        agricultura: {
          titulo: "Agricultura",
          // Folleto para productores 2021, pág. 2: "Nuestro Departamento Técnico acompaña de forma permanente los diferentes
          // procesos, asesorando en la correcta selección de suelos, implantación y recolección" y "las buenas prácticas
          // agronómicas de cultivo y henificación". Manual de Buenas Prácticas Agrícolas: nafosa.es/en/agriculture-and-production/agriculture/
          texto: "Nuestro Departamento Técnico acompaña a cada productor en el campo: elección de suelos, implantación y recolección. Técnicos de campo verifican que se cumpla el manual de Buenas Prácticas Agrícolas del grupo y siguen cada cultivo.",
          puntos: ["Asesoramiento en suelos, implantación y recolección", "Buenas prácticas agronómicas de cultivo y henificación", "Seguimiento en el campo y en el laboratorio"]
        },
        labs: {
          titulo: "Nafosa Labs",
          // A CONFIRMAR: Nafosa Labs está en España; confirmar si las muestras de Bahía Blanca se analizan ahí
          texto: "Nafosa Labs, el laboratorio del grupo en España, analiza forrajes con tecnología NIR y está afiliado a Dairy One: cada resultado se compara con su base de datos. Además, cada planta controla la materia prima y el producto terminado.",
          puntos: ["Análisis por vía húmeda y NIR", "Penn State: control de largo de fibra", "OGM, micotoxinas y análisis microbiológico"]
        },
        tracking: {
          titulo: "Tracking System",
          // A CONFIRMAR: es el servicio de nafosa.es; confirmar que cubre los embarques desde la Argentina
          texto: "Un informe personalizado del estado de tu pedido: desde la compra hasta que llega a tus instalaciones.",
          puntos: ["Seguimiento con tu número de booking, según la naviera", "Calendario de embarque de cada pedido", "Envío de la documentación por DHL, seguido paso a paso"]
        },
        certificadosTitulo: "Certificados y controles",
        certificados: { gmp: "GMP+ B1", haccp: "HACCP", cpaen: "CPAEN · ecológico UE", ofdc: "OFDC · ecológico China", usda: "Estándares USDA", senasa: "Protocolo SENASA China", nogm: "No OGM" },
        certificadosTexto: "Sistemas de calidad y certificaciones del grupo Nafosa: sistema HACCP en todos sus centros, GMP+ B1 para alimentación animal, producción ecológica en España auditada por CPAEN y OFDC, y calidades según estándares USDA.",
        verCertificado: "Ver {nombre} (PDF)",
        pausar: "Pausar",
        seguir: "Seguir"
      },
      mundo: {
        titulo: "Producción 365 días",
        bajada: "Cuando en España es invierno, en la Patagonia es verano. Con plantas en los dos hemisferios, la alfalfa llega todo el año.",
        mapaAlt: "Mapa del mundo con España y la Argentina marcadas en verde, unidas por una ruta",
        hoyTitulo: "Hoy",
        hoy: "{fecha}",
        estacionEn: "Es {estacion}.",
        estaciones: { primavera: "primavera", verano: "verano", otono: "otoño", invierno: "invierno" },
        espana: "España",
        espanaNota: "Cuatro plantas de Nafosa en Navarra, Huesca y Zaragoza. Grupo Osés, desde 1940.",
        argentina: "Argentina",
        argentinaNota: "Planta en el Parque Industrial de Bahía Blanca, en el hemisferio sur."
      },
      productores: {
        titulo: "Buscamos productores",
        // "BUSCAMOS PRODUCTORES EN ARGENTINA" (alfalfadelapatagonia.com, 2026) · "Convocamos a productores,
        // contratistas y proveedores de alfalfa en fardos" (folleto de productores, 2021)
        bajada: "Si producís alfalfa en fardos, o sos contratista o proveedor en la Argentina, dejanos tus datos y te contactamos.",
        folleto: "Folleto para productores (PDF)",
        campos: {
          nombre: "Nombre y apellido",
          zona: "Zona",
          zonaAyuda: "Localidad y provincia",
          zonaEj: "Ej: Villarino, Buenos Aires",
          hectareas: "Hectáreas de alfalfa",
          toneladas: "Toneladas",
          toneladasAyuda: "Aproximadas, por campaña",
          telefono: "Teléfono",
          telefonoAyuda: "Con código de área",
          telefonoEj: "Ej: 291 403 0302"
        },
        errores: {
          nombre: "Poné tu nombre y apellido.",
          zona: "Contanos dónde está el campo.",
          hectareas: "Poné las hectáreas en números enteros (ej: 350).",
          toneladas: "Poné las toneladas en números enteros (ej: 2.500).",
          telefono: "Poné un teléfono con código de área."
        },
        previa: "Así nos llega tu mensaje",
        enviar: "Enviar mis datos",
        aviso: "Usamos estos datos solo para contactarte por tu alfalfa.",
        asunto: "Productor de alfalfa",
        // El mensaje que llega a la planta (siempre en español)
        mensaje: "Hola, soy {nombre}. Produzco alfalfa en {zona}.\nTengo {hectareas} ha y unas {toneladas} toneladas por campaña.\nMi teléfono: {telefono}.",
        listoTitulo: "Listo, te contactamos",
        listoTexto: "Gracias, {nombre}. Te contactamos al número que dejaste.",
        // En la web real (modo muestra apagado): el mensaje se abre en tu mail o WhatsApp y hay que tocar Enviar
        listoTextoReal: "Gracias, {nombre}. Te abrimos el mensaje listo en tu mail o WhatsApp: tocá Enviar y te contactamos.",
        otra: "Cargar otro campo"
      },
      contacto: {
        titulo: "Contacto",
        bajada: "Planta y oficinas en el Parque Industrial de Bahía Blanca.",
        etiquetaDireccion: "Dirección",
        etiquetaTelefonos: "Teléfonos",
        etiquetaMail: "Mail",
        verMapa: "Abrir en Google Maps",
        consulta: "Hacer una consulta comercial",
        zona: "Parque Industrial",
        pais: "Argentina",
        mapaTitulo: "Mapa: planta de Nafosa Argentina en el Parque Industrial de Bahía Blanca",
        equipoTitulo: "Equipo",
        oficinasTitulo: "Oficinas",
        oficinaPlanta: "Planta Bahía Blanca",
        oficinaEspana: "Nafosa España · ventas",
        roles: { gerencia: "Gerente general", planta: "Responsable de operaciones", productores: "Abastecimiento · compra a productores", administracion: "Administración y finanzas", comercial: "Área comercial y exportación" },
        asunto: "Consulta comercial · Nafosa Argentina",
        cuerpo: "Hola, quería consultar por:\n\nProducto:\nCantidad (toneladas o contenedores):\nPuerto de destino:\n\nEmpresa y país:\n"
      },
      pie: {
        planta: "Planta",
        contacto: "Contacto",
        grupo: "Grupo Osés",
        nafosa: "Nafosa · nafosa.es",
        espana: "Nafosa España",
        secciones: "Secciones",
        logoAlt: "Nafosa Argentina · Alfalfa y Forraje de la Patagonia",
        cono: "Web hecha por Cono"
      },
      fotos: {
        portada: "vista aérea de un pivote de alfalfa cortada en hileras, secándose al sol en la Patagonia",
        numeros: "enfardadora armando megafardos de alfalfa en un campo de la Patagonia",
        labs: "analizador NIR de Nafosa Labs con muestras de forraje",
        tracking: "camión cargado de megafardos en la planta de Bahía Blanca",
        productores: "mano de un productor en un campo de alfalfa",
        agricultura: "pivote de riego regando un campo de alfalfa"
      },
      muestra: {
        aviso: "Modo muestra: el formulario y los botones de contacto no mandan nada, solo muestran cómo llegaría el mensaje.",
        titulo: "Así llegaría el mensaje",
        tituloMail: "Así llegaría el mail",
        tituloProductor: "Así nos llega tu mensaje",
        tituloLlamada: "Este botón llama por teléfono",
        para: "Para",
        asunto: "Asunto",
        nota: "Es una muestra: no se envía nada. En la web real, este botón abre el mail o WhatsApp con el mensaje listo.",
        notaLlamada: "Es una muestra: no se llama a nadie. En la web real, este botón llama desde el celular.",
        cerrar: "Cerrar",
        entendido: "Entendido"
      }
    },

    /* ------------------------------ ENGLISH ------------------------------ */
    en: {
      _lang: "en",
      _locale: "en-US",
      meta: {
        titulo: "Nafosa Argentina · Sun-cured alfalfa from Patagonia",
        descripcion: "Alfalfa y Forraje de la Patagonia: double-pressed 400 and 800 kg mega-bales of sun-dried alfalfa from Bahía Blanca, Argentina. The only plant in the country authorised to export alfalfa to China."
      },
      aConfirmar: "To be confirmed",
      faltaFoto: "Photo to add",
      nav: {
        saltar: "Skip to content",
        inicio: "Nafosa Argentina, home",
        secciones: "Sections",
        productos: "Products",
        proceso: "Process",
        calidad: "Quality",
        productores: "Growers",
        contacto: "Contact",
        cta: "Sales enquiries",
        menu: "Menu",
        cerrar: "Close"
      },
      portada: {
        titulo: ["Sun-cured", "alfalfa."],
        bajada: "From Patagonia to the world. 400 and 800 kg mega-bales, sun-dried in the field and double-pressed in Bahía Blanca, Argentina.",
        comercial: "Sales enquiries",
        productor: "I’m a grower",
        videoPausar: "Pause the video",
        videoSeguir: "Play the video"
      },
      china: {
        frase: "The only plant in Argentina authorised to export alfalfa to China",
        nota: "Authorised since 2015 · CIQ registration 9874/A/E"
      },
      quienes: {
        titulo: "About us",
        frase: "Alfalfa y Forraje de la Patagonia is a company specialised in producing and selling high-quality nutritional forage.",
        texto: "In Argentina, the plant is located inside the Bahía Blanca Industrial Park and is a pioneer in the country in exporting mega-bales of sun-dried alfalfa hay. It is also the only company in the country authorised to export to China."
      },
      numeros: {
        titulo: "Export scale",
        bajada: "Patagonian alfalfa and a plant that supplies its customers 365 days a year.",
        unidades: { toneladas: "t", kilos: "kg", dias: "days", anios: "years", paises: "countries" },
        textos: {
          toneladas: "of alfalfa in the latest Argentine season (2023/24), from Patagonia and Calchín.",
          kilos: "per mega-bale, double-pressed in Bahía Blanca. Also 400 kg.",
          dias: "a year of production, with plants in both hemispheres.",
          anios: "of Nafosa · Grupo Osés, since 1940 in Peralta, Navarre.",
          paises: "receive Nafosa forage, on all five continents."
        }
      },
      productos: {
        titulo: "Products",
        bajada: "Sun-cured alfalfa and forage in mega-bales, ready for the container. Moha hay and grains: see the catalogue.",
        anterior: "Previous product",
        siguiente: "Next product",
        ficha: "Data sheet",
        catalogo: "Download catalogue",
        catalogoTexto: "Every Nafosa Argentina product with its technical table, in one PDF (in Spanish).",
        items: {
          alfalfaSol: { nombre: "Sun-cured alfalfa · 800 kg", alt: "Baler dropping an alfalfa mega-bale in a field in Patagonia", datos: [["Format", "800 kg mega-bale, double-pressed"], ["Protein", "18–22% (Supreme, Premium and Good)"], ["Moisture", "Max. 15%"], ["Use", "Dairy cows, sheep, horses and feedlots"]] },
          alfalfaSol400: { nombre: "Sun-cured alfalfa · 400 kg", alt: "Mega-bale of sun-cured alfalfa hay", datos: [["Format", "400 kg mega-bale"], ["Protein", "16–20% (Good, Fair and Utility)"], ["Moisture", "Max. 15%"], ["Use", "Dairy cows, sheep, horses and feedlots"]] },
          festuca: { nombre: "Fescue", alt: "Close-up of fescue hay", datos: [["Format", "350 kg mega-bale"], ["Protein", "10–14%"], ["Moisture", "Max. 12%"], ["Use", "Dairy cows, feedlots, calf rearing and sheep"]] },
          ryegrass: { nombre: "Ryegrass", alt: "Ryegrass mega-bale", datos: [["Format", "350 kg mega-bale"], ["Protein", "8–14%"], ["Moisture", "Max. 12%"], ["Use", "Dairy cows, feedlots, calf rearing and sheep"]] },
          avena: { nombre: "Oat hay, grain stage", alt: "Oat hay mega-bales in the field", datos: [["Format", "350 kg mega-bale"], ["Protein", "8–14%"], ["Moisture", "Max. 12%"], ["Use", "Feedlots, cattle, sheep and rearing"]] },
          rastrojo: { nombre: "Crop residue", alt: "Mega-bale of cereal crop residue", datos: [["Format", "250 kg mega-bale: corn, barley or wheat, chopped"], ["Protein", "Min. 3%"], ["Moisture", "Max. 12%"], ["Use", "Cattle and sheep"]] }
        }
      },
      proceso: {
        titulo: "From field to container",
        bajada: "How a mega-bale of sun-cured alfalfa is made.",
        cuenta: "{n} of {total}",
        etapas: {
          corte: { palabra: "Cut", texto: "During the season, the alfalfa is cut in the field, in Patagonia.", alt: "Windrower cutting alfalfa in a field in Patagonia" },
          secado: { palabra: "Sun-dry", texto: "A rake lays it in windrows and it is turned every day in the sun until it reaches 12–14% moisture.", alt: "Windrows of alfalfa drying in the sun in Patagonia" },
          prensado: { palabra: "Press", texto: "At the Bahía Blanca plant it is recompacted under double pressure: 800 kg mega-bales that keep longer in storage.", alt: "Sheds of the Bahía Blanca plant with alfalfa mega-bales" },
          laboratorio: { palabra: "Lab", texto: "Sampling, moisture, protein, mycotoxins and residues. Every lot is graded by quality, from Supreme to Utility.", alt: "Bagged and labelled forage samples in the laboratory" },
          contenedor: { palabra: "Container", texto: "Shipped by container to Asia, the Middle East, Europe and Mercosur.", alt: "Aerial view of the Bahía Blanca plant with mega-bales ready to load" }
        }
      },
      calidad: {
        titulo: "Proven quality",
        bajada: "Traceability from the arrival of the raw material to the final product.",
        agricultura: {
          titulo: "Agriculture",
          texto: "Our Technical Department works alongside each grower in the field: soil selection, planting and harvest. Field technicians check compliance with the group’s Good Agricultural Practices manual and monitor every crop.",
          puntos: ["Advice on soils, planting and harvest", "Good agronomic practices in growing and haymaking", "Monitoring in the field and in the laboratory"]
        },
        labs: {
          titulo: "Nafosa Labs",
          texto: "Nafosa Labs, the group’s laboratory in Spain, analyses forage with NIR technology and is affiliated with Dairy One: every result is compared with its database. On top of that, each plant checks the raw material and the finished product.",
          puntos: ["Wet chemistry and NIR analysis", "Penn State fibre length control", "GMO, mycotoxin and microbiological analysis"]
        },
        tracking: {
          titulo: "Tracking System",
          texto: "A personalised report on the status of your order: from purchase until it reaches your facilities.",
          puntos: ["Tracking with your booking number, depending on the shipping line", "Shipping schedule for each order", "Documents sent by DHL, tracked step by step"]
        },
        certificadosTitulo: "Certificates and controls",
        certificados: { gmp: "GMP+ B1", haccp: "HACCP", cpaen: "CPAEN · EU organic", ofdc: "OFDC · China organic", usda: "USDA standards", senasa: "SENASA China protocol", nogm: "Non-GMO" },
        certificadosTexto: "Quality systems and certifications of the Nafosa group: an HACCP system at every production centre, GMP+ B1 for animal feed, organic production in Spain audited by CPAEN and OFDC, and grades to USDA standards.",
        verCertificado: "View {nombre} (PDF)",
        pausar: "Pause",
        seguir: "Play"
      },
      mundo: {
        titulo: "365-day production",
        bajada: "When it is winter in Spain, it is summer in Patagonia. With plants in both hemispheres, alfalfa ships all year round.",
        mapaAlt: "World map with Spain and Argentina highlighted in green, joined by a route",
        hoyTitulo: "Today",
        hoy: "{fecha}",
        estacionEn: "It is {estacion}.",
        estaciones: { primavera: "spring", verano: "summer", otono: "autumn", invierno: "winter" },
        espana: "Spain",
        espanaNota: "Four Nafosa plants in Navarre, Huesca and Zaragoza. Grupo Osés, since 1940.",
        argentina: "Argentina",
        argentinaNota: "Plant in the Bahía Blanca Industrial Park, in the southern hemisphere."
      },
      productores: {
        titulo: "Growers wanted",
        bajada: "If you grow or bale alfalfa in Argentina, or you are a contractor or supplier, leave your details and we will contact you.",
        folleto: "Growers’ brochure (PDF, in Spanish)",
        campos: {
          nombre: "Full name",
          zona: "Area",
          zonaAyuda: "Town and province",
          zonaEj: "E.g. Villarino, Buenos Aires",
          hectareas: "Hectares of alfalfa",
          toneladas: "Tonnes",
          toneladasAyuda: "Approximate, per season",
          telefono: "Phone",
          telefonoAyuda: "With area code",
          telefonoEj: "E.g. 291 403 0302"
        },
        errores: {
          nombre: "Please enter your full name.",
          zona: "Tell us where your farm is.",
          hectareas: "Enter the hectares as a whole number (e.g. 350).",
          toneladas: "Enter the tonnes as a whole number (e.g. 2,500).",
          telefono: "Enter a phone number with area code."
        },
        previa: "This is the message we receive (in Spanish)",
        enviar: "Send my details",
        aviso: "We only use these details to contact you about your alfalfa.",
        asunto: "Alfalfa grower",
        listoTitulo: "Done, we’ll be in touch",
        listoTexto: "Thank you, {nombre}. We will contact you on the number you left.",
        listoTextoReal: "Thank you, {nombre}. Your message is ready in your email or WhatsApp: press Send and we will contact you.",
        otra: "Add another farm"
      },
      contacto: {
        titulo: "Contact",
        bajada: "Plant and offices at the Bahía Blanca Industrial Park, Argentina.",
        etiquetaDireccion: "Address",
        etiquetaTelefonos: "Phone",
        etiquetaMail: "Email",
        verMapa: "Open in Google Maps",
        consulta: "Send a sales enquiry",
        zona: "Industrial Park",
        pais: "Argentina",
        mapaTitulo: "Map: Nafosa Argentina plant at the Bahía Blanca Industrial Park",
        equipoTitulo: "Team",
        oficinasTitulo: "Offices",
        oficinaPlanta: "Bahía Blanca plant",
        oficinaEspana: "Nafosa Spain · sales",
        roles: { gerencia: "General manager", planta: "Head of operations", productores: "Procurement · buying from growers", administracion: "Administration and finance", comercial: "Sales and export" },
        asunto: "Sales enquiry · Nafosa Argentina",
        cuerpo: "Hello, I would like to enquire about:\n\nProduct:\nQuantity (tonnes or containers):\nDestination port:\n\nCompany and country:\n"
      },
      pie: {
        planta: "Plant",
        contacto: "Contact",
        grupo: "Grupo Osés",
        nafosa: "Nafosa · nafosa.es",
        espana: "Nafosa Spain",
        secciones: "Sections",
        logoAlt: "Nafosa Argentina · Alfalfa y Forraje de la Patagonia",
        cono: "Website by Cono"
      },
      fotos: {
        portada: "aerial view of a centre pivot of alfalfa cut into windrows, drying in the sun in Patagonia",
        numeros: "baler making alfalfa mega-bales in a field in Patagonia",
        labs: "Nafosa Labs NIR analyser with forage samples",
        tracking: "truck loaded with mega-bales at the Bahía Blanca plant",
        productores: "a grower's hand in an alfalfa field",
        agricultura: "centre pivot irrigating an alfalfa field"
      },
      muestra: {
        aviso: "Demo mode: the form and contact buttons send nothing, they only show how the message would arrive.",
        titulo: "This is how the message would arrive",
        tituloMail: "This is how the email would arrive",
        tituloProductor: "This is the message we receive",
        tituloLlamada: "This button places a phone call",
        para: "To",
        asunto: "Subject",
        nota: "This is a demo: nothing is sent. On the live site this button opens email or WhatsApp with the message ready.",
        notaLlamada: "This is a demo: no call is made. On the live site this button calls from a mobile phone.",
        cerrar: "Close",
        entendido: "Got it"
      }
    }
  }
};
