// Efectos de sonido suaves (en el gancho y en los giros de la historia), debajo de la voz.
// Ningún efecto cae sobre un corte (siempre >= 0.15 s después).
import { v } from "#voz";
import { momentos as m1 } from "./video/planos/01-hook.js";
import { momentos as m2 } from "./video/planos/02-caos.js";
import { momentos as m3 } from "./video/planos/03-fabrica.js";
import { momentos as m4 } from "./video/planos/04-tienda.js";
import { momentos as m5 } from "./video/planos/05-menu.js";
import { momentos as m6 } from "./video/planos/06-rescate.js";
import { momentos as m7 } from "./video/planos/07-ladrillo.js";
import { momentos as m8 } from "./video/planos/08-cierre.js";

const e = [];
const pon = (sonido, t, o = {}) => e.push({ sonido, t, ...o });

// --- Escena 1: El hook (0.00 - 14.48)
pon("aire", 0.08, { ancla: "empieza", db: -13, vel: 0.85, que: "torre de bloques abriendo" });
pon("golpe-hondo", m1.quebrar, { db: -11, que: "la torre se agrieta en quebrar" });
pon("empujon", m1.mitad, { db: -12, vel: 1.1, que: "haz corta la mitad de las piezas" });
pon("aire", v.frase(2).inicio + 0.15, { ancla: "empieza", db: -15, vel: 0.75, que: "entra el ladrillo central" });
pon("clic", v.frase(2).t("productos"), { db: -15, que: "cajas apilándose" });
pon("golpe", m1.mata, { db: -11, que: "alerta roja en mata" });
pon("aire", m1.balanza, { ancla: "empieza", db: -14, vel: 0.9, que: "entra la balanza" });
pon("late", m1.menos, { db: -12, que: "la balanza se inclina en menos" });

// --- Escena 2a: El caos (14.48 - 24.96)
pon("aire", v.frase(4).inicio + 0.2, { ancla: "empieza", db: -14, vel: 0.95, que: "entra control de videojuegos" });
pon("pitido", m2.panico, { db: -14, que: "pánico del ladrillo" });
pon("clic", m2.ropa, { db: -15, que: "aparece ropa" });
pon("clic", m2.relojes, { db: -15, vel: 1.08, que: "aparece reloj" });
pon("clic", m2.parques, { db: -15, vel: 1.15, que: "aparece parque" });
pon("golpe", m2.munecos, { db: -12, que: "aparece muñeco raro con X" });

// --- Escena 2b: Fábrica y pérdidas (24.96 - 41.68)
pon("metal", v.frase(6).inicio + 0.25, { db: -14, vel: 0.9, que: "prensa industrial" });
pon("tic", m3.piezas13k - 0.5, { db: -16, que: "contador corriendo" });
pon("clic", m3.piezas13k + 0.2, { db: -13, que: "llega a 13,000+" });
pon("golpe", m3.sola, { db: -15, que: "piezas caen al cajón" });
pon("papel", v.frase(7).inicio + 0.4, { db: -14, que: "billetes volando" });
pon("cash", m3.fortuna, { db: -14, vel: 0.9, que: "cuesta una fortuna" });
pon("empujon", m3.desangrarse, { db: -13, vel: 0.8, que: "empieza a desangrarse" });
pon("aire", v.frase(8).inicio + 0.25, { ancla: "empieza", db: -14, vel: 0.75, que: "gráfica cayendo" });
pon("golpe-hondo", m3.deuda800 + 0.4, { db: -11, que: "golpe -$800M" });
pon("clic", m3.millonDia, { db: -13, que: "sello -$1M / DÍA" });

// --- Escena 3a: La tienda (41.68 - 48.00)
pon("aire", v.frase(9).inicio + 0.25, { ancla: "empieza", db: -15, vel: 0.7, que: "pasillo de la tienda" });
pon("clic", m4.confundian, { db: -14, que: "signos de duda" });

// --- Escena 3b: El menú y el bloqueo (48.00 - 60.48)
pon("papel", v.frase(10).inicio + 0.25, { db: -13, que: "se despliega el menú" });
pon("aire", m5.cerebro, { ancla: "empieza", db: -15, vel: 1.0, que: "entra el cerebro" });
pon("golpe", m5.bloquea, { db: -11, que: "X roja de bloqueo" });
pon("papel", m5.nada, { db: -13, vel: 1.15, que: "el menú se cierra de golpe" });
pon("aire", v.frase(11).inicio + 0.25, { ancla: "empieza", db: -15, vel: 0.8, que: "escaparate de productos" });
pon("clic", m5.especial, { db: -13, que: "signo especial" });

// --- Escena 4a: Rescate (60.48 - 73.44)
pon("aire", v.frase(12).inicio + 0.25, { ancla: "empieza", db: -14, vel: 0.8, que: "llega el nuevo CEO" });
pon("clic", m6.ceo35, { db: -14, que: "insignia 35 años" });
pon("empujon", m6.llamas - 0.1, { db: -11, vel: 0.85, que: "plataforma en llamas" });
pon("desliza", v.frase(13).inicio + 0.3, { db: -15, que: "entra catálogo" });
pon("empujon", m6.mitad, { db: -10, vel: 1.15, que: "tajo a la mitad del catálogo" });
pon("aire", m6.sobraba - 0.3, { ancla: "empieza", db: -14, vel: 1.1, que: "se barre lo que sobra" });

// --- Escena 4b: El ladrillo simple y #1 mundial (73.44 - 85.20)
pon("sube", v.frase(14).inicio + 0.25, { db: -14, vel: 0.85, que: "desciende ladrillo clásico" });
pon("late", m7.ladrillo, { db: -12, que: "brilla el ladrillo simple" });
pon("enganche", m7.starWars - 0.6, { db: -14, que: "ensamble nave de bloques" });
pon("sube", m7.starWars, { db: -13, vel: 1.05, que: "destello Star Wars" });
pon("tic", v.frase(15).inicio + 0.4, { db: -15, que: "suben columnas de bloques" });
pon("cash", m7.ganar, { db: -14, vel: 1.05, que: "vuelve a ganar dinero" });
pon("clic", m7.grande, { db: -11, que: "sello #1 MUNDIAL" });

// --- Escena 5: Parte 2 y cierre (85.20 - 98.96)
pon("aire", v.frase(16).inicio + 0.25, { ancla: "empieza", db: -14, vel: 0.8, que: "tarjeta misteriosa" });
pon("tic", m8.dias90, { db: -14, que: "cuenta regresiva 90 días" });
pon("pitido", m8.dolar, { db: -15, que: "alerta sin un dólar" });
pon("sube", m8.enemigo - 0.1, { db: -12, vel: 0.95, que: "haz del enemigo" });
pon("golpe", m8.parte2, { db: -12, que: "sello PARTE 2" });
pon("aire", v.frase(17).inicio + 0.25, { ancla: "empieza", db: -14, vel: 0.8, que: "regreso al ladrillo" });
pon("late", m8.emprender, { db: -12, que: "latido final en emprender" });

export default e;
