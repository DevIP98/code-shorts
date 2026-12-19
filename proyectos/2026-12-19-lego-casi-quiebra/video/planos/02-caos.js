// Plano 02 — Escena 2a: El pánico por los videojuegos y el catálogo descontrolado (14.48 – 24.96 s, Frases 4–5)
// Frase 4: control de videojuegos gigante disparando ondas neón hacia el ladrillo rojo en «pánico».
// Frase 5: 4 objetos grandes llegan y se quedan (ropa, reloj, parque de diversiones, muñeco raro) tapando el ladrillo.
import * as k from "#kit";
import { v } from "#voz";
import { COLORES, fondoSerie, vineta, veloSubtitulos, ladrillo2D, polvo } from "../mundo.js";

const F4 = v.frase(4);
const F5 = v.frase(5);

export const desde = F4.inicio;       // 14.48
export const entrada = "corte";

const Tvideo = F4.t("videojuegos");   // ~15.08
const Tpanico = F4.t("panico");       // ~16.56
const Ttodo = F4.t("todo");           // ~18.08
const Tropa = F5.t("ropa");           // ~19.36
const Trelojes = F5.t("relojes");     // ~19.88
const Tparques = F5.t("parques");     // ~20.72
const Tmunecos = F5.t("munecos");     // ~22.40

export const momentos = {
  video: Tvideo,
  panico: Tpanico,
  ropa: Tropa,
  relojes: Trelojes,
  parques: Tparques,
  munecos: Tmunecos,
};

// Control de videojuegos estilizado y detallado
function dibujaControl(g, cx, cy, sc, t, al) {
  if (al <= 0.005) return;
  g.save();
  g.translate(cx, cy);
  g.scale(sc, sc);
  g.globalAlpha *= al;

  // Aura neón detrás
  k.brillo(g, 0, 0, 420, "120,80,255", 0.55);

  // Cuerpo del control con empuñaduras
  g.save();
  g.shadowColor = "rgba(0,0,0,0.65)";
  g.shadowBlur = 28;
  g.shadowOffsetY = 14;
  g.beginPath();
  g.moveTo(-140, -90);
  g.lineTo(140, -90);
  g.quadraticCurveTo(215, -90, 235, -15);
  g.quadraticCurveTo(260, 105, 195, 145);
  g.quadraticCurveTo(145, 168, 105, 92);
  g.lineTo(75, 58);
  g.lineTo(-75, 58);
  g.lineTo(-105, 92);
  g.quadraticCurveTo(-145, 168, -195, 145);
  g.quadraticCurveTo(-260, 105, -235, -15);
  g.quadraticCurveTo(-215, -90, -140, -90);
  g.closePath();
  const cg = g.createLinearGradient(-220, -90, 220, 150);
  cg.addColorStop(0, "#3d4660");
  cg.addColorStop(0.45, "#252b3d");
  cg.addColorStop(1, "#141824");
  g.fillStyle = cg;
  g.fill();
  g.restore();

  g.strokeStyle = "rgba(150,180,255,0.45)";
  g.lineWidth = 4;
  g.stroke();

  // Cruceta izquierda
  g.fillStyle = "#0e121c";
  k.redondo(g, -168, -22, 76, 26, 6); g.fill();
  k.redondo(g, -143, -47, 26, 76, 6); g.fill();
  g.strokeStyle = "rgba(255,255,255,0.2)"; g.lineWidth = 2; g.stroke();

  // Botones de colores derecha
  const botones = [
    [130, -40, "#38bdf8"], [168, -6, "#ff4b40"],
    [130, 28, "#22c55e"], [92, -6, "#facc15"],
  ];
  for (const [bx, by, col] of botones) {
    g.beginPath(); g.arc(bx, by, 17, 0, Math.PI * 2);
    g.fillStyle = col; g.fill();
    g.fillStyle = "rgba(255,255,255,0.45)";
    g.beginPath(); g.arc(bx - 5, by - 5, 5, 0, Math.PI * 2); g.fill();
  }

  // Joysticks centrales
  for (const jx of [-52, 52]) {
    g.beginPath(); g.arc(jx, 18, 28, 0, Math.PI * 2);
    g.fillStyle = "#181d2c"; g.fill();
    g.strokeStyle = "rgba(140,170,255,0.35)"; g.lineWidth = 3; g.stroke();
    g.beginPath(); g.arc(jx + Math.sin(t * 7) * 4, 18, 16, 0, Math.PI * 2);
    g.fillStyle = "#323b54"; g.fill();
  }

  // Barra LED central cian
  g.fillStyle = "#38bdf8";
  k.redondo(g, -34, -68, 68, 10, 5); g.fill();
  g.restore();
}

