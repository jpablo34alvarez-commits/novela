/* =====================================================================
   MOTOR DE LA NOVELA VISUAL — normalmente no necesitas editar este archivo.
   Lo que sí puedes cambiar: las CARPETAS, los COLECCIONABLES y las ZONAS.
   ===================================================================== */

// ---- Carpetas de imágenes ----
const RUTA_FONDOS  = "assets/fondos/";
const RUTA_SPRITES = "assets/sprites/";

// ---- Coleccionables (el id se usa en el campo "coleccionable" del guion) ----
const COLECCIONABLES = {
  casete_infancia:  { titulo:"📼 Casete de la infancia",
    texto:"Conocerte desde chiquitos hace que no tenga que fingir nada contigo. Conozco tu lado tierno y tu lado pesado." },
  chispa_pupuseria: { titulo:"✨ Chispa de pupusería",
    texto:"No hace falta un escenario de película; un buen momento contigo, un beso y unos apapachos ya valen oro." }
};

// ---- Zonas calientes del Cap. 2 (posición en % de la pantalla) ----
// Ajusta left/top/width/height para que calcen con tu imagen final.
const ZONAS = {
  zona_pupusas:      { etiqueta:"Las pupusas",           icono:"🍴", left:66, top:50, width:30, height:14 },
  zona_beso:         { etiqueta:"El beso en el cachete", icono:"😘", left:56, top:32, width:18, height:12 },
  zona_acercamiento: { etiqueta:"El acercamiento",       icono:"🤝", left:36, top:58, width:26, height:14 }
};

// ---- Elementos de la página ----
const $ = id => document.getElementById(id);
const el = { stage:$("stage"), bg:$("bg"), izq:$("spriteIzq"), der:$("spriteDer"),
  hot:$("hotspots"), nombre:$("nombre"), texto:$("texto"), dialogo:$("dialogo"),
  ind:$("indicador"), botones:$("botones"), final:$("mensajeFinal"),
  finalTxt:$("mensajeFinalTexto"), col:$("coleccionable"), menu:$("menu"), toast:$("toast") };

const porId = Object.fromEntries(gameScript.map((e,i)=>[e.id,{...e,_i:i}]));
const CLAVE = "ewinwy_guardado";
let estado = { id:gameScript[0].id, colecc:[] };
let escena = null, escribiendo = false, timer = null, vistas = new Set(), bloqueado = false;

// ---------- Mostrar una escena ----------
function mostrarEscena(id){
  escena = porId[id];
  if(!escena){ return toast("No existe la escena: "+id); }
  estado.id = id; vistas = new Set();
  clearTimeout(timer); el.col.classList.add("oculto");

  ponerFondo(escena.fondo);
  cambiarMusica(escena);
  ponerSprite(el.izq, escena.personajeIzquierda);
  ponerSprite(el.der, escena.personajeDerecha);
  // Resalta al personaje que habla
  el.izq.classList.toggle("apagado", escena.nombre==="Andre");
  el.der.classList.toggle("apagado", escena.nombre==="JP");

  el.botones.innerHTML = ""; el.hot.innerHTML = "";
  const esFinal = escena.tipo==="mensaje_final";
  el.final.classList.toggle("oculto", !esFinal);
  el.dialogo.classList.toggle("oculto", esFinal);

  if(esFinal){ el.finalTxt.textContent = escena.texto; return; }
  el.nombre.textContent = escena.nombre || "";
  escribir(escena.texto, () => {
    if(escena.tipo==="decision") crearBotonesDecision();
    if(escena.tipo==="interactivo") crearInteractivo();
  });
  if(escena.coleccionable) desbloquear(escena.coleccionable);
}

function ponerFondo(archivo){
  el.bg.classList.add("fade");
  setTimeout(()=>{
    el.bg.style.backgroundImage = `url("${RUTA_FONDOS+archivo}")`;
    el.bg.style.backgroundColor = "#0d1a22";   // color de respaldo si falta la imagen
    el.bg.classList.remove("fade");
  }, 120);
}
function ponerSprite(img, archivo){
  if(!archivo){ img.classList.add("oculto"); return; }
  img.onerror = () => img.classList.add("oculto"); // si falta el archivo, no rompe nada
  img.onload  = () => img.classList.remove("oculto");
  img.src = RUTA_SPRITES + archivo;
}

