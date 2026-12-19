// Plano 05 — Escena 3b: El menú de 10 páginas, el cerebro bloqueado y la marca sin foco (48.00 – 60.48 s, Frases 10–11)
// Frase 10: sobre mesa cálida, menú gigante se abre en abanico de páginas; cerebro saturado se bloquea con X roja; menú cierra en «nada».
// Frase 11: escaparate confuso de mil productos que pierden color dejando un gran «?» en «especial».
import * as k from "#kit";
import { v } from "#voz";
import { vineta, veloSubtitulos, pastillaDato } from "../mundo.js";

const F10 = v.frase(10);
const F11 = v.frase(11);

export const desde = F10.inicio;        // 48.00
export const entrada = "corte";

const Tdiez = F10.t("diez");            // ~49.52
const Tcerebro = F10.t("cerebro");      // ~51.17
const Tbloquea = F10.t("bloquea");      // ~53.20
const Tnada = F10.t("nada");            // ~54.48
const Tespecial = F11.t("especial");    // ~59.28

export const momentos = {
  diez: Tdiez,
  cerebro: Tcerebro,
  bloquea: Tbloquea,
  nada: Tnada,
  especial: Tespecial,
};

// Dibuja una página del menú con líneas de platos y precios
function dibujaHojaMenu(g, x, y, w, h, ang, al, num) {
  if (al <= 0.01) return;
  g.save();
  g.translate(x, y);
  g.rotate(ang);
  g.globalAlpha *= al;

  g.save();
  g.shadowColor = "rgba(0,0,0,0.5)";
  g.shadowBlur = 18;
  g.shadowOffsetY = 8;
  k.redondo(g, -w / 2, -h / 2, w, h, 14);
  const pg = g.createLinearGradient(-w / 2, -h / 2, w / 2, h / 2);
  pg.addColorStop(0, "#fffbf0");
  pg.addColorStop(1, "#e8dcc4");
  g.fillStyle = pg;
  g.fill();
  g.restore();

  k.redondo(g, -w / 2 + 12, -h / 2 + 12, w - 24, h - 24, 8);
  g.strokeStyle = "#b48a46";
  g.lineWidth = 3;
  g.stroke();

  // Encabezado MENÚ
  g.fillStyle = "#7c2d12";
  g.font = "900 26px Figtree";
  g.textAlign = "center";
  g.fillText(`MENÚ · PÁG ${num}`, 0, -h / 2 + 48);

  // Líneas de platos saturadas
  for (let i = 0; i < 11; i++) {
    const yy = -h / 2 + 80 + i * 32;
    g.fillStyle = "rgba(60,40,25,0.68)";
    g.fillRect(-w / 2 + 28, yy, w * 0.54, 10);
    g.fillStyle = "rgba(180,83,9,0.75)";
    g.fillRect(w / 2 - 68, yy, 40, 10);
  }
  g.restore();
}