// 1. Camiseta (ropa)
function dibujaCamiseta(g, cx, cy, sc, al) {
  if (al <= 0.005) return;
  g.save(); g.translate(cx, cy); g.scale(sc, sc); g.globalAlpha *= al;
  g.save();
  g.shadowColor = "rgba(0,0,0,0.55)"; g.shadowBlur = 24; g.shadowOffsetY = 10;
  g.beginPath();
  g.moveTo(-48, -100);
  g.quadraticCurveTo(0, -72, 48, -100);
  g.lineTo(132, -55);
  g.lineTo(106, 12);
  g.lineTo(74, -4);
  g.lineTo(74, 112);
  g.lineTo(-74, 112);
  g.lineTo(-74, -4);
  g.lineTo(-106, 12);
  g.lineTo(-132, -55);
  g.closePath();
  const bg = g.createLinearGradient(-110, -100, 110, 112);
  bg.addColorStop(0, "#3898ff"); bg.addColorStop(0.6, "#1b64cc"); bg.addColorStop(1, "#113e85");
  g.fillStyle = bg; g.fill();
  g.restore();
  g.strokeStyle = "rgba(255,255,255,0.35)"; g.lineWidth = 3; g.stroke();
  // Franja amarilla en el pecho
  g.fillStyle = "#facc15";
  g.fillRect(-72, -16, 144, 24);
  g.restore();
}

// 2. Reloj de pulsera
function dibujaReloj(g, cx, cy, sc, t, al) {
  if (al <= 0.005) return;
  g.save(); g.translate(cx, cy); g.scale(sc, sc); g.globalAlpha *= al;
  // Correa
  g.fillStyle = "#d99b16";
  k.redondo(g, -34, -125, 68, 250, 14); g.fill();
  g.strokeStyle = "rgba(0,0,0,0.35)"; g.lineWidth = 3; g.stroke();
  // Caja metálica
  g.save(); g.shadowColor = "rgba(0,0,0,0.6)"; g.shadowBlur = 22;
  g.beginPath(); g.arc(0, 0, 74, 0, Math.PI * 2);
  const mg = g.createLinearGradient(-74, -74, 74, 74);
  mg.addColorStop(0, "#eef2f8"); mg.addColorStop(0.5, "#94a3b8"); mg.addColorStop(1, "#475569");
  g.fillStyle = mg; g.fill();
  g.restore();
  // Esfera
  g.beginPath(); g.arc(0, 0, 58, 0, Math.PI * 2);
  g.fillStyle = "#0f172a"; g.fill();
  // Marcas y manecillas
  g.strokeStyle = "#facc15"; g.lineWidth = 4; g.lineCap = "round";
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    g.beginPath(); g.moveTo(Math.cos(a) * 44, Math.sin(a) * 44); g.lineTo(Math.cos(a) * 52, Math.sin(a) * 52); g.stroke();
  }
  const aMin = t * 2.2, aHr = t * 0.4;
  g.strokeStyle = "#ffffff"; g.lineWidth = 5;
  g.beginPath(); g.moveTo(0, 0); g.lineTo(Math.cos(aMin) * 40, Math.sin(aMin) * 40); g.stroke();
  g.strokeStyle = "#ff4b40"; g.lineWidth = 6;
  g.beginPath(); g.moveTo(0, 0); g.lineTo(Math.cos(aHr) * 28, Math.sin(aHr) * 28); g.stroke();
  g.beginPath(); g.arc(0, 0, 6, 0, Math.PI * 2); g.fillStyle = "#ffffff"; g.fill();
  g.restore();
}