// ---------- Texto con efecto de escritura ----------
function escribir(txt, alTerminar){
  escribiendo = true; el.ind.classList.add("oculto"); el.texto.textContent = "";
  let i = 0;
  const paso = () => {
    if(i < txt.length){ el.texto.textContent += txt[i++]; timer = setTimeout(paso, 16); }
    else terminarEscritura(alTerminar);
  };
  el._fin = () => { clearTimeout(timer); el.texto.textContent = txt; terminarEscritura(alTerminar); };
  paso();
}
function terminarEscritura(cb){
  if(!escribiendo) return;
  escribiendo = false;
  el.ind.classList.toggle("oculto", escena.tipo==="decision" || escena.tipo==="interactivo");
  if(cb) cb();
}

// ---------- Avanzar ----------
function avanzar(){
  if(bloqueado || !escena) return;
  if(escribiendo){ el._fin(); return; }            // 1er clic: completa el texto
  if(escena.tipo==="decision") return;             // las decisiones solo avanzan con botones
  if(escena.tipo==="interactivo" && vistas.size < escena.zonasInteractivas.length) return;
  const sig = escena.siguienteEscena || (gameScript[escena._i+1] && gameScript[escena._i+1].id);
  if(sig) mostrarEscena(sig);
}

// ---------- Decisiones ----------
function crearBotonesDecision(){
  escena.botones.forEach(b => {
    const btn = document.createElement("button");
    btn.textContent = b.textoBoton;
    btn.onclick = e => {
      e.stopPropagation();
      if(b.siguienteEscena === escena.id){ guardar(); return; } // apunta a sí misma = Guardar
      mostrarEscena(b.siguienteEscena);
    };
    el.botones.appendChild(btn);
  });
}

// ---------- Objetos interactivos (Cap. 2) ----------
function crearInteractivo(){
  escena.zonasInteractivas.forEach(z => {
    const cfg = ZONAS[z.areaId] || {etiqueta:z.areaId, icono:"•"};
    // Botón lateral
    const btn = document.createElement("button");
    btn.innerHTML = `<span class="ico">${cfg.icono}</span><span>Tocar "${cfg.etiqueta}"</span>`;
    // Zona caliente invisible sobre el fondo
    const hs = document.createElement("div");
    hs.className = "hotspot"; hs.tabIndex = 0;
    if(cfg.left!==undefined) Object.assign(hs.style,{left:cfg.left+"%",top:cfg.top+"%",width:cfg.width+"%",height:cfg.height+"%"});
    const tocar = e => {
      e.stopPropagation();
      vistas.add(z.areaId); btn.classList.add("hecho"); hs.classList.add("visto");
      el.nombre.textContent = "Recuerdo";
      clearTimeout(timer); escribiendo = false; el.texto.textContent = z.texto; // sin avanzar el diálogo
      if(vistas.size === escena.zonasInteractivas.length) botonContinuar();
    };
    btn.onclick = tocar; hs.onclick = tocar;
    hs.onkeydown = e => { if(e.key==="Enter") tocar(e); };
    el.botones.appendChild(btn); el.hot.appendChild(hs);
  });
}
function botonContinuar(){
  if(el.botones.querySelector(".continuar")) return;
  const b = document.createElement("button");
  b.className = "continuar"; b.textContent = "Continuar";
  b.onclick = e => { e.stopPropagation(); el.hot.innerHTML=""; mostrarEscena(escena.siguienteEscena); };
  el.botones.appendChild(b);
}

// ---------- Coleccionables ----------
function desbloquear(id){
  const c = COLECCIONABLES[id]; if(!c) return;
  if(!estado.colecc.includes(id)) estado.colecc.push(id);
  $("colTitulo").textContent = c.titulo; $("colTexto").textContent = c.texto;
  el.col.classList.remove("oculto");
  setTimeout(()=>el.col.classList.add("oculto"), 5000);
}

// ---------- Guardar / Cargar / Menú ----------
function toast(msg){ el.toast.textContent = msg; el.toast.classList.remove("oculto");
  setTimeout(()=>el.toast.classList.add("oculto"), 1800); }