// Silueta de cerebro estilizada con sobrecarga y bloqueo
function dibujaCerebroBloqueado(g, cx, cy, uIn, uBloq, t) {
  if (uIn <= 0.01) return;
  g.save();
  g.translate(cx, cy);
  g.scale(k.mez(0.75, 1.05, uIn), k.mez(0.75, 1.05, uIn));
  g.globalAlpha *= uIn;

  // Aura detrás (azul saturado -> rojo bloqueo)
  k.brillo(g, 0, 0, 420, uBloq > 0.2 ? "255,59,48" : "96,165,250", 0.65);

  // Dos hemisferios estilizados
  g.beginPath();
  g.moveTo(0, -110);
  g.bezierCurveTo(-135, -135, -185, -10, -145, 75);
  g.bezierCurveTo(-115, 130, -25, 125, 0, 95);
  g.bezierCurveTo(25, 125, 115, 130, 145, 75);
  g.bezierCurveTo(185, -10, 135, -135, 0, -110);
  g.closePath();

  const bg = g.createRadialGradient(-30, -40, 20, 0, 0, 175);
  bg.addColorStop(0, uBloq > 0.2 ? "#fca5a5" : "#f9a8d4");
  bg.addColorStop(0.55, uBloq > 0.2 ? "#ef4444" : "#ec4899");
  bg.addColorStop(1, uBloq > 0.2 ? "#7f1d1d" : "#831843");
  g.fillStyle = bg;
  g.fill();
  g.strokeStyle = "rgba(255,255,255,0.55)";
  g.lineWidth = 4;
  g.stroke();

  // Surcos internos
  g.strokeStyle = "rgba(255,255,255,0.4)";
  g.lineWidth = 5;
  g.lineCap = "round";
  g.beginPath();
  g.moveTo(0, -102); g.lineTo(0, 88);
  g.moveTo(-95, -35); g.quadraticCurveTo(-50, -60, -28, -15);
  g.moveTo(95, -35); g.quadraticCurveTo(50, -60, 28, -15);
  g.moveTo(-95, 38); g.quadraticCurveTo(-50, 15, -26, 52);
  g.moveTo(95, 38); g.quadraticCurveTo(50, 15, 26, 52);
  g.stroke();

  // Rayos/flechas de opciones bombardeando antes del bloqueo
  if (uBloq < 0.95) {
    g.save();
    g.globalAlpha *= (1 - uBloq);
    g.strokeStyle = "#facc15";
    g.lineWidth = 5;
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2 + t * 2.5;
      const r0 = 230, r1 = 165;
      g.beginPath();
      g.moveTo(Math.cos(a) * r0, Math.sin(a) * r0);
      g.lineTo(Math.cos(a) * r1, Math.sin(a) * r1);
      g.stroke();
    }
    g.restore();
  }

  // Gran X roja de bloqueo en «bloquea»
  if (uBloq > 0.01) {
    const s = k.mez(1.35, 1, uBloq);
    g.save();
    g.scale(s, s);
    g.globalAlpha *= uBloq;
    g.strokeStyle = "#ffffff";
    g.lineWidth = 28;
    g.lineCap = "round";
    g.beginPath();
    g.moveTo(-95, -95); g.lineTo(95, 95);
    g.moveTo(95, -95); g.lineTo(-95, 95);
    g.stroke();
    g.strokeStyle = "#ff2b20";
    g.lineWidth = 18;
    g.stroke();
    g.restore();
  }
  g.restore();
}

