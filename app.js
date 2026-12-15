"use strict";

const lista = document.getElementById("lista");
const buscar = document.getElementById("buscar");
const orden = document.getElementById("orden");
const contador = document.getElementById("contador");
const toggleFiltros = document.getElementById("toggleFiltros");
const cuadricula = document.getElementById("cuadricula");
const temas = document.getElementById("temas");
const dialogo = document.getElementById("reproductor");
const reproductor = dialogo.querySelector("video");
const errorVideo = document.getElementById("errorVideo");
const tema = document.getElementById("tema");
const filtros = document.getElementById("filtros");
const categoryOptions = document.getElementById("categoryOptions");
let videos = [];
let porTemas = false;

document.getElementById("anio").textContent = new Date().getFullYear();

const esquema = matchMedia("(prefers-color-scheme: dark)");
function actualizarTema() {
  const preferencia = document.documentElement.style.colorScheme;
  const oscuro = preferencia ? preferencia === "dark" : esquema.matches;
  tema.setAttribute("aria-pressed", String(oscuro));
  tema.title = oscuro ? "Activar modo claro" : "Activar modo oscuro";
}
actualizarTema();
esquema.addEventListener("change", actualizarTema);
tema.addEventListener("click", () => {
  const valor = tema.getAttribute("aria-pressed") === "true" ? "light" : "dark";
  document.documentElement.style.colorScheme = valor;
  actualizarTema();
  try { localStorage.setItem("aleph-tema", valor); } catch {}
});

// Curvas de la portada. La amplitud y la fase varían entre trazos.
const curvas = document.getElementById("curvas");
for (let i = 0; i <= 16; i++) {
  const trazo = document.createElementNS(curvas.namespaceURI, "path");
  const puntos = [];
  for (let x = 0; x <= 620; x += 2) {
    const y = 120 + (45 + 3 * i) * Math.sin(x / 57 + i / 8) * Math.cos((x - 380) / 350);
    puntos.push(x + "," + y.toFixed(1));
  }
  trazo.setAttribute("d", "M" + puntos.join(" "));
  curvas.append(trazo);
}

function urlSegura(ruta) {
  if (typeof ruta !== "string" || !ruta.trim()) return null;
  try {
    const url = new URL(ruta, document.baseURI);
    return ["https:", "http:"].includes(url.protocol) ? url.href : null;
  } catch {
    return null;
  }
}

function elemento(etiqueta, contenido, clase) {
  const nodo = document.createElement(etiqueta);
  if (contenido) nodo.textContent = contenido;
  if (clase) nodo.className = clase;
  return nodo;
}

function fechaLegible(fecha) {
  if (!fecha) return "";
  const valor = new Date(`${fecha}T12:00:00`);
  return Number.isNaN(valor.getTime())
    ? fecha
    : valor.toLocaleDateString("es-EC", { day: "2-digit", month: "short", year: "numeric" });
}

function orientacionVideo(video) {
  return video.orientacion || video.formato || "horizontal";
}

function categoriasVideo(video) {
  return Array.isArray(video.categorias) ? video.categorias.filter(categoria => typeof categoria === "string") : [];
}

function duracionVideo(video) {
  const segundos = Math.round(Number(video.duracion_segundos));
  if (!Number.isFinite(segundos) || segundos <= 0) return video.duracion || "";
  const minutos = Math.floor(segundos / 60);
  return `${minutos}:${String(segundos % 60).padStart(2, "0")}`;
}

function opcionesCategoria() {
  const categorias = [...new Set(videos.flatMap(categoriasVideo))].sort((a, b) => a.localeCompare(b, "es"));
  for (const categoria of categorias) {
    const cantidad = videos.filter(video => categoriasVideo(video).includes(categoria)).length;
    categoryOptions.add(new Option(`${categoria} (${cantidad})`, categoria));
  }
}

function liberarVideo(medio) {
  medio.pause();
  medio.removeAttribute("src");
  medio.load();
}