function guardar(){
  try{ localStorage.setItem(CLAVE, JSON.stringify(estado)); toast("Guardado ✓"); }
  catch(e){ toast("No se pudo guardar"); }
}
function cargar(){
  try{
    const s = JSON.parse(localStorage.getItem(CLAVE));
    if(!s || !porId[s.id]) return toast("No hay partida guardada");
    estado = s; mostrarEscena(s.id); toast("Partida cargada");
  }catch(e){ toast("No hay partida guardada"); }
}
function abrirMenu(){
  const ul = $("listaColeccionables"); ul.innerHTML = "";
  if(!estado.colecc.length) ul.innerHTML = '<li class="vacio">Aún no has desbloqueado ninguno</li>';
  estado.colecc.forEach(id => { const li=document.createElement("li");
    li.textContent = COLECCIONABLES[id].titulo; ul.appendChild(li); });
  el.menu.classList.remove("oculto"); bloqueado = true;
}
function cerrarMenu(){ el.menu.classList.add("oculto"); bloqueado = false; }

$("btnSave").onclick = e => { e.stopPropagation(); guardar(); };
$("btnLoad").onclick = e => { e.stopPropagation(); cargar(); };
$("btnMenu").onclick = e => { e.stopPropagation(); abrirMenu(); };
$("menuContinuar").onclick = cerrarMenu;
$("menuReiniciar").onclick = () => { estado.colecc = []; cerrarMenu(); mostrarEscena(gameScript[0].id); };

// Clic en cualquier parte (caja de diálogo, fondo o mensaje final) avanza
el.stage.addEventListener("click", e => {
  if(e.target.closest("button,.hotspot,.menu")) return;
  avanzar();
});
document.addEventListener("keydown", e => {
  if(e.key===" " || e.key==="Enter"){ if(!e.target.closest("button,.hotspot")){ e.preventDefault(); avanzar(); } }
});

// ---------- Música ----------
// Una canción por capítulo, según el FONDO de la escena. Pon tus archivos en assets/musica/
// y cambia los nombres aquí. (Opcional: en una escena del guion puedes añadir  musica:"otra.mp3"  para forzar otra canción.)
const RUTA_MUSICA = "assets/musica/";
const MUSICA = {
  "fondo_cuarto_oscuro.jpg":          "musica_prologo.mp3",
  "fondo_colegio_infancia.jpg":       "musica_cap1.mp3",
  "fondo_pupuseria_noche.jpg":        "musica_cap2.mp3",
  "fondo_puente_tormenta.jpg":        "musica_cap3.mp3",
  "fondo_cielo_turquesa_dorado.jpg":  "musica_cap4.mp3"
};
const VOLUMEN = 0.5;                 // 0 a 1
let pista = null, pistaActual = "", silencio = localStorage.getItem("ewinwy_mute")==="1", fade = null;

function cambiarMusica(esc){
  const archivo = esc.musica || MUSICA[esc.fondo];
  if(!archivo || archivo === pistaActual) return;
  pistaActual = archivo;
  const vieja = pista, nueva = new Audio(RUTA_MUSICA + archivo);
  nueva.loop = true; nueva.volume = 0; pista = nueva;
  nueva.onerror = () => {};                       // si falta el archivo, sigue sin música
  intentarReproducir();
  clearInterval(fade);
  fade = setInterval(() => {                      // transición suave (~1.5 s)
    if(vieja) vieja.volume = Math.max(0, vieja.volume - VOLUMEN/30);
    nueva.volume = silencio ? 0 : Math.min(VOLUMEN, nueva.volume + VOLUMEN/30);
    if((!vieja || vieja.volume===0) && (silencio || nueva.volume>=VOLUMEN)){
      if(vieja) vieja.pause(); clearInterval(fade);
    }
  }, 50);
}
function intentarReproducir(){ if(pista) pista.play().catch(()=>{}); }
// Los navegadores bloquean el audio hasta el primer clic: lo reintentamos ahí
["click","keydown","touchstart"].forEach(ev => document.addEventListener(ev, () => { if(pista && pista.paused) intentarReproducir(); }));

function actualizarBotonMusica(){ $("btnMusica").textContent = silencio ? "🔇" : "🔊"; }
$("btnMusica").onclick = e => {
  e.stopPropagation(); silencio = !silencio;
  localStorage.setItem("ewinwy_mute", silencio ? "1" : "0");
  if(pista) pista.volume = silencio ? 0 : VOLUMEN;
  actualizarBotonMusica();
};
actualizarBotonMusica();

// ---------- Inicio ----------
mostrarEscena(gameScript[0].id);