export function dibuja(g, t) {
  const tAnim = Math.min(t, 59.84); // reposo antes del corte a Escena 4
  const uF11 = k.suave(k.tramo(t, F11.inicio - 0.18, F11.inicio + 0.38));

  // Fondo cálido de mesa de restaurante (F10) pasando a escaparate oscuro neutro (F11)
  g.save();
  g.setTransform(1, 0, 0, 1, 0, 0);
  const bg = g.createLinearGradient(0, 0, 0, 1920);
  bg.addColorStop(0, `rgb(${k.mezRgb("38,22,12", "11,16,29", uF11)})`);
  bg.addColorStop(0.55, `rgb(${k.mezRgb("63,36,20", "20,28,46", uF11)})`);
  bg.addColorStop(1, "#090b12");
  g.fillStyle = bg;
  g.fillRect(0, 0, 1080, 1920);

  // Luz cálida de lámpara de restaurante en F10
  if (uF11 < 0.99) {
    const lg = g.createRadialGradient(540, 920, 60, 540, 960, 880);
    lg.addColorStop(0, `rgba(255,205,130,${0.32 * (1 - uF11)})`);
    lg.addColorStop(1, "rgba(0,0,0,0)");
    g.fillStyle = lg;
    g.fillRect(0, 0, 1080, 1920);
  }
  g.restore();

  // ---------------------------------------------------------------- FASE 10: Menú de 10 páginas + Cerebro bloqueado
  if (uF11 < 0.995) {
    const al10 = 1 - uF11;
    const uAbre = k.entra(k.tramo(t, F10.inicio, Tdiez + 0.65));
    const uCer = k.entra(k.tramo(t, Tcerebro - 0.1, Tcerebro + 0.45));
    const uBloq = k.entra(k.tramo(t, Tbloquea - 0.08, Tbloquea + 0.35));
    const uCierra = k.entra(k.tramo(t, Tnada - 0.12, Tnada + 0.35));

    // Abanico de 7 páginas visibles representando las 10 páginas (se cierran en «nada»)
    const abierto = uAbre * (1 - uCierra);
    const nHojas = 7;
    g.save();
    g.globalAlpha *= al10;
    for (let i = 0; i < nHojas; i++) {
      const f = (i / (nHojas - 1)) * 2 - 1; // -1 .. 1
      const ox = f * 260 * abierto;
      const oy = Math.abs(f) * 45 * abierto + (uCer * 130);
      const ang = f * 0.34 * abierto;
      dibujaHojaMenu(g, 540 + ox, 1050 + oy, 320, 455, ang, al10 * k.mez(1, 0.35, uCer), i + 4);
    }

    // Cerebro saturado arriba del menú
    dibujaCerebroBloqueado(g, 540, 875, uCer * al10, uBloq, t);

    if (uBloq > 0.05) {
      pastillaDato(g, 540, 1290, "BLOQUEADO", {
        color: "#ffffff",
        acento: "#ff3b30",
        al: al10 * uBloq,
        tam: 54,
        sc: k.mez(0.85, 1, uBloq),
      });
    }
    g.restore();
  }

  // ---------------------------------------------------------------- FASE 11: Escaparate confuso -> «?» en «especial»
  if (uF11 > 0.005) {
    const uEsp = k.entra(k.tramo(tAnim, Tespecial - 0.45, Tespecial + 0.35));
    const cx = 540, cy = 990;

    g.save();
    g.globalAlpha *= uF11;

    // 6 tarjetas de productos distintos orbitando y volviéndose grises/borrosas
    const items = ["ROPA", "RELOJ", "PARQUE", "CINE", "JUEGOS", "MUÑECOS"];
    const cols = ["#3898ff", "#facc15", "#22c55e", "#c084fc", "#fb923c", "#f43f5e"];
    for (let i = 0; i < items.length; i++) {
      const a = (i / items.length) * Math.PI * 2 + (tAnim - F11.inicio) * 0.42;
      const r = k.mez(285, 320, uEsp);
      const ix = cx + Math.cos(a) * r;
      const iy = cy + Math.sin(a) * r * 0.82;
      const alIt = uF11 * k.mez(0.95, 0.25, uEsp);
      g.save();
      g.translate(ix, iy);
      g.globalAlpha *= alIt;
      k.redondo(g, -92, -40, 184, 80, 16);
      g.fillStyle = "rgba(20,26,42,0.9)";
      g.fill();
      g.strokeStyle = uEsp > 0.5 ? "#64748b" : cols[i];
      g.lineWidth = 4;
      g.stroke();
      g.font = "800 28px Figtree";
      g.fillStyle = uEsp > 0.5 ? "#94a3b8" : "#ffffff";
      g.textAlign = "center";
      g.textBaseline = "middle";
      g.fillText(items[i], 0, 2);
      g.restore();
    }

    // Círculo central con gran «?» en «especial»
    k.brillo(g, cx, cy, 380, "250,204,21", 0.35 + 0.4 * uEsp);
    g.beginPath();
    g.arc(cx, cy, 138, 0, Math.PI * 2);
    g.fillStyle = "rgba(12,16,28,0.92)";
    g.fill();
    g.strokeStyle = uEsp > 0.2 ? "#facc15" : "rgba(255,255,255,0.35)";
    g.lineWidth = 6;
    g.stroke();

    g.font = `900 ${Math.round(k.mez(120, 175, uEsp))}px Figtree`;
    g.fillStyle = "#facc15";
    g.textAlign = "center";
    g.textBaseline = "middle";
    g.fillText("?", cx, cy + 8);
    g.restore();
  }

  veloSubtitulos(g, 0.58);
  vineta(g, 0.52);
}