let cancelarAvance = () => {};
function iniciarAvance(evento, miniatura, url) {
  cancelarAvance();
  if (evento.pointerType !== "mouse" || matchMedia("(prefers-reduced-motion: reduce)").matches
    || navigator.connection?.saveData || dialogo.open) return;

  let avance;
  let reloj = setTimeout(() => {
    avance = document.createElement("video");
    avance.muted = true;
    avance.playsInline = true;
    avance.setAttribute("aria-hidden", "true");
    avance.src = url;
    miniatura.append(avance);
    avance.addEventListener("ended", detener);
    avance.play().then(() => {
      if (!avance.isConnected) return;
      avance.classList.add("playing");
      reloj = setTimeout(detener, 5000);
    }).catch(detener);
  }, 350);

  function detener() {
    clearTimeout(reloj);
    if (avance?.isConnected) {
      avance.remove();
      liberarVideo(avance);
    }
    if (cancelarAvance === detener) cancelarAvance = () => {};
  }
  cancelarAvance = detener;
}
document.addEventListener("visibilitychange", () => {
  if (document.hidden) cancelarAvance();
});

function abrirVideo(video) {
  cancelarAvance();
  const url = urlSegura(video.archivo);
  document.getElementById("tituloVideo").textContent = video.titulo;
  document.getElementById("original").href = url;
  errorVideo.textContent = "";
  dialogo.classList.toggle("vertical", orientacionVideo(video) === "vertical");
  reproductor.poster = urlSegura(video.poster) || "";
  reproductor.src = url;
  dialogo.showModal();
  reproductor.play().catch(() => {
    // El navegador puede exigir que el usuario pulse el control nativo.
  });
}

reproductor.addEventListener("error", () => {
  if (dialogo.open) errorVideo.textContent = "No se pudo reproducir el video.";
});
document.getElementById("cerrar").addEventListener("click", () => dialogo.close());
dialogo.addEventListener("click", evento => {
  if (evento.target === dialogo) dialogo.close();
});
dialogo.addEventListener("close", () => liberarVideo(reproductor));

function crearTarjeta(video, indice) {
  const articulo = elemento("article", "", "video-card");
  if (orientacionVideo(video) === "vertical") articulo.classList.add("vertical");
  const media = elemento("button", "", "video-preview");
  media.type = "button";
  media.setAttribute("aria-label", `Reproducir ${video.titulo}`);
  media.setAttribute("aria-haspopup", "dialog");
  media.addEventListener("click", () => abrirVideo(video));
  media.addEventListener("pointerenter", evento => iniciarAvance(evento, media, urlSegura(video.archivo)));
  media.addEventListener("pointerleave", () => cancelarAvance());
  const poster = urlSegura(video.poster);
  if (poster) {
    const imagen = document.createElement("img");
    imagen.alt = "";
    imagen.loading = indice < 3 ? "eager" : "lazy";
    imagen.addEventListener("error", () => imagen.remove());
    imagen.src = poster;
    media.append(imagen);
  }

  const cuerpo = elemento("div", "", "card-content");
  const meta = elemento("div", "", "card-meta");
  for (const categoria of categoriasVideo(video)) {
    meta.append(elemento("span", categoria, "category-chip"));
  }
  const duracion = duracionVideo(video);
  if (duracion) meta.append(elemento("span", duracion, "duration"));
  if (meta.childElementCount) cuerpo.append(meta);
  cuerpo.append(elemento("h3", video.titulo));
  if (video.descripcion) cuerpo.append(elemento("p", video.descripcion, "card-description"));

  const pie = elemento("div", "", "card-bottom");
  const accion = elemento("button", "Ver video", "card-action");
  accion.type = "button";
  accion.setAttribute("aria-label", `Ver video: ${video.titulo}`);
  accion.setAttribute("aria-haspopup", "dialog");
  accion.addEventListener("click", () => abrirVideo(video));
  pie.append(accion);
  if (video.fecha) pie.append(elemento("span", fechaLegible(video.fecha), "card-date"));
  cuerpo.append(pie);
  articulo.append(media, cuerpo);
  return articulo;
}

function mostrarTemas(resultados, categoria) {
  const grupos = new Map();
  for (const video of resultados) {
    const nombres = categoria ? [categoria] : categoriasVideo(video);
    for (const nombre of nombres.length ? nombres : ["Otros videos"]) {
      if (!grupos.has(nombre)) grupos.set(nombre, []);
      grupos.get(nombre).push(video);
    }
  }
  for (const [nombre, grupo] of grupos) {
    const detalle = elemento("details", "", "topic");
    const cantidad = grupo.length;
    const resumen = elemento("summary", `${nombre} (${cantidad} ${cantidad === 1 ? "video" : "videos"})`);
    detalle.append(resumen, ...grupo.map(crearTarjeta));
    lista.append(detalle);
  }
}

