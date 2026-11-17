# Nafosa Argentina · landing (DEMO)

Demo para mostrarle al dueño de Nafosa Argentina (Alfalfa y Forraje de la Patagonia S.A., Grupo Osés). Si le gusta, la usan. El código está en `sitios/nafosa`.

- **No aparece en Google**: `<meta name="robots" content="noindex,nofollow">`, `robots.txt` con `Disallow: /` y el encabezado `X-Robots-Tag` en `vercel.json` y `_headers`.
- **Modo muestra activado** (`modoMuestra: true` en `config.js`): el formulario de productores, los mails y los teléfonos muestran cómo llegaría el mensaje y no mandan nada. Para que funcione de verdad: `modoMuestra: false`.
- **Idiomas**: español e inglés, con selector ES / EN arriba que se recuerda. Si la visita no eligió, se usa el idioma de su navegador. También se puede forzar con `?lang=en`.
- Los datos de dónde salió cada texto, cada foto y cada PDF (con cita y link) están en `DATOS-INVESTIGADOS.md`. Todo el material original que se bajó de sus webs y su YouTube está en `material/` (no va al repo: pesa casi 600 MB) con su lista en `material/INVENTARIO.md`.

## Cómo se ve

Doble clic en `sitios/nafosa/index.html` alcanza para verla. El mapa de la planta (Google Maps) necesita internet.

## Qué quedó cargado (28/10/2026)

Todo sale del material real de Nafosa (sus dos webs, sus PDF y su canal de YouTube). Nada de bancos de imágenes ni IA.

- **Logo**: el original de alfalfadelapatagonia.com, sin tocar (`img/logo-nafosa-patagonia.png`). Ícono de la pestaña: el mismo de su web (símbolo del Grupo Osés).
- **Verde**: `#34D176`, sacado de los píxeles del logo. Es claro: el texto encima va en pizarra (en blanco no se lee). Para texto verde sobre blanco se usa `#1C7D45`.
- **Fotos**: las 17 de la página. 8 son de la Argentina (campo en la Patagonia y planta de Bahía Blanca: portada, números, corte, secado, prensado, contenedor, tracking y la alfalfa de 800 kg); las 2 del laboratorio son de Nafosa Labs (España), porque no hay del laboratorio argentino; la del productor, la del pivote de riego (Agricultura, del folleto para productores) y 5 de productos no dicen el país.
- **Catálogo**: el de Nafosa Argentina (`docs/catalogo-nafosa-argentina.pdf`), el mismo que ofrece su web. "Ficha técnica" de cada producto abre ese catálogo.
- **Folleto para productores** (2021), con link en la sección Productores.
- **Certificados**: GMP+ B1, CPAEN y OFDC con su PDF (los tres vencidos, ver abajo).
- **Video de portada**: el de fondo de alfalfadelapatagonia.com (YouTube QwfuEAWVLDY, el de la sede argentina), como archivo propio en `video/` (YouTube no lo dejaba arrancar solo en el celu). Sin el logo del principio ni el cierre gris, arranca en la toma del pivote, la misma de la foto de portada. Dos versiones: `portada-ancho.mp4` (1280×720, 6,4 MB) para compu y celu acostado, y `portada-alto.mp4` (el centro recortado en vertical, 406×720, 2,9 MB) para celu parado. Sin sonido, en loop y con botón de pausa; se frena solo cuando la portada no se ve. Mientras carga se ve la foto; si no carga, si se pidió menos movimiento, si el celu ahorra datos o si el iPhone está en modo de bajo consumo, queda la foto.
- **Como su página** (alfalfadelapatagonia.com/en/alfalfa-y-forraje-de-la-patagonia-en): después de la portada va "Quiénes somos" con el logo y su texto, y Calidad arranca con Agricultura (Departamento Técnico y Buenas Prácticas Agrícolas, del folleto para productores 2021). La franja verde de China dice "Autorizada desde 2015 · Registro CIQ 9874/A/E" para no repetir el párrafo.
- **Datos corregidos con fuentes propias**: productos (la gama argentina del catálogo), equipo actual con nombres, redes, el número grande (+30.000 t de la campaña 2023/24), China desde 2015, productores (ya lo dice su web) y el pin exacto del mapa.

## Vencido