// 3. Rueda de la fortuna (parques de diversiones)
function dibujaParque(g, cx, cy, sc, t, al) {
  if (al <= 0.005) return;
  g.save(); g.translate(cx, cy); g.scale(sc, sc); g.globalAlpha *= al;
  // Base A-frame
  g.strokeStyle = "#94a3b8"; g.lineWidth = 10; g.lineCap = "round";
  g.beginPath(); g.moveTo(-64, 118); g.lineTo(0, -6); g.lineTo(64, 118); g.stroke();
  g.fillStyle = "#475569"; k.redondo(g, -82, 110, 164, 18, 6); g.fill();
  // Rueda giratoria
  const R = 88;
  g.strokeStyle = "#e2e8f0"; g.lineWidth = 6;
  g.beginPath(); g.arc(0, -6, R, 0, Math.PI * 2); g.stroke();
  g.beginPath(); g.arc(0, -6, R * 0.65, 0, Math.PI * 2); g.stroke();
  const cols = ["#ff4b40", "#facc15", "#38bdf8", "#22c55e", "#c084fc", "#fb923c"];
  for (let i = 0; i < 8; i++) {
    const a = t * 0.65 + (i / 8) * Math.PI * 2;
    const gx = Math.cos(a) * R, gy = -6 + Math.sin(a) * R;
    g.strokeStyle = "rgba(226,232,240,0.65)"; g.lineWidth = 3;
    g.beginPath(); g.moveTo(0, -6); g.lineTo(gx, gy); g.stroke();
    g.fillStyle = cols[i % cols.length];
    k.redondo(g, gx - 14, gy - 8, 28, 22, 7); g.fill();
    g.strokeStyle = "rgba(255,255,255,0.45)"; g.lineWidth = 2; g.stroke();
  }
  g.beginPath(); g.arc(0, -6, 14, 0, Math.PI * 2); g.fillStyle = "#facc15"; g.fill();
  g.restore();
}

// 4. Muñeco raro (figura de acción desproporcionada que no parece LEGO)
function dibujaMunecoRaro(g, cx, cy, sc, t, al) {
  if (al <= 0.005) return;
  g.save(); g.translate(cx, cy); g.scale(sc, sc); g.globalAlpha *= al;
  const bot = Math.sin(t * 4) * 4;
  // Aura morada rara
  k.brillo(g, 0, 0, 260, "180,80,255", 0.45);
  // Cuerpo musculoso/raro curvo
  const cg = g.createLinearGradient(-80, -110, 80, 110);
  cg.addColorStop(0, "#a855f7"); cg.addColorStop(0.5, "#6b21a8"); cg.addColorStop(1, "#3b0764");
  g.fillStyle = cg;
  // Brazos largos raros
  g.lineWidth = 22; g.lineCap = "round"; g.strokeStyle = "#7e22ce";
  g.beginPath(); g.moveTo(-42, -20 + bot); g.quadraticCurveTo(-110, 10, -95, 76 + bot); g.stroke();
  g.beginPath(); g.moveTo(42, -20 + bot); g.quadraticCurveTo(110, 10, 95, 76 + bot); g.stroke();
  // Torso ovalado + piernas
  g.beginPath(); g.ellipse(0, 12 + bot, 56, 68, 0, 0, Math.PI * 2); g.fill();
  g.strokeStyle = "rgba(255,255,255,0.3)"; g.lineWidth = 3; g.stroke();
  // Cabeza picuda rara
  g.beginPath();
  g.moveTo(0, -125 + bot);
  g.quadraticCurveTo(54, -96 + bot, 44, -46 + bot);
  g.quadraticCurveTo(0, -32 + bot, -44, -46 + bot);
  g.quadraticCurveTo(-54, -96 + bot, 0, -125 + bot);
  g.closePath();
  g.fillStyle = "#c084fc"; g.fill();
  // Ojos verdes brillantes
  for (const ex of [-16, 16]) {
    g.beginPath(); g.ellipse(ex, -78 + bot, 10, 6, ex < 0 ? 0.25 : -0.25, 0, Math.PI * 2);
    g.fillStyle = "#4ade80"; g.fill();
  }
  // X roja de «no parece LEGO»
  g.strokeStyle = "rgba(255,59,48,0.85)"; g.lineWidth = 10; g.lineCap = "round";
  g.beginPath(); g.moveTo(-95, -105); g.lineTo(95, 105); g.moveTo(95, -105); g.lineTo(-95, 105); g.stroke();
  g.restore();
}

