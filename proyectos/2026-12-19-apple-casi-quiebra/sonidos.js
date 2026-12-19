// Efectos de sonido suaves para la Parte 2 (Apple), debajo de la voz y nunca sobre un corte.
import { v } from "#voz";
import { momentos as m1 } from "./video/planos/01-hook.js";
import { momentos as m2 } from "./video/planos/02-caos.js";
import { momentos as m3 } from "./video/planos/03-escenario.js";
import { momentos as m4 } from "./video/planos/04-pacto.js";
import { momentos as m5 } from "./video/planos/05-cuadricula.js";
import { momentos as m6 } from "./video/planos/06-imac.js";
import { momentos as m7 } from "./video/planos/07-cierre.js";

const e = [];
const pon = (sonido, t, o = {}) => e.push({ sonido, t, ...o });

// --- Escena 1: El hook (0.00 - 15.04)
pon("aire", 0.08, { ancla: "empieza", db: -14, vel: 0.85, que: "reloj 90 días entrando" });
pon("tic", m1.dias90 + 0.2, { db: -14, que: "llega a 90 días" });
pon("pitido", m1.dolar, { db: -15, que: "barra en rojo crítico" });
pon("sube", m1.enemigo, { db: -12, vel: 0.95, que: "irrumpe haz de Microsoft" });
pon("clic", m1.microsoft, { db: -12, que: "sello rescate Microsoft" });
pon("aire", v.frase(2).inicio + 0.2, { ancla: "empieza", db: -14, vel: 0.85, que: "entra iPhone" });
pon("golpe", m1.desaparecer, { db: -11, que: "glitch desaparecer" });
pon("aire", v.frase(3).inicio + 0.2, { ancla: "empieza", db: -14, vel: 0.9, que: "escudos rivales" });
pon("late", m1.salvarle, { db: -12, que: "puente de rescate" });

// --- Escena 2: El caos (15.04 - 26.20)
pon("golpe-hondo", m2.milMillones, { db: -12, que: "pérdida -$1,000M/año" });
pon("tic", m2.computadoras, { db: -15, que: "aparecen computadoras beige" });
pon("clic", m2.imposibles, { db: -14, que: "nombres imposibles" });
pon("aire", v.frase(5).inicio + 0.2, { ancla: "empieza", db: -15, vel: 0.8, que: "entra tienda" });
pon("clic", m2.recomendarle, { db: -13, que: "signos de duda" });

// --- Escena 3a: Escenario (26.20 - 43.36)
pon("aire", v.frase(6).inicio + 0.25, { ancla: "empieza", db: -14, vel: 0.8, que: "sube Steve Jobs" });
pon("empujon", m3.bomba, { db: -11, vel: 0.9, que: "bomba en pantalla" });
pon("clic", m3.bill, { db: -13, que: "aparece Bill Gates" });
pon("cash", m3.inv150, { db: -12, vel: 1.0, que: "inversión +$150 millones" });
pon("golpe", m3.abuchear, { db: -12, que: "abucheos del público" });
pon("sube", m3.dos - 0.3, { db: -13, vel: 1.05, que: "ganaban los dos" });

// --- Escena 3b: El pacto (43.36 - 53.76)
pon("sube", m4.oxigeno, { db: -13, vel: 0.9, que: "barra de oxígeno" });
pon("clic", m4.office, { db: -13, que: "tarjeta Microsoft Office" });
pon("clic", m4.cinco, { db: -14, vel: 1.1, que: "asegurado 5 años" });
pon("madera", m4.monopolio, { db: -11, que: "mazo antimonopolio frenado" });

// --- Escena 4a: Cuadrícula 2x2 (53.76 - 70.96)
pon("aire", v.frase(11).inicio + 0.25, { ancla: "empieza", db: -14, vel: 0.85, que: "muro de productos" });
pon("clic", m5.simplicidad, { db: -13, que: "simplicidad radical" });
pon("empujon", m5.corte70, { db: -11, vel: 1.1, que: "elimina 70% de productos" });
pon("desliza", m5.cuatro - 0.2, { db: -13, que: "se dibuja cuadrícula 2x2" });
pon("clic", m5.consumo, { db: -15, que: "ilumina consumo" });
pon("clic", m5.profesional, { db: -15, vel: 1.08, que: "ilumina profesional" });
pon("clic", m5.escritorio, { db: -15, vel: 1.14, que: "ilumina escritorio" });
pon("clic", m5.portatil, { db: -15, vel: 1.2, que: "ilumina portátil" });
pon("late", m5.nada, { db: -12, que: "solo 4 opciones" });

// --- Escena 4b: iMac y ganancias (70.96 - 78.88)
pon("clic", m6.confia, { db: -13, que: "check verde confianza" });
pon("sube", m6.imac, { db: -13, vel: 0.95, que: "entra iMac" });
pon("clic", m6.colores, { db: -14, vel: 1.1, que: "iMac de colores" });
pon("cash", m6.ganancias, { db: -12, vel: 1.05, que: "Apple vuelve a ganancias" });

// --- Escena 5: Parte 3 y cierre (78.88 - 91.92)
pon("aire", v.frase(15).inicio + 0.25, { ancla: "empieza", db: -14, vel: 0.85, que: "entra pantalla TV" });
pon("clic", m7.pizzeria, { db: -14, que: "aparece pizza" });
pon("golpe", m7.carton, { db: -11, que: "sello sabía a cartón" });
pon("golpe", m7.parte3, { db: -12, que: "sello PARTE 3" });
pon("aire", v.frase(16).inicio + 0.25, { ancla: "empieza", db: -14, vel: 0.8, que: "vuelve iMac y manzana" });
pon("late", m7.emprender, { db: -12, que: "latido final" });

export default e;