function normalizar(texto) {
  return texto.toLocaleLowerCase("es").normalize("NFD").replace(/[\u0300-\u036f]/g, "");
}

function render() {
  cancelarAvance();
  const consulta = normalizar(buscar.value.trim());
  const categoria = filtros.elements.categoria.value;
  const orientacion = filtros.elements.orientacion.value;
  const duracion = filtros.elements.duracion.value;
  const resultados = videos.filter(video => {
    const texto = normalizar(`${video.titulo} ${video.descripcion || ""} ${categoriasVideo(video).join(" ")} ${Array.isArray(video.etiquetas) ? video.etiquetas.join(" ") : ""}`);
    const segundos = Number(video.duracion_segundos);
    const coincideDuracion = duracion === "todas"
      || (Number.isFinite(segundos) && segundos > 0 && (
        (duracion === "corta" && segundos < 180)
        || (duracion === "media" && segundos >= 180 && segundos <= 600)
        || (duracion === "larga" && segundos > 600)
      ));
    return texto.includes(consulta)
      && (!categoria || categoriasVideo(video).includes(categoria))
      && (orientacion === "todas" || orientacionVideo(video) === orientacion)
      && coincideDuracion;
  });
  resultados.sort((a, b) => {
    if (orden.value === "titulo") return a.titulo.localeCompare(b.titulo, "es");
    if (orden.value === "antiguos") return (a.fecha || "").localeCompare(b.fecha || "");
    return (b.fecha || "").localeCompare(a.fecha || "");
  });

  orden.hidden = videos.length <= 1;
  const activos = [categoria, orientacion !== "todas", duracion !== "todas"].filter(Boolean).length;
  document.getElementById("activos").textContent = activos || "";
  contador.textContent = String(resultados.length);
  contador.setAttribute("aria-label", `${resultados.length} ${resultados.length === 1 ? "video" : "videos"}`);
  lista.classList.toggle("featured", !porTemas && videos.length === 1);
  lista.classList.toggle("by-topic", porTemas);
  lista.replaceChildren();
  if (!resultados.length) {
    const mensaje = elemento("div", videos.length
      ? "No encontramos videos con esos criterios."
      : "Próximamente encontrarás aquí los videos publicados.", "message");
    if (videos.length) {
      const limpiar = elemento("button", "Ver todos los videos");
      limpiar.addEventListener("click", () => {
        filtros.reset();
        buscar.focus();
      });
      mensaje.append(limpiar);
    }
    lista.append(mensaje);
  } else if (porTemas) {
    mostrarTemas(resultados, categoria);
  } else {
    lista.append(...resultados.map(crearTarjeta));
  }
}

toggleFiltros.addEventListener("click", () => {
  filtros.hidden = !filtros.hidden;
  toggleFiltros.setAttribute("aria-expanded", String(!filtros.hidden));
});
function cambiarVista(agrupar) {
  porTemas = agrupar;
  cuadricula.setAttribute("aria-pressed", String(!agrupar));
  temas.setAttribute("aria-pressed", String(agrupar));
  render();
}
cuadricula.addEventListener("click", () => cambiarVista(false));
temas.addEventListener("click", () => cambiarVista(true));

buscar.addEventListener("input", render);
orden.addEventListener("change", render);
filtros.addEventListener("change", render);
filtros.addEventListener("reset", () => {
  buscar.value = "";
  orden.value = "recientes";
  requestAnimationFrame(render);
});

(async () => {
  try {
    const respuesta = await fetch("./videos.json", { cache: "no-store" });
    if (!respuesta.ok) throw new Error(`HTTP ${respuesta.status}`);
    const datos = await respuesta.json();
    if (!Array.isArray(datos)) throw new Error("Se esperaba una lista de videos");
    videos = datos.filter(video => video && typeof video.titulo === "string" && urlSegura(video.archivo));
    opcionesCategoria();
    render();
  } catch (error) {
    console.error(error);
    contador.textContent = "";
    lista.replaceChildren(elemento("div", "No se pudo cargar la galería. Revisa el archivo videos.json.", "message"));
  }
})();