Todos los certificados que hay en sus webs son de las plantas de España y **están vencidos**. Ninguno cubre la planta de Bahía Blanca. Igual están puestos, con el aviso en `config.js`:

| Certificado | Venció |
|---|---|
| GMP+ B1 (DNV, planta de Peralta) | 08/03/2026 |
| Ecológico UE (CPAEN, planta de Monzón) | 29/06/2024 |
| Orgánico China (OFDC, Peralta y Monzón) | 14/06/2025 |
| Orgánico Corea (WECERT) · no está en la web | 10/07/2025 |

Hay que pedirle a Nafosa los vigentes y, si tienen, los de Bahía Blanca. El registro de la planta ante China es **9874/A/E** (catálogo en chino de nafosa.es), pero no hay un PDF.

## Qué cambiar en `config.js`

Todo lo que se cambia sin tocar el diseño está ahí: contacto, equipo, números, productos, proceso, certificados, fotos, colores y **todos los textos en español (`textos.es`) e inglés (`textos.en`)**. Lo marcado `A CONFIRMAR` hay que preguntarlo.

- **Fotos**: van en `sitios/nafosa/img/` en .webp (2400 px de ancho la portada y 1600 px las demás, como máximo: nunca agrandarlas). En `fotos`, `productos` y `proceso`: `{ src: "img/x.webp", w, h }` con el tamaño real. Para mover el encuadre: `pos` (compu) y `posMovil` (celular), por ejemplo `pos: "50% 70%"` baja el foco. Si una queda en `null` se ve un bloque gris que dice qué foto va.
- **Video de portada**: `videoPortada` (`ancho` y `alto`, los dos archivos de `video/`; `null` = solo la foto). Para cambiarlo: mp4 H.264 sin sonido, uno de 1280×720 y otro recortado en vertical, de pocos MB.
- **Mapa de la planta**: `contacto.mapaEmbed`. `q` es dónde va el pin y `ll` el centro del recuadro: con las mismas coordenadas en los dos, el pin queda al medio. `z` es el zoom (16: se ven las calles del parque). El idioma de las calles lo pone la página sola (ES / EN).
- **Logo**: en `logo`, `oscuro` (para fondo blanco) y `claro` (para fondo oscuro). Hoy `claro` es `null` porque no existe versión blanca: arriba de la foto y en el pie se usa el de color.
- **Colores**: en `colores` (`verde`, `verdeHondo`, `verdeClaro`, `verdeTexto`, `sobreVerde`, `pizarra`).
- **Catálogo, folleto y fichas**: `documentos.catalogo` y `documentos.folletoProductores`. Cada producto puede tener su propia ficha en `ficha` (si dice `"catalogo"`, abre el catálogo; `null`, no muestra el botón).
- **Certificados**: en `certificados`, `archivo: "docs/<nombre>.pdf"` y aparece el link "Ver … (PDF)".
- **Equipo**: en `equipo`, cada persona con `nombre`, `rol` (una clave de `textos.*.contacto.roles`), `mail` y `tel`. Si se vacía, se ven las dos oficinas.
- **Chino (u otro idioma)**: está explicado al principio de `config.js` (copiar `textos.en` como `textos.zh`, sumarlo a `idiomas` y agregar el botón en `index.html`).

## Pendiente (A CONFIRMAR)

Lo más importante:

