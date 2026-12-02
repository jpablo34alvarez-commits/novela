/* =====================================================================
   GUION — aquí editas textos y añades escenas. No necesitas tocar script.js.
   Campos de cada escena:
     id               nombre único de la escena
     fondo            archivo en assets/fondos/
     personajeIzquierda / personajeDerecha   archivo en assets/sprites/ (o null)
     nombre           quién habla ("JP", "Andre", "Narrador"...)
     texto            lo que se muestra
     tipo             "dialogo" | "decision" | "interactivo" | "mensaje_final"
     botones          (solo decision) [{textoBoton, siguienteEscena}]
     zonasInteractivas (solo interactivo) [{areaId, texto}]
     coleccionable    id de un coleccionable a desbloquear (ver script.js)
     siguienteEscena  a dónde ir luego; si falta, sigue con la siguiente del arreglo
   ===================================================================== */
const gameScript = [
  // --- PRÓLOGO ---
  { id:"prologo_01", fondo:"fondo_cuarto_oscuro.jpg", personajeIzquierda:null, personajeDerecha:"sprite_andre_normal.png", nombre:"Narrador", tipo:"dialogo",
    texto:"Dicen que las máquinas egoístas no tienen corazón. Claramente nunca conocieron a JP y Andre: dos personas que se conocen desde que tenían tres o cuatro años en el colegio, crecieron juntas y todavía mezclan bromas, cariño y un 'te amo mucho' sin avisar." },
  { id:"prologo_02", fondo:"fondo_cuarto_oscuro.jpg", personajeIzquierda:"sprite_jp_broma.png", personajeDerecha:"sprite_andre_normal.png", nombre:"JP", tipo:"dialogo",
    texto:"A ver, Andre, antes de empezar: se te va acabando el tiempo en Guate. En una semana ya andás allá y yo ya te voy a empezar a decir ex-chapina... o peor, molestarte con Trumpsito." },
  { id:"prologo_decision", fondo:"fondo_cuarto_oscuro.jpg", personajeIzquierda:"sprite_jp_broma.png", personajeDerecha:"sprite_andre_normal.png", nombre:"Andre", tipo:"decision",
    texto:"¿Qué le respondés a JP?",
    botones:[
      { textoBoton:"¡Ey, todavía soy bien chapina!", siguienteEscena:"prologo_resp1" },
      { textoBoton:"Te amo mucho, pero qué molesto sos.", siguienteEscena:"prologo_resp2" } ] },
  { id:"prologo_resp1", fondo:"fondo_cuarto_oscuro.jpg", personajeIzquierda:"sprite_jp_broma.png", personajeDerecha:"sprite_andre_normal.png", nombre:"JP", tipo:"dialogo",
    texto:"Ajá, sí, decís eso ahorita. Esperá que pasen los días y te empiecen a preguntar por las pupusas.", siguienteEscena:"prologo_fin" },
  { id:"prologo_resp2", fondo:"fondo_cuarto_oscuro.jpg", personajeIzquierda:"sprite_jp_sincero.png", personajeDerecha:"sprite_andre_risa.png", nombre:"JP", tipo:"dialogo",
    texto:"Y yo a vos, Andre. Por eso siempre vuelvo a molestarte.", siguienteEscena:"prologo_fin" },
  { id:"prologo_fin", fondo:"fondo_cuarto_oscuro.jpg", personajeIzquierda:null, personajeDerecha:"sprite_andre_normal.png", nombre:"Narrador", tipo:"dialogo",
    texto:"No hay presión ni preguntas difíciles aquí. Solo toca avanzar, reírte un rato y ver qué aparece.", siguienteEscena:"capitulo1_01" },

  // --- CAPÍTULO 1 ---
  { id:"capitulo1_01", fondo:"fondo_colegio_infancia.jpg", personajeIzquierda:"sprite_jp_nostalgico.png", personajeDerecha:"sprite_andre_normal.png", nombre:"Narrador", tipo:"dialogo",
    texto:"Desde los tres o cuatro años compartiendo colegio, toda la primaria y primero básico. En ese tiempo vos tenías novio y yo, bien tranquilo a mi manera, decidí enamorarme de alguien más." },
  { id:"capitulo1_02", fondo:"fondo_colegio_infancia.jpg", personajeIzquierda:"sprite_jp_nostalgico.png", personajeDerecha:"sprite_andre_normal.png", nombre:"JP", tipo:"dialogo",
    texto:"Qué loco pensarlo, ¿va? Tantos años viéndonos crecer. En primero básico yo juraba que ya lo tenía superado porque me había ido a enamorar a otro lado... pero la vida tiene un sentido del humor bien curioso." },
  { id:"capitulo1_decision", fondo:"fondo_colegio_infancia.jpg", personajeIzquierda:"sprite_jp_nostalgico.png", personajeDerecha:"sprite_andre_duda.png", nombre:"JP", tipo:"decision",
    texto:"¿Qué le respondés?",
    botones:[
      { textoBoton:"¿Y sí te enamoraste de verdad o solo te hiciste el fuerte?", siguienteEscena:"cap1_resp1" },
      { textoBoton:"Qué chistoso sos, JP, de verdad.", siguienteEscena:"cap1_resp2" } ] },
  { id:"cap1_resp1", fondo:"fondo_colegio_infancia.jpg", personajeIzquierda:"sprite_jp_nostalgico.png", personajeDerecha:"sprite_andre_duda.png", nombre:"JP", tipo:"dialogo",
    texto:"En su momento sí me creí el cuento, Andre. Pero con el tiempo uno se da cuenta de dónde se queda el cariño de verdad.", coleccionable:"casete_infancia", siguienteEscena:"capitulo2_01" },
  { id:"cap1_resp2", fondo:"fondo_colegio_infancia.jpg", personajeIzquierda:"sprite_jp_broma.png", personajeDerecha:"sprite_andre_risa.png", nombre:"JP", tipo:"dialogo",
    texto:"Reite, reite. Vos sabés que siempre hemos tenido esa dinámica única de conocernos de toda la vida y nunca perder el ritmo.", coleccionable:"casete_infancia", siguienteEscena:"capitulo2_01" },

  // --- CAPÍTULO 2 ---
  { id:"capitulo2_01", fondo:"fondo_pupuseria_noche.jpg", personajeIzquierda:null, personajeDerecha:"sprite_andre_normal.png", nombre:"Narrador", tipo:"dialogo",
    texto:"Hay momentos que pasan sin avisar. Como estar pidiendo pupusas tranquilamente, que de repente te den un beso en el cachete... y acercarte a dar un beso que nadie tenía planeado." },
  { id:"capitulo2_interactivo", fondo:"fondo_pupuseria_noche.jpg", personajeIzquierda:"sprite_jp_broma.png", personajeDerecha:"sprite_andre_sorpresa.png", nombre:"JP", tipo:"interactivo",
    texto:"Todavía me da risa acordarme de ese momento. Estábamos ahí con lo de las pupusas, todo normal, vos me besás el cachete y yo me acerco y te doy un beso. Tocá la escena para recordar qué pasó.",
    zonasInteractivas:[
      { areaId:"zona_pupusas", texto:"La comida oficial. Hasta pidiendo pupusas salen los mejores plot twists." },
      { areaId:"zona_beso", texto:"El inicio inocente que cambió la jugada en un segundo." },
      { areaId:"zona_acercamiento", texto:"Ahí me acerqué y te di el beso. Cero planes, pura química del momento." } ],
    siguienteEscena:"capitulo2_02" },
  { id:"capitulo2_02", fondo:"fondo_pupuseria_noche.jpg", personajeIzquierda:"sprite_jp_broma.png", personajeDerecha:"sprite_andre_risa.png", nombre:"Andre", tipo:"dialogo",
    texto:"¿Y vos qué pensaste en ese segundo?" },
  { id:"capitulo2_03", fondo:"fondo_pupuseria_noche.jpg", personajeIzquierda:"sprite_jp_sincero.png", personajeDerecha:"sprite_andre_risa.png", nombre:"JP", tipo:"dialogo",
    texto:"Pensé: 'bueno, se cayó el guion de mejores amigos'. No te voy a mentir: me gustó un montón. Y lo mejor es que los besos y los apapachos siguen pasando, y yo no quiero que eso cambie.", coleccionable:"chispa_pupuseria", siguienteEscena:"capitulo3_01" },

  // --- CAPÍTULO 3 ---
  { id:"capitulo3_01", fondo:"fondo_puente_tormenta.jpg", personajeIzquierda:"sprite_jp_serio.png", personajeDerecha:"sprite_andre_duda.png", nombre:"Narrador", tipo:"dialogo",
    texto:"No todo es color de rosa. A veces hay enredos, besos con otros, alguien que ya tiene a Anderson, otro que parece gustarle... y un mejor amigo que prefiere hablar de frente." },
  { id:"capitulo3_02", fondo:"fondo_puente_tormenta.jpg", personajeIzquierda:"sprite_jp_serio.png", personajeDerecha:"sprite_andre_duda.png", nombre:"JP", tipo:"dialogo",
    texto:"Te voy a hablar claro, tal como te dije cuando te regañé: vos tenés a Anderson, te besaste con alguien más, decís que te gusta uno... y yo ahí, besándonos y apapachándonos. ¡Tenés que ser clara con lo que querés, pendeja!" },
  { id:"capitulo3_decision", fondo:"fondo_puente_tormenta.jpg", personajeIzquierda:"sprite_jp_serio.png", personajeDerecha:"sprite_andre_duda.png", nombre:"Andre", tipo:"decision",
    texto:"¿Qué le respondés?",
    botones:[
      { textoBoton:"Es que es complicado, JP...", siguienteEscena:"cap3_resp1" },
      { textoBoton:"Ya te dije que no sé qué responderte ahorita.", siguienteEscena:"cap3_resp2" } ] },
  { id:"cap3_resp1", fondo:"fondo_puente_tormenta.jpg", personajeIzquierda:"sprite_jp_sincero.png", personajeDerecha:"sprite_andre_duda.png", nombre:"JP", tipo:"dialogo",
    texto:"Lo sé, no te digo que sea fácil. Solo te pido claridad porque te quiero y porque merecés saber qué sentís de verdad.", siguienteEscena:"capitulo3_03" },
  { id:"cap3_resp2", fondo:"fondo_puente_tormenta.jpg", personajeIzquierda:"sprite_jp_sincero.png", personajeDerecha:"sprite_andre_duda.png", nombre:"JP", tipo:"dialogo",
    texto:"Y está bien, Andre. No te estoy obligando a darme una respuesta a la fuerza hoy.", siguienteEscena:"capitulo3_03" },
  { id:"capitulo3_03", fondo:"fondo_puente_tormenta.jpg", personajeIzquierda:"sprite_jp_sincero.png", personajeDerecha:"sprite_andre_duda.png", nombre:"Narrador", tipo:"dialogo",
    texto:"JP no compite por migajas ni entra en juegos raros. Su forma de querer es otra: estar presente, tratarte bien, escucharte y demostrarte con hechos cómo se quiere sin enredos.", siguienteEscena:"capitulo3_04" },
  { id:"capitulo3_04", fondo:"fondo_puente_tormenta.jpg", personajeIzquierda:"sprite_jp_sincero.png", personajeDerecha:"sprite_andre_duda.png", nombre:"JP", tipo:"dialogo",
    texto:"Solo pensalo un segundo: yo estoy aquí, te quiero, te trato bonito, te río tus locuras y no te pongo a adivinar qué pasa. Si algún día querés algo más conmigo, que sea porque nace de vos, no por presión.", siguienteEscena:"capitulo4_01" },

  // --- CAPÍTULO 4 ---
  { id:"capitulo4_01", fondo:"fondo_cielo_turquesa_dorado.jpg", personajeIzquierda:"sprite_jp_nostalgico.png", personajeDerecha:"sprite_andre_normal.png", nombre:"Narrador", tipo:"dialogo",
    texto:"En una semana te vas a Estados Unidos. Cambia el mapa, cambia el país, pero el cariño real no cabe en una maleta." },
  { id:"capitulo4_02", fondo:"fondo_cielo_turquesa_dorado.jpg", personajeIzquierda:"sprite_jp_broma.png", personajeDerecha:"sprite_andre_risa.png", nombre:"JP", tipo:"dialogo",
    texto:"Ya casi te vas para Estados Unidos, Andre. Prometo seguirte fregando diciendo que ya no sos guatemalteca y tirándote chistes de Trumpsito cuando estés allá." },
  { id:"capitulo4_03", fondo:"fondo_cielo_turquesa_dorado.jpg", personajeIzquierda:"sprite_jp_sincero.png", personajeDerecha:"sprite_andre_normal.png", nombre:"JP", tipo:"dialogo",
    texto:"Pero hablando en serio... aunque te vayas en una semana, yo sigo aquí. Incluso cuando no esté contigo ahí cerquita, vas a tener a alguien que te quiere un montón, que te cuida y que le encantaría que te enamoraras de mí porque de verdad quiero tratarte como te merecés.", siguienteEscena:"fin_mensaje" },
  { id:"fin_mensaje", fondo:"fondo_cielo_turquesa_dorado.jpg", personajeIzquierda:null, personajeDerecha:null, nombre:"Mensaje Final", tipo:"mensaje_final",
    texto:"Este juego no es para presionarte ni para exigirte una respuesta hoy, Andre. Es solo para que te rías un rato, recuerdes lo que tenemos y sepas que, contigo, yo sí quiero las cosas bien y de corazón. Te amo mucho.", siguienteEscena:"fin_botones" },
  { id:"fin_botones", fondo:"fondo_cielo_turquesa_dorado.jpg", personajeIzquierda:null, personajeDerecha:null, nombre:"Fin", tipo:"decision",
    texto:"¿Qué querés hacer ahora?",
    botones:[
      { textoBoton:"Seguir cotorreando", siguienteEscena:"prologo_01" },
      { textoBoton:"Guardar esto antes del viaje", siguienteEscena:"fin_botones" }, // apunta a sí misma: el motor lo trata como "guardar"
      { textoBoton:"Volver a jugar", siguienteEscena:"prologo_01" } ] }
];
