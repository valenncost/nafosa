/* =========================================================
   Nafosa Argentina · app.js
   Llena la página con config.js (datos y textos en español e
   inglés), y maneja: idioma, barra y menú, entradas al bajar,
   números que cuentan, catálogo, mapa con la estación de hoy,
   formulario de productores y modo muestra.
   ========================================================= */
(function () {
  "use strict";

  const C = window.CONFIG;
  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
  const esc = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
  const params = new URLSearchParams(location.search);

  // Modo muestra: config.modoMuestra = true, o ?muestra en la dirección
  const muestra = C.modoMuestra === true || params.has("muestra");

  /* ---------------------------------------------- colores desde config */
  const raiz = document.documentElement;
  const col = C.colores || {};
  if (col.verde) raiz.style.setProperty("--verde", col.verde);
  if (col.verdeHondo) raiz.style.setProperty("--verde-hondo", col.verdeHondo);
  if (col.verdeClaro) raiz.style.setProperty("--verde-claro", col.verdeClaro);
  if (col.verdeTexto) raiz.style.setProperty("--verde-texto", col.verdeTexto);
  if (col.sobreVerde) raiz.style.setProperty("--sobre-verde", col.sobreVerde);
  if (col.pizarra) raiz.style.setProperty("--pizarra", col.pizarra);

  /* ---------------------------------------------- logo */
  // Solo los archivos originales. Si todavía no están, el nombre en texto común (no se dibuja ningún logo).
  (function () {
    const lg = C.logo || {};
    $$("img[data-logo]").forEach((img) => {
      const claro = img.classList.contains("logo-claro") || img.closest(".menu, .pie");
      const src = claro ? (lg.claro || lg.oscuro) : (lg.oscuro || lg.claro);
      if (src) { img.src = src; return; }
      const span = document.createElement("span");
      span.className = "logo-texto " + img.className;
      span.textContent = C.empresa.nombre;
      img.replaceWith(span);
    });
  })();

  /* ---------------------------------------------- idioma */
  const GUARDA = "nafosa-idioma";
  const idiomas = (C.idiomas || ["es"]).filter((l) => C.textos[l]);
  const leerGuardado = () => { try { return localStorage.getItem(GUARDA); } catch (e) { return null; } };
  const guardar = (l) => { try { localStorage.setItem(GUARDA, l); } catch (e) { /* sin guardar */ } };
  function idiomaInicial() {
    const pedido = (params.get("lang") || "").toLowerCase();
    if (idiomas.includes(pedido)) return pedido;
    const g = leerGuardado();
    if (g && idiomas.includes(g)) return g;
    const nav = (navigator.languages || [navigator.language || ""]).map((x) => String(x).slice(0, 2).toLowerCase());
    const hit = nav.find((x) => idiomas.includes(x));
    return hit || C.idiomaPorDefecto || idiomas[0];
  }
  let L = idiomaInicial();
  let T = C.textos[L];

  // Busca "a.b.c" en los textos del idioma; si falta, cae en español
  const buscar = (obj, clave) => clave.split(".").reduce((o, k) => (o == null ? o : o[k]), obj);
  const t = (clave) => {
    const v = buscar(T, clave);
    return v == null ? (buscar(C.textos[C.idiomaPorDefecto || "es"], clave) ?? "") : v;
  };
  // Reemplaza {mail}, {tel}, etc.
  const llenar = (s, datos) => String(s).replace(/\{(\w+)\}/g, (m, k) => (datos && datos[k] != null ? datos[k] : m));

  const numero = (n, dec) => Number(n).toLocaleString(T._locale || L, { maximumFractionDigits: dec || 0 });

  /* ---------------------------------------------- fotos */
  // Si la foto está en config, va la foto. Si no, un bloque de tono con lo que falta (nunca una inventada).
  function fotoHTML(f, clases, opciones) {
    const o = opciones || {};
    const alt = f && f.alt ? (typeof f.alt === "string" ? f.alt : t(f.alt.clave)) : "";
    if (!f || !f.src) {
      return `<figure class="foto foto--falta ${clases || ""}" ${o.atributos || ""}><figcaption class="foto__falta">${esc(t("faltaFoto"))}: ${esc(f && f.falta ? t(f.falta) : alt)}</figcaption></figure>`;
    }
    const carga = o.prioridad ? 'fetchpriority="high"' : 'loading="lazy" decoding="async"';
    const srcset = f.srcset ? ` srcset="${esc(f.srcset)}" sizes="${esc(o.sizes || "100vw")}"` : "";
    // pos / posMovil: el encuadre (object-position) en compu y en celular, ej. "50% 70%"
    const pos = [f.pos ? "--pos:" + f.pos : "", f.posMovil ? "--pos-movil:" + f.posMovil : ""].filter(Boolean).join(";");
    return `<figure class="foto ${clases || ""}" ${o.atributos || ""}><img src="${esc(f.src)}"${srcset} alt="${esc(alt)}" width="${f.w || 1600}" height="${f.h || 1000}"${pos ? ` style="${esc(pos)}"` : ""} ${carga}></figure>`;
  }
  const foto = (clave) => (C.fotos || {})[clave];

  /* ---------------------------------------------- contacto: links */
  const ct = C.contacto;
  const telLink = (x) => "tel:" + String(x.tel).replace(/[^\d+]/g, "");
  const mailLink = (mail, asunto, cuerpo) => "mailto:" + mail + "?subject=" + encodeURIComponent(asunto || "") + (cuerpo ? "&body=" + encodeURIComponent(cuerpo) : "");
  const waLink = (num, texto) => "https://wa.me/" + String(num).replace(/\D/g, "") + (texto ? "?text=" + encodeURIComponent(texto) : "");
  const mailComercial = () => mailLink(ct.mailComercial || ct.mail, t("contacto.asunto"), t("contacto.cuerpo"));

  /* ---------------------------------------------- pintar todo en el idioma elegido */
  function pintar() {
    T = C.textos[L];
    raiz.lang = T._lang || L;
    document.title = t("meta.titulo");
    const d = $('meta[name="description"]'); if (d) d.content = t("meta.descripcion");

    // textos sueltos
    $$("[data-t]").forEach((el) => { el.textContent = t(el.dataset.t); });
    $$("[data-t-attr]").forEach((el) => {
      el.dataset.tAttr.split(";").forEach((par) => {
        const [attr, clave] = par.split(":");
        if (attr && clave) el.setAttribute(attr.trim(), t(clave.trim()));
      });
    });
    // títulos partidos en líneas (cada línea entra sola)
    $$("[data-t-lineas]").forEach((el) => {
      const lineas = t(el.dataset.tLineas);
      el.innerHTML = (Array.isArray(lineas) ? lineas : [lineas])
        .map((l, i) => `<span class="linea"><span style="--i:${i}">${esc(l)}</span></span>`).join(" ");
    });

    // selector de idioma
    $$("[data-idioma]").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.idioma === L)));

    // links de contacto
    $$("[data-mail-comercial]").forEach((a) => { a.href = mailComercial(); });
    $$("[data-mail]").forEach((el) => { el.textContent = ct.mail; if (el.tagName === "A") el.href = mailLink(ct.mail, t("contacto.asunto"), t("contacto.cuerpo")); });

    pintarFotosFijas();
    pintarNumeros();
    pintarProductos();
    pintarProceso();
    pintarCalidad();
    pintarMundo();
    pintarContacto();
    pintarPie();
    pintarDatosGoogle();
    armarMensajeProductor();
    if (yaPintado) $$("[data-aparece], [data-abre]").forEach((el) => el.classList.add("entro"));
    observarEntradas();
    yaPintado = true;
  }
  let yaPintado = false;

  /* ---------------------------------------------- fotos fijas (portada, labs, etc.) */
  // El lugar de la foto (<div data-foto="clave">) se reemplaza por la foto misma, que se queda con
  // los mismos data-* para poder volver a pintarla al cambiar de idioma.
  function pintarFotosFijas() {
    $$("[data-foto]").forEach((caja) => {
      const d = caja.dataset;
      const datos = ["foto", "clases", "prioridad", "sizes", "atributos"]
        .filter((k) => d[k] != null).map((k) => `data-${k}="${esc(d[k])}"`).join(" ");
      const entro = caja.classList.contains("entro") ? "entro" : "";
      caja.outerHTML = fotoHTML(foto(d.foto), [d.clases || "", entro].join(" "), {
        prioridad: d.prioridad === "si", sizes: d.sizes, atributos: datos + " " + (d.atributos || "")
      });
    });
  }

  /* ---------------------------------------------- números */
  function cifraHTML(n, contar) {
    const valor = numero(n.valor, n.decimales);
    return `<span class="cifra" ${contar ? `data-cuenta="${n.valor}" data-decimales="${n.decimales || 0}"` : ""}>${esc(n.antes || "")}<span class="cifra__n">${valor}</span><span class="cifra__u">${esc(t("numeros.unidades." + n.id))}</span></span>`;
  }
  function pintarNumeros() {
    const lista = C.numeros || [];
    const grande = lista[0];
    const caja = $("#numeros-grande");
    if (caja && grande) caja.innerHTML = `${cifraHTML(grande, true)}<p>${esc(t("numeros.textos." + grande.id))}</p>`;
    const ul = $("#numeros-lista");
    if (ul) ul.innerHTML = lista.slice(1).map((n, i) => `<li data-aparece style="--i:${i}">${cifraHTML(n, true)}<p>${esc(t("numeros.textos." + n.id))}</p></li>`).join("");
    activarCuentas();
  }

  // Cuentan hasta su valor al aparecer (con menos movimiento, aparecen ya en su valor)
  let ioCuentas;
  function activarCuentas() {
    const els = $$("[data-cuenta]");
    if (reduce.matches || !("IntersectionObserver" in window)) return;
    if (ioCuentas) ioCuentas.disconnect();
    ioCuentas = new IntersectionObserver((entradas) => {
      entradas.forEach((e) => {
        if (!e.isIntersecting) return;
        ioCuentas.unobserve(e.target);
        contar(e.target);
      });
    }, { rootMargin: "0px 0px -12% 0px" });
    if (yaPintado) return;   // al cambiar de idioma los números quedan en su valor
    els.forEach((el) => {
      if (el.dataset.contado) return;
      el.querySelector(".cifra__n").textContent = numero(0, Number(el.dataset.decimales));
      ioCuentas.observe(el);
    });
  }
  function contar(el) {
    const fin = Number(el.dataset.cuenta), dec = Number(el.dataset.decimales) || 0;
    const n = el.querySelector(".cifra__n");
    const dur = 1600, t0 = performance.now();
    el.dataset.contado = "1";
    const paso = (ahora) => {
      const p = Math.min(1, (ahora - t0) / dur);
      const e = 1 - Math.pow(1 - p, 4);
      n.textContent = numero(fin * e, dec);
      if (p < 1) requestAnimationFrame(paso); else n.textContent = numero(fin, dec);
    };
    requestAnimationFrame(paso);
  }

  /* ---------------------------------------------- productos */
  function pintarProductos() {
    const carril = $("#carril");
    if (!carril) return;
    const tarjetas = (C.productos || []).map((p, i) => {
      const tx = t("productos.items." + p.id) || {};
      const datos = (tx.datos || []).map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join("");
      const f = p.foto ? Object.assign({}, p.foto, { alt: tx.alt }) : { falta: "productos.items." + p.id + ".nombre", alt: tx.nombre };
      // ficha: el PDF del producto, o "catalogo" para abrir el catálogo completo
      const url = p.ficha === "catalogo" ? C.documentos.catalogo : p.ficha;
      const ficha = url
        ? `<a class="enlace" href="${esc(url)}" target="_blank" rel="noopener">${esc(t("productos.ficha"))}<span class="sr-only"> · ${esc(tx.nombre)} (PDF)</span></a>`
        : "";
      return `<li class="tarjeta" data-aparece style="--i:${Math.min(i, 3)}">
        ${fotoHTML(f, "", { sizes: "(min-width: 900px) 25rem, 80vw" })}
        <div class="tarjeta__texto">
          <h3>${esc(tx.nombre)}</h3>
          <dl>${datos}</dl>
          ${ficha}
        </div>
      </li>`;
    });
    carril.innerHTML = tarjetas.join("");
    const cat = $("#catalogo");
    if (cat) {
      if (C.documentos.catalogo) { cat.href = C.documentos.catalogo; cat.hidden = false; } else cat.hidden = true;
    }
    const folleto = $("#folleto-productores");
    if (folleto) {
      if (C.documentos.folletoProductores) { folleto.href = C.documentos.folletoProductores; folleto.hidden = false; } else folleto.hidden = true;
    }
    actualizarFlechas();
  }
  function actualizarFlechas() {
    const carril = $("#carril");
    const ant = $("#flecha-ant"), sig = $("#flecha-sig");
    if (!carril || !ant) return;
    // aria-disabled (no disabled): así el foco del teclado no se pierde al llegar a una punta
    const max = carril.scrollWidth - carril.clientWidth - 2;
    carril.tabIndex = max > 0 ? 0 : -1;
    ant.setAttribute("aria-disabled", String(carril.scrollLeft <= 2));
    sig.setAttribute("aria-disabled", String(carril.scrollLeft >= max));
  }
  (function () {
    const carril = $("#carril");
    if (!carril) return;
    const mover = (dir) => {
      if ((dir < 0 ? $("#flecha-ant") : $("#flecha-sig")).getAttribute("aria-disabled") === "true") return;
      const tarjeta = $(".tarjeta", carril);
      const paso = tarjeta ? tarjeta.getBoundingClientRect().width + parseFloat(getComputedStyle(carril).columnGap || 16) : carril.clientWidth * 0.8;
      carril.scrollBy({ left: dir * paso, behavior: reduce.matches ? "auto" : "smooth" });
    };
    $("#flecha-ant").addEventListener("click", () => mover(-1));
    $("#flecha-sig").addEventListener("click", () => mover(1));
    carril.addEventListener("scroll", () => requestAnimationFrame(actualizarFlechas), { passive: true });
    window.addEventListener("resize", actualizarFlechas);
  })();

  /* ---------------------------------------------- proceso */
  function pintarProceso() {
    const caja = $("#etapas");
    if (!caja) return;
    const etapas = C.proceso || [];
    caja.innerHTML = etapas.map((e, i) => {
      const tx = t("proceso.etapas." + e.id) || {};
      const f = e.foto ? Object.assign({}, e.foto, { alt: tx.alt }) : { falta: "proceso.etapas." + e.id + ".alt" };
      return `<article class="etapa" aria-labelledby="etapa-${esc(e.id)}">
        ${fotoHTML(f, "", { sizes: "100vw" })}
        <div class="etapa__carril"><div class="etapa__palabra"><h3 id="etapa-${esc(e.id)}">${esc(tx.palabra)}</h3></div></div>
        <div class="etapa__pie"><p>${esc(tx.texto)}</p><span class="etapa__cuenta">${esc(llenar(t("proceso.cuenta"), { n: i + 1, total: etapas.length }))}</span></div>
      </article>`;
    }).join("");
    medirPalabras();
  }
  // Para que la palabra quede justo en el centro de la pantalla, mide su alto
  function medirPalabras() {
    $$(".etapa__palabra").forEach((el) => el.style.setProperty("--mitad", (el.offsetHeight / 2) + "px"));
  }
  window.addEventListener("resize", () => requestAnimationFrame(medirPalabras));
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(medirPalabras);

  /* ---------------------------------------------- calidad */
  function pintarCalidad() {
    $$("[data-lista]").forEach((ul) => {
      const items = t(ul.dataset.lista) || [];
      ul.innerHTML = items.map((x) => `<li>${esc(x)}</li>`).join("");
    });
    // La cinta repite los nombres para que no se corte; el lector de pantalla lee la lista una vez
    const pista = $("#cinta-pista"), lista = $("#cinta-lista");
    const certs = C.certificados || [];
    const nombre = (c) => t("calidad.certificados." + c.id) || c.id;
    if (pista) {
      const nombres = certs.map((c) => `<span>${esc(nombre(c))}</span>`).join("");
      pista.innerHTML = nombres + nombres.replace(/<span>/g, '<span class="copia">');
    }
    if (lista) lista.innerHTML = certs.map((c) => `<li>${esc(nombre(c))}</li>`).join("");
    // el botón de la cinta dice lo que hace según esté corriendo o quieta
    const pausa = $("#cinta-pausa"), cintaEl = $(".cinta");
    if (pausa && cintaEl) pausa.textContent = t(cintaEl.classList.contains("quieta") ? "calidad.seguir" : "calidad.pausar");
    const docs = $("#certificados-docs");
    if (docs) {
      docs.innerHTML = (C.certificados || []).filter((c) => c.archivo)
        .map((c) => `<a class="enlace" href="${esc(c.archivo)}" target="_blank" rel="noopener">${esc(llenar(t("calidad.verCertificado"), { nombre: nombre(c) }))}</a>`).join("");
    }
  }
  (function () {
    const cinta = $(".cinta"), boton = $("#cinta-pausa");
    if (!cinta) return;
    if (!reduce.matches) cinta.classList.add("anda");
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(([e]) => cinta.classList.toggle("fuera", !e.isIntersecting)).observe(cinta);
    }
    if (boton) {
      if (reduce.matches) boton.hidden = true;
      boton.addEventListener("click", () => {
        const quieta = cinta.classList.toggle("quieta");
        boton.textContent = t(quieta ? "calidad.seguir" : "calidad.pausar");
      });
    }
  })();

  /* ---------------------------------------------- mundo: la estación de hoy en cada hemisferio */
  function estacionNorte(fecha) {
    const m = fecha.getMonth() + 1, d = fecha.getDate(), x = m * 100 + d;
    if (x >= 321 && x < 621) return "primavera";
    if (x >= 621 && x < 923) return "verano";
    if (x >= 923 && x < 1221) return "otono";
    return "invierno";
  }
  const opuesta = { primavera: "otono", verano: "invierno", otono: "primavera", invierno: "verano" };
  function pintarMundo() {
    const hoy = new Date();
    const norte = estacionNorte(hoy), sur = opuesta[norte];
    const fecha = hoy.toLocaleDateString(T._locale || L, { day: "numeric", month: "long" });
    const el = (id) => document.getElementById(id);
    if (el("hoy-fecha")) el("hoy-fecha").textContent = llenar(t("mundo.hoy"), { fecha });
    if (el("hoy-es")) el("hoy-es").textContent = llenar(t("mundo.estacionEn"), { estacion: t("mundo.estaciones." + norte) });
    if (el("hoy-ar")) el("hoy-ar").textContent = llenar(t("mundo.estacionEn"), { estacion: t("mundo.estaciones." + sur) });
  }

  /* ---------------------------------------------- contacto */
  function pintarContacto() {
    // la ficha: dirección, teléfonos y mail, cada uno con su etiqueta
    const datos = $("#datos");
    if (datos) {
      const tels = (ct.telefonos || []).map((x) => `<dd><a class="dato__valor cifras" href="${telLink(x)}">${esc(x.visible)}</a>${x.nota ? `<span class="dato__extra">${esc(t(x.nota))}</span>` : ""}</dd>`).join("");
      datos.innerHTML = `
        <div class="dato dato--direccion" data-aparece>
          <dt>${esc(t("contacto.etiquetaDireccion"))}</dt>
          <dd class="dato__valor">${esc(ct.direccion)}</dd>
          <dd class="dato__extra">${esc(t("contacto.zona"))}</dd>
          <dd class="dato__extra">${esc(ct.codigoPostal)} ${esc(ct.ciudad)}</dd>
          <dd class="dato__extra">${esc(ct.provincia)}, ${esc(t("contacto.pais"))}</dd>
          <dd class="dato__accion"><a class="enlace" href="${esc(ct.mapaUrl)}" target="_blank" rel="noopener">${esc(t("contacto.verMapa"))}</a></dd>
        </div>
        <div class="dato dato--tels" data-aparece style="--i:1">
          <dt>${esc(t("contacto.etiquetaTelefonos"))}</dt>
          ${tels}
        </div>
        <div class="dato dato--mail" data-aparece style="--i:2">
          <dt>${esc(t("contacto.etiquetaMail"))}</dt>
          <dd><a class="dato__valor" href="${esc(mailLink(ct.mail, t("contacto.asunto"), t("contacto.cuerpo")))}">${esc(ct.mail)}</a></dd>
          <dd class="dato__accion"><a class="btn btn--verde" href="${esc(mailComercial())}" data-mail-comercial>${esc(t("contacto.consulta"))}</a></dd>
        </div>`;
    }
    const ul = $("#equipo");
    const equipo = C.equipo || [];
    const tituloEq = $("#equipo-titulo");
    if (tituloEq) tituloEq.textContent = t(equipo.length ? "contacto.equipoTitulo" : "contacto.oficinasTitulo");
    if (ul) ul.classList.toggle("equipo__lista--gente", equipo.length > 0);
    if (ul && !equipo.length) {
      // sin nombres todavía: las dos oficinas, con sus datos reales
      const gc = C.grupoContacto || {};
      const tels = (ct.telefonos || []).map((x) => `<a class="enlace cifras" href="${telLink(x)}">${esc(x.visible)}</a>`).join("");
      ul.innerHTML = `
        <li class="persona" data-aparece><b>${esc(t("contacto.oficinaPlanta"))}</b><span>${esc(ct.direccion)}, ${esc(ct.ciudad)}</span><a class="enlace" href="${esc(mailComercial())}">${esc(ct.mail)}</a>${tels}</li>
        ${gc.mail ? `<li class="persona" data-aparece><b>${esc(t("contacto.oficinaEspana"))}</b><a class="enlace" href="${esc(mailLink(gc.mail, t("contacto.asunto"), t("contacto.cuerpo")))}">${esc(gc.mail)}</a><a class="enlace cifras" href="${telLink(gc)}">${esc(gc.telVisible)}</a></li>` : ""}`;
    } else if (ul) {
      ul.innerHTML = equipo.map((p, i) => {
        const rol = t("contacto.roles." + p.rol);
        const mail = p.mail ? `<a class="enlace" href="${esc(mailLink(p.mail, t("contacto.asunto"), t("contacto.cuerpo")))}">${esc(p.mail)}</a>` : "";
        const tel = p.tel ? `<a class="enlace cifras" href="${telLink(p)}">${esc(p.telVisible || p.tel)}</a>` : "";
        // Sin nombre todavía: va el área como título, con su contacto
        const quien = p.nombre ? `<b>${esc(p.nombre)}</b><span>${esc(rol)}</span>` : `<b>${esc(rol)}</b>`;
        return `<li class="persona" data-aparece style="--i:${i % 2}">${quien}${mail}${tel}</li>`;
      }).join("");
    }
    // el mapa, con los nombres de las calles en el idioma elegido
    const urlMapa = () => ct.mapaEmbed + (/[?&]hl=/.test(ct.mapaEmbed) ? "" : "&hl=" + (L === "en" ? "en" : "es"));
    const mapa = $("#mapa-planta");
    if (mapa && !mapa.dataset.listo) {
      mapa.dataset.listo = "1";
      const cargar = () => {
        if (mapa.querySelector("iframe")) return;
        const f = document.createElement("iframe");
        f.src = urlMapa();
        f.loading = "lazy";
        f.referrerPolicy = "no-referrer-when-downgrade";
        f.title = t("contacto.mapaTitulo");
        mapa.prepend(f);
      };
      if ("IntersectionObserver" in window) {
        const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { io.disconnect(); cargar(); } }, { rootMargin: "400px 0px" });
        io.observe(mapa);
      } else cargar();
    } else if (mapa) {
      const f = mapa.querySelector("iframe");
      if (f) { f.title = t("contacto.mapaTitulo"); if (f.src !== urlMapa()) f.src = urlMapa(); }
    }
  }

  /* ---------------------------------------------- pie */
  function pintarPie() {
    const r = C.redes || {};
    const redes = [];
    if (r.instagram) redes.push(`<a href="${esc(r.instagram.url)}" target="_blank" rel="noopener">Instagram ${esc(r.instagram.usuario)}</a>`);
    if (r.linkedin) redes.push(`<a href="${esc(r.linkedin.url)}" target="_blank" rel="noopener">LinkedIn</a>`);
    if (r.youtube) redes.push(`<a href="${esc(r.youtube.url)}" target="_blank" rel="noopener">YouTube</a>`);
    const el = $("#pie-redes"); if (el) el.innerHTML = redes.join("");
    const tels = $("#pie-tels");
    if (tels) tels.innerHTML = (ct.telefonos || []).map((x) => `<a class="cifras" href="${telLink(x)}">${esc(x.visible)}</a>`).join("");
    const gc = C.grupoContacto, esp = $("#pie-espana");
    if (esp && gc) esp.innerHTML = `<span>${esc(t("pie.espana"))}</span><a class="cifras" href="${telLink(gc)}">${esc(gc.telVisible)}</a><a href="mailto:${esc(gc.mail)}">${esc(gc.mail)}</a>`;
    const anio = $("#anio"); if (anio) anio.textContent = new Date().getFullYear();
  }

  /* ---------------------------------------------- datos para buscadores (aunque la demo no se indexa) */
  function pintarDatosGoogle() {
    const tag = $("#datos-estructurados");
    if (!tag) return;
    try {
      const d = JSON.parse(tag.textContent);
      d.description = t("meta.descripcion");
      d.email = ct.mail;
      d.telephone = (ct.telefonos || []).map((x) => x.tel);
      tag.textContent = JSON.stringify(d);
    } catch (e) { /* queda el del HTML */ }
  }

  /* ---------------------------------------------- formulario de productores */
  const form = $("#form-productor");
  // Números enteros: "2500", "2.500" o "2,500" valen 2500. "2,5" o "20 t" no valen (no se adivina).
  const entero = (v) => {
    const x = String(v || "").trim();
    if (!/^\d+$|^\d{1,3}([.,]\d{3})+$/.test(x)) return NaN;
    return Number(x.replace(/[.,]/g, ""));
  };
  const reglas = {
    nombre: (v) => v.trim().length >= 3 || "errores.nombre",
    zona: (v) => v.trim().length >= 3 || "errores.zona",
    hectareas: (v) => (entero(v) > 0 && entero(v) < 1e6) || "errores.hectareas",
    toneladas: (v) => (entero(v) > 0 && entero(v) < 1e7) || "errores.toneladas",
    telefono: (v) => v.replace(/\D/g, "").length >= 10 || "errores.telefono"
  };
  function revisarCampo(input) {
    const regla = reglas[input.name];
    if (!regla) return true;
    const r = regla(input.value);
    const caja = input.closest(".campo");
    const err = $(".error", caja);
    const ok = r === true;
    caja.classList.toggle("mal", !ok);
    input.setAttribute("aria-invalid", String(!ok));
    err.dataset.clave = ok ? "" : "productores." + r;   // para traducirlo si cambian de idioma
    err.textContent = ok ? "" : t(err.dataset.clave);
    return ok;
  }
  function valores() {
    const f = new FormData(form);
    return {
      nombre: (f.get("nombre") || "").trim(),
      zona: (f.get("zona") || "").trim(),
      hectareas: entero(f.get("hectareas")),
      toneladas: entero(f.get("toneladas")),
      telefono: (f.get("telefono") || "").trim()
    };
  }
  // El mensaje se arma solo, en español (lo lee el equipo de la planta)
  function textoMensaje(v) {
    const es = C.textos.es.productores.mensaje;
    const fmt = (n) => (Number.isFinite(n) && n > 0 ? n.toLocaleString("es-AR") : "…");
    return llenar(es, {
      nombre: v.nombre || "…", zona: v.zona || "…",
      hectareas: fmt(v.hectareas), toneladas: fmt(v.toneladas), telefono: v.telefono || "…"
    });
  }
  function armarMensajeProductor() {
    if (!form) return;
    const pre = $("#mensaje-previo");
    if (pre) pre.textContent = textoMensaje(valores());
    // al cambiar de idioma: los errores que están a la vista y el "Listo"
    $$(".error", form).forEach((err) => { if (err.dataset.clave) err.textContent = t(err.dataset.clave); });
    const ln = $("#listo-nombre");
    if (ln && ln.dataset.nombre != null) ln.textContent = llenar(t(muestra ? "productores.listoTexto" : "productores.listoTextoReal"), { nombre: ln.dataset.nombre });
  }
  if (form) {
    form.noValidate = true;
    form.addEventListener("input", (e) => {
      armarMensajeProductor();
      const caja = e.target.closest(".campo");
      if (caja && caja.classList.contains("mal")) revisarCampo(e.target);
    });
    $$("input", form).forEach((i) => i.addEventListener("blur", () => { if (i.value) revisarCampo(i); }));
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const malos = $$("input", form).filter((i) => !revisarCampo(i));
      if (malos.length) { malos[0].focus(); return; }
      const v = valores();
      const texto = textoMensaje(v);
      const canal = C.productores || {};
      // el asunto que llega a la planta (en español), igual en la muestra y en la web real
      const asunto = C.textos.es.productores.asunto + " · " + v.nombre;
      const listo = () => {
        form.hidden = true;
        const caja = $("#listo");
        caja.hidden = false;
        const ln = $("#listo-nombre");
        ln.dataset.nombre = v.nombre.split(" ")[0];
        armarMensajeProductor();
        caja.focus();
      };
      if (muestra) {
        // Solo "Entendido" lo da por enviado; cerrar con la X, afuera o Esc vuelve al formulario
        vistaPrevia({ titulo: t("muestra.tituloProductor"), para: canal.whatsapp ? "WhatsApp · " + canal.whatsappVisible : (canal.mail || ct.mail), asunto: canal.whatsapp ? "" : asunto, texto, textoLang: "es", alConfirmar: listo });
        return;
      }
      // Web real: se abre el mail o WhatsApp con el mensaje listo; el aviso pide tocar Enviar
      if (canal.whatsapp) window.open(waLink(canal.whatsapp, texto), "_blank", "noopener");
      else location.href = mailLink(canal.mail || ct.mail, asunto, texto);
      listo();
    });
    const otra = $("#listo-otra");
    if (otra) otra.addEventListener("click", () => {
      form.reset(); form.hidden = false; $("#listo").hidden = true; delete $("#listo-nombre").dataset.nombre;
      $$(".error", form).forEach((err) => { err.dataset.clave = ""; err.textContent = ""; });
      armarMensajeProductor(); $("input", form).focus();
    });
  }

  /* ---------------------------------------------- modo muestra: vista previa del mensaje */
  function vistaPrevia(o) {
    const viejo = $(".previa"); if (viejo) viejo.remove();
    const quien = document.activeElement;
    const root = document.createElement("div");
    root.className = "previa";
    const filas = [
      o.para ? `<dt>${esc(t("muestra.para"))}</dt><dd>${esc(o.para).replace("@", "@<wbr>")}</dd>` : "",
      o.asunto ? `<dt>${esc(t("muestra.asunto"))}</dt><dd>${esc(o.asunto)}</dd>` : ""
    ].join("");
    root.innerHTML = `
      <div class="previa__fondo"></div>
      <div class="previa__caja" role="dialog" aria-modal="true" aria-labelledby="previa-titulo">
        <div class="previa__cabeza">
          <h2 id="previa-titulo">${esc(o.titulo || t("muestra.titulo"))}</h2>
          <button class="previa__x" type="button" aria-label="${esc(t("muestra.cerrar"))}">×</button>
        </div>
        <div class="previa__mail"><dl>${filas}</dl>${o.texto ? `<pre${o.textoLang ? ` lang="${esc(o.textoLang)}"` : ""}>${esc(o.texto)}</pre>` : ""}</div>
        <p class="previa__nota">${esc(o.nota || t("muestra.nota"))}</p>
        <button class="btn btn--verde previa__ok" type="button">${esc(t("muestra.entendido"))}</button>
      </div>`;
    document.body.appendChild(root);
    raiz.style.overflow = "hidden";
    const cerrar = (confirmado) => {
      root.remove(); raiz.style.overflow = "";
      document.removeEventListener("keydown", teclas);
      if (confirmado === true && o.alConfirmar) o.alConfirmar(); else if (quien && quien.focus) quien.focus();
    };
    const teclas = (e) => {
      if (e.key === "Escape") cerrar();
      if (e.key === "Tab") {
        const b = $$("button", root), a = b[0], z = b[b.length - 1];
        if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus(); }
        else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); }
      }
    };
    document.addEventListener("keydown", teclas);
    $(".previa__fondo", root).addEventListener("click", () => cerrar());
    $(".previa__x", root).addEventListener("click", () => cerrar());
    $(".previa__ok", root).addEventListener("click", () => cerrar(true));
    $(".previa__ok", root).focus();
  }
  if (muestra) {
    const aviso = $("#muestra-aviso"); if (aviso) aviso.hidden = false;
    // Mails, WhatsApp y llamadas: muestran cómo llegaría, no mandan nada
    document.addEventListener("click", (e) => {
      const a = e.target.closest && e.target.closest('a[href^="mailto:"], a[href^="https://wa.me/"], a[href^="tel:"]');
      if (!a) return;
      e.preventDefault();
      const href = a.getAttribute("href");
      if (href.startsWith("tel:")) {
        const numero = (a.textContent || "").trim() || href.slice(4);
        vistaPrevia({ titulo: t("muestra.tituloLlamada"), para: numero, nota: t("muestra.notaLlamada") });
        return;
      }
      if (href.startsWith("mailto:")) {
        const [dir, q = ""] = href.slice(7).split("?");
        const ps = new URLSearchParams(q);
        let para = dir;
        try { para = decodeURIComponent(dir); } catch (err) { /* queda como está */ }
        vistaPrevia({ titulo: t("muestra.tituloMail"), para, asunto: ps.get("subject") || "", texto: ps.get("body") || "" });
        return;
      }
      let texto = "";
      try { texto = new URL(href).searchParams.get("text") || ""; } catch (err) { /* nada */ }
      vistaPrevia({ titulo: t("muestra.titulo"), para: "WhatsApp", texto });
    }, true);
  }

  /* ---------------------------------------------- barra: transparente sobre la portada, links marcados */
  const barra = $(".barra");
  const portada = $(".portada");
  if (barra && portada && "IntersectionObserver" in window) {
    new IntersectionObserver(([e]) => barra.classList.toggle("sobre-foto", e.isIntersecting), { rootMargin: `-${64}px 0px 0px 0px`, threshold: 0.04 }).observe(portada);
  }
  // marca dónde estás
  (function () {
    const links = $$("[data-seccion]");
    const secciones = [...new Set(links.map((a) => a.dataset.seccion))].map((id) => document.getElementById(id)).filter(Boolean);
    if (!secciones.length || !("IntersectionObserver" in window)) return;
    const marcar = (id) => links.forEach((a) => a.setAttribute("aria-current", String(a.dataset.seccion === id)));
    const visibles = new Map();
    let marcada = "";
    const decidir = () => {
      const alFondo = innerHeight + scrollY >= document.documentElement.scrollHeight - 4;
      const enPortada = scrollY < innerHeight * 0.5;
      const actual = secciones.filter((s) => visibles.get(s.id)).pop();
      const id = alFondo ? "contacto" : enPortada ? "" : actual ? actual.id : marcada;
      if (id !== marcada) { marcada = id; marcar(id); }
    };
    const io = new IntersectionObserver((entradas) => {
      entradas.forEach((e) => visibles.set(e.target.id, e.isIntersecting));
      decidir();
    }, { rootMargin: "-45% 0px -50% 0px" });
    secciones.forEach((s) => io.observe(s));
    let cola = false;
    addEventListener("scroll", () => { if (!cola) { cola = true; requestAnimationFrame(() => { cola = false; decidir(); }); } }, { passive: true });
  })();

  /* ---------------------------------------------- menú del celu */
  (function () {
    const menu = $("#menu"), abrir = $(".barra__menu"), cerrarBtn = $(".menu__cerrar");
    if (!menu || !abrir) return;
    $$(".menu__links a", menu).forEach((a, i) => a.style.setProperty("--i", i));
    const teclas = (e) => {
      if (e.key === "Escape") cerrar();
      if (e.key === "Tab") {
        const f = $$("a, button", menu).filter((x) => x.offsetParent !== null), a = f[0], z = f[f.length - 1];
        if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus(); }
        else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); }
      }
    };
    const fondo = () => $$("body > header, body > main, body > footer, body > .saltar");
    function abrirMenu() {
      fondo().forEach((el) => { el.inert = true; });
      menu.hidden = false; abrir.setAttribute("aria-expanded", "true"); raiz.style.overflow = "hidden";
      document.addEventListener("keydown", teclas); cerrarBtn.focus();
    }
    function cerrar(volver) {
      fondo().forEach((el) => { el.inert = false; });
      menu.hidden = true; abrir.setAttribute("aria-expanded", "false"); raiz.style.overflow = "";
      document.removeEventListener("keydown", teclas);
      if (volver !== false) abrir.focus();
    }
    abrir.addEventListener("click", abrirMenu);
    cerrarBtn.addEventListener("click", () => cerrar());
    menu.addEventListener("click", (e) => { if (e.target.closest("a")) cerrar(false); });
    window.addEventListener("resize", () => { if (!menu.hidden && innerWidth > 1080) cerrar(false); });
  })();

  /* ---------------------------------------------- cambiar de idioma */
  document.addEventListener("click", (e) => {
    const b = e.target.closest && e.target.closest("[data-idioma]");
    if (!b || b.dataset.idioma === L) return;
    L = b.dataset.idioma; guardar(L);
    const url = new URL(location.href); url.searchParams.delete("lang"); history.replaceState(null, "", url);
    pintar();
  });

  /* ---------------------------------------------- entradas al bajar (una vez) */
  let ioEntradas;
  function observarEntradas() {
    const els = $$("[data-aparece]:not(.entro), [data-abre]:not(.entro)");
    if (reduce.matches || !("IntersectionObserver" in window)) { els.forEach((el) => el.classList.add("entro")); return; }
    if (!ioEntradas) {
      ioEntradas = new IntersectionObserver((entradas) => {
        entradas.forEach((e) => {
          if (!e.isIntersecting) return;
          // una foto recortada (data-abre) se mira a través de su caja: recortada, el navegador no la ve
          (e.target.__abre || e.target).classList.add("entro");
          ioEntradas.unobserve(e.target);
        });
      }, { rootMargin: "0px 0px -10% 0px", threshold: 0.08 });
    }
    els.forEach((el) => {
      if (el.hasAttribute("data-abre") && el.parentElement) { el.parentElement.__abre = el; ioEntradas.observe(el.parentElement); }
      else ioEntradas.observe(el);
    });
  }

  /* ---------------------------------------------- video de la portada (archivo propio, sin sonido, en loop) */
  // Abajo queda la foto de portada: el video aparece encima recién cuando está andando de verdad.
  // Si no carga, si el navegador no lo deja arrancar solo (iPhone en bajo consumo), si se pidió
  // menos movimiento o si el celu ahorra datos o tiene muy poca señal, se sigue viendo la foto.
  function videoPortada() {
    const v = C.videoPortada;
    const caja = $("#portada-video");
    const video = caja && $("video", caja);
    const boton = $("#video-pausa");
    if (!v || !video || !boton || reduce.matches) return;
    const red = navigator.connection || {};
    if (red.saveData || /2g$/.test(red.effectiveType || "")) return;
    // celu parado: el recorte vertical (más nítido y más liviano); compu y celu acostado: el ancho
    const parado = window.matchMedia("(max-aspect-ratio: 1/1)").matches;
    const archivo = (parado ? v.alto : v.ancho) || v.ancho || v.alto;
    if (!archivo) return;
    const etiqueta = $(".sr-only", boton);
    let aLaVista = true;
    const marcarPausa = (si) => {
      boton.setAttribute("aria-pressed", String(si));
      etiqueta.dataset.t = si ? "portada.videoSeguir" : "portada.videoPausar";
      etiqueta.textContent = t(etiqueta.dataset.t);
    };
    const pausadoAMano = () => boton.getAttribute("aria-pressed") === "true";
    const reproducir = () => { const p = video.play(); if (p && p.catch) p.catch(() => {}); };   // si no lo deja, queda la foto
    video.addEventListener("playing", () => { caja.classList.add("andando"); boton.hidden = false; }, { once: true });
    video.addEventListener("error", () => { caja.classList.remove("andando"); boton.hidden = true; });
    marcarPausa(false);
    boton.addEventListener("click", () => {
      const pausar = !pausadoAMano();
      if (pausar) video.pause(); else reproducir();
      marcarPausa(pausar);
    });
    // cuando la portada no se ve, el video se frena (no gasta batería)
    const portadaEl = $(".portada");
    if (portadaEl && "IntersectionObserver" in window) {
      new IntersectionObserver(([e]) => {
        aLaVista = e.isIntersecting;
        if (pausadoAMano()) return;
        if (aLaVista) reproducir(); else video.pause();
      }).observe(portadaEl);
    }
    video.muted = true;
    video.preload = "auto";
    video.src = archivo;
    if (aLaVista) reproducir();
  }

  pintar();
  // después de que cargó todo: la foto de portada sigue siendo lo primero que se ve
  if (document.readyState === "complete") videoPortada(); else window.addEventListener("load", videoPortada, { once: true });
})();