1. **Certificados vigentes** (ver "Vencido"). Mientras tanto, los links abren los vencidos.
2. **Logo blanco.** No hay versión blanca del logo argentino en sus webs (en las tapas de los catálogos aparece, pero solo escaneada). Pedírsela: hoy, arriba de la portada y en el pie oscuro, la parte gris del logo ("alfalfa y forraje de la") casi no se lee. También preguntar por la marca "nafosa | arg" que usan en posteos de 2023.
3. **Fotos en mejor calidad.** Las de la Argentina más grandes que hay son de 1280-1366 px (cuadros de su video de YouTube en 720p y fotos de su web): la portada no llega a 2400 px y en pantallas muy grandes se ve un poco blanda. Pedirles las fotos originales o el video en alta del campo y la planta (el que usa de fondo alfalfadelapatagonia.com). Faltan fotos de la moha, de los granos y del laboratorio argentino.
4. **Equipo.** Están los cuatro del pie de su web (2026): Guillermo Borrajo (gerente general), Julián Tirabasso (operaciones), Nicolás Maico (abastecimiento) y Matías Costanzo (administración y finanzas). Confirmar que se pueden mostrar sus celulares.
5. **"La única planta del país habilitada para exportar alfalfa a China".** Lo dicen su web y su catálogo (desde 2015), pero hay notas de 2021–2023 que nombran otras plantas registradas. Confirmar antes de publicarlo.
6. **Productos.** Salen del catálogo argentino, que es de 2020 (su web lo sigue ofreciendo). En la tabla de formatos festuca, ryegrass y avena figuran en megafardos de 400 kg y en la ficha de cada uno de 350 kg: se puso 350. Confirmar si siguen vendiendo todo eso y si el megafardo de 400 kg también es doble prensado.
7. **Número grande: +30.000 t** de la campaña 2023/24 (nafosa.es, mayo de 2024). Si tienen el de 2024/25, cambiarlo. Se sacó el "+10.000 ha": era de 2020 e incluía Agrónica, vendida en enero de 2026.
8. **Adónde llega el formulario de productores** (`productores.whatsapp` o `productores.mail`). Hoy, al mail general. El que compra a productores es Nicolás Maico (Abastecimiento): ver si va a su WhatsApp. El 2920 56-7720 del folleto era la línea del gerente anterior.
9. **Instagram.** Se puso @_nafosa, que es la cuenta del grupo (no hay una argentina). LinkedIn y YouTube también son del grupo.
10. **Nafosa Labs y Tracking System** son servicios del grupo en España: confirmar que cubren a la planta de Bahía Blanca y sus embarques.
11. **El lema "De la Patagonia al mundo"** es de la demo, no de su web.
12. **Mail comercial aparte** (`contacto.mailComercial`), si lo hay. En su web también figura info.ar@nafosa.es.
13. **Catálogo en inglés.** No existe uno argentino en inglés: la versión en inglés de la web ofrece el mismo, en castellano.
14. **Pin del mapa.** Las coordenadas (-38.7582319, -62.2857623) son las del mapa de su web. Desde el entorno de Claude Google Maps no abre: mirar en la demo publicada que el pin caiga en la planta de Calle Ecuador 3551.
15. **Video de portada.** Ya es archivo propio (lo pasó Valen, 28/10). Mirar en la demo publicada que arranque solo en compu y en celu. En iPhone con modo de bajo consumo no arranca solo (queda la foto): es del teléfono.

## Publicada en Cloudflare: https://nafosa.costanzovalentino09.workers.dev

Worker `nafosa` (Cloudflare Workers, como las otras webs), conectado al repo `valenncost/cono` con **Path** `sitios/nafosa` y **Build watch paths** `sitios/nafosa/*`: se publica sola con cada push a `main` que toque esa carpeta. La configuración está en `wrangler.jsonc` (el `name` tiene que ser igual al del Worker) y los encabezados (no indexar y caché) en `_headers`.

Estuvo primero en Vercel (nafosa.vercel.app), pero el plan gratis permite 100 publicaciones por día y cada push al repo publica de nuevo **todos** los proyectos de Vercel conectados a `cono`: con 38 pushes en un día se llenó. Si queda el proyecto en Vercel, desconectarlo (Settings → Git → Disconnect) para que no gaste.

Al compartir el link por WhatsApp se ve la portada (`img/compartir-portada.jpg`, 1200×630, en `og:image` con la dirección completa). Si cambia la dirección, cambiarla también en `index.html` (`og:url` y `og:image`).

## Archivos

- `index.html`: la estructura de la página (y el mapa del mundo, dibujado con datos de Natural Earth).
- `config.js`: datos y textos (lo único que hace falta tocar).
- `css/estilos.css`: colores, letra (Archivo, en `fonts/`) y diseño.
- `js/app.js`: arma la página con los datos, idioma, menú, números que cuentan, catálogo, mapa con la estación de hoy, formulario y modo muestra.
- `img/`: logo, ícono y fotos (webp). `video/`: el video de la portada (mp4). `docs/`: catálogo, folleto y certificados en PDF.
- `vercel.json`, `wrangler.jsonc`, `_headers`, `robots.txt`: publicación y noindex.