export function dibuja(g, t) {
  const uF5 = k.suave(k.tramo(t, F5.inicio - 0.15, F5.inicio + 0.35));
  const uPanico = k.suave(k.tramo(t, Tpanico - 0.1, Tpanico + 0.35));
  const reposa = k.tramo(t, 24.45, 24.65);

  fondoSerie(g, t, {
    tinte: uF5 > 0.3 ? "66,46,118" : "46,42,124",
    rojo: uPanico * (1 - uF5) * 0.7,
    rejilla: 0.06,
  });
  polvo(g, t, "180,190,255", 0.75 * (1 - reposa * 0.5));

  // ---------------------------------------------------------------- FASE 4: Control de videojuegos vs Ladrillo LEGO
  if (uF5 < 0.995) {
    const al4 = 1 - uF5;
    const uCtrl = k.entra(k.tramo(t, F4.inicio, Tvideo + 0.35));
    const ctrlX = k.mez(-260, 320, uCtrl);
    const ctrlY = 920 + Math.sin(t * 3.5) * 10;

    // Ondas eléctricas del control hacia el ladrillo
    const uOnda = k.tramo(t, Tvideo + 0.1, Tpanico + 1.4);
    if (uOnda > 0.01) {
      g.save();
      g.globalCompositeOperation = "lighter";
      g.globalAlpha *= al4 * Math.min(1, uOnda * 3);
      for (let i = 0; i < 4; i++) {
        const prog = ((t * 1.6 + i * 0.25) % 1);
        const r = 120 + prog * 360;
        g.strokeStyle = `rgba(120,180,255,${(1 - prog) * 0.75})`;
        g.lineWidth = 6 * (1 - prog * 0.5);
        g.beginPath();
        g.arc(ctrlX + 120, ctrlY, r, -0.55, 0.55);
        g.stroke();
      }
      g.restore();
    }

    dibujaControl(g, ctrlX, ctrlY, 1.02, t, al4);

    // Ladrillo rojo a la derecha temblando en «pánico»
    const temblor = uPanico * (1 - uF5) * Math.sin(t * 48) * 14;
    const lx = 785 + temblor;
    const ly = 1040 + Math.cos(t * 42) * uPanico * 9;
    if (uPanico > 0.05) {
      k.brillo(g, lx, ly, 320, "255,59,48", 0.55 * uPanico * al4);
    }
    ladrillo2D(g, lx, ly, 230, 98, COLORES.rojo, { ang: -0.06 + temblor * 0.008, al: al4, tacos: 4, brillo: 0.38 });

    // En «todo», líneas de expansión salen del ladrillo
    const uTodo = k.entra(k.tramo(t, Ttodo - 0.12, Ttodo + 0.35));
    if (uTodo > 0.01) {
      g.save();
      g.globalCompositeOperation = "lighter";
      g.globalAlpha *= al4 * uTodo;
      g.strokeStyle = "rgba(255,210,90,0.8)";
      g.lineWidth = 6;
      for (let i = 0; i < 8; i++) {
        const a = (i / 8) * Math.PI * 2;
        g.beginPath();
        g.moveTo(lx + Math.cos(a) * 110, ly + Math.sin(a) * 110);
        g.lineTo(lx + Math.cos(a) * (110 + 180 * uTodo), ly + Math.sin(a) * (110 + 180 * uTodo));
        g.stroke();
      }
      g.restore();
    }
  }

  // ---------------------------------------------------------------- FASE 5: Los 4 objetos tapan al pequeño ladrillo
  if (uF5 > 0.005) {
    const tAnim = Math.min(t, 24.48); // reposo limpio al final
    const uRopa = k.entra(k.tramo(t, Tropa - 0.08, Tropa + 0.38));
    const uReloj = k.entra(k.tramo(t, Trelojes - 0.08, Trelojes + 0.38));
    const uParque = k.entra(k.tramo(t, Tparques - 0.08, Tparques + 0.38));
    const uMuneco = k.entra(k.tramo(t, Tmunecos - 0.08, Tmunecos + 0.42));

    // El ladrillo LEGO en el centro se va achicando y oscureciendo conforme llegan los 4 extras
    const encoge = k.suave(k.tramo(t, Tropa, Tmunecos + 0.3));
    const lw = k.mez(240, 120, encoge);
    ladrillo2D(g, 540, 1020, lw, lw * 0.43, COLORES.rojo, { al: uF5 * k.mez(1, 0.35, uMuneco), tacos: 4 });

    // Cuadrante 1 (arriba izq): Camiseta
    dibujaCamiseta(g, k.mez(160, 290, uRopa), k.mez(680, 770, uRopa), 1.15 * k.mez(0.7, 1, uRopa), uF5 * uRopa);
    // Cuadrante 2 (arriba der): Reloj
    dibujaReloj(g, k.mez(920, 790, uReloj), k.mez(680, 770, uReloj), 1.12 * k.mez(0.7, 1, uReloj), tAnim, uF5 * uReloj);
    // Cuadrante 3 (abajo izq): Parque de diversiones
    dibujaParque(g, k.mez(160, 290, uParque), k.mez(1360, 1240, uParque), 1.12 * k.mez(0.7, 1, uParque), tAnim, uF5 * uParque);
    // Cuadrante 4 (abajo der, grande y dominante): Muñeco raro
    dibujaMunecoRaro(g, k.mez(920, 780, uMuneco), k.mez(1360, 1230, uMuneco), 1.18 * k.mez(0.7, 1, uMuneco), tAnim, uF5 * uMuneco);
  }

  veloSubtitulos(g, 0.55);
  vineta(g, 0.52);
}
