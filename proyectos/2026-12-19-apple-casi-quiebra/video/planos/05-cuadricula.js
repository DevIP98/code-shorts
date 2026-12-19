// Plano 05 — Escena 4a: Simplicidad radical, recorte del 70% y la cuadrícula 2x2 (53.76 – 70.96 s, Frases 11–13)
import * as k from "#kit";
import { v } from "#voz";
import { fondoSerie, vineta, veloSubtitulos, pastillaDato, polvo, pcBeige } from "../mundo.js";

const F11 = v.frase(11);
const F12 = v.frase(12);
const F13 = v.frase(13);

export const desde = F11.inicio;       // 53.76
export const entrada = "corte";

const Tsimp = F11.t("simplicidad");    // ~58.16
const T70 = F12.t("por") - 0.45;       // ~60.83 («70 por ciento»)
const Tcuatro = F12.t("cuatro");       // ~64.32
const Tcons = F13.t("consumo");        // ~66.24
const Tprof = F13.t("profesional");    // ~66.96
const Tescr = F13.t("escritorio");     // ~68.04
const Tport = F13.t("portatil");       // ~68.88
const Tnada = F13.t("nada");           // ~69.92

export const momentos = {
  simplicidad: Tsimp,
  corte70: T70,
  cuatro: Tcuatro,
  consumo: Tcons,
  profesional: Tprof,
  escritorio: Tescr,
  portatil: Tport,
  nada: Tnada,
};

// Dibuja icono limpio de escritorio o portátil dentro de la cuadrícula 2x2
function dibujaIconoMac(g, cx, cy, esPortatil, esPro, al) {
  if (al <= 0.01) return;
  g.save();
  g.translate(cx, cy);
  g.globalAlpha *= al;
  const col = esPro ? "#38bdf8" : "#4ade80";
  if (!esPortatil) {
    // Monitor de escritorio elegante
    k.redondo(g, -64, -52, 128, 86, 12);
    g.fillStyle = "rgba(15,23,42,0.9)"; g.fill();
    g.strokeStyle = col; g.lineWidth = 4; g.stroke();
    g.fillStyle = col;
    g.fillRect(-14, 34, 28, 18);
    k.redondo(g, -42, 50, 84, 10, 5); g.fill();
  } else {
    // Portátil elegante
    k.redondo(g, -58, -46, 116, 76, 10);
    g.fillStyle = "rgba(15,23,42,0.9)"; g.fill();
    g.strokeStyle = col; g.lineWidth = 4; g.stroke();
    k.redondo(g, -78, 32, 156, 14, 6);
    g.fillStyle = col; g.fill();
  }
  g.restore();
}

export function dibuja(g, t) {
  const tAnim = Math.min(t, 70.65); // reposo antes del corte a 06-imac
  const uSimp = k.entra(k.tramo(t, Tsimp - 0.35, Tsimp + 0.45));
  const u70 = k.entra(k.tramo(t, T70 - 0.12, T70 + 0.65));
  const uPiz = k.suave(k.tramo(t, Tcuatro - 1.1, Tcuatro + 0.15));
  const uLineas = k.entra(k.tramo(t, Tcuatro - 0.55, Tcuatro + 0.4));

  fondoSerie(g, t, {
    tinte: k.mezRgb("42,48,86", "28,68,128", uPiz),
    rojo: u70 * (1 - uPiz) * 0.55,
    verde: uPiz * 0.35,
    rejilla: 0.06,
  });
  polvo(g, tAnim, "180,220,255", 0.72);

  // ---------------------------------------------------------------- FASE 11-12a: Muro de 16 PCs -> 70% tachadas y borradas
  if (uPiz < 0.995) {
    const alMuro = 1 - uPiz;
    g.save();
    g.globalAlpha *= alMuro;
    for (let i = 0; i < 16; i++) {
      const fila = Math.floor(i / 4), col = i % 4;
      const seBorra = i >= 4; // 12 de 16 = 75% (~70%) eliminadas
      let x = 195 + col * 230;
      let y = 680 + fila * 195;
      let al = alMuro;
      if (seBorra && u70 > 0.01) {
        y += u70 * 240;
        al *= 1 - u70 * 0.85;
      }
      pcBeige(g, x, y, 0.72, { al, tachada: seBorra ? u70 : 0 });
    }

    if (uSimp > 0.01 && u70 < 0.5) {
      pastillaDato(g, 540, 1345, "SIMPLICIDAD RADICAL", {
        color: "#ffffff", acento: "#38bdf8", al: alMuro * uSimp * (1 - u70 * 2), tam: 48,
      });
    }
    if (u70 > 0.05) {
      pastillaDato(g, 540, 1345, "-70% DE PRODUCTOS", {
        color: "#ffffff", acento: "#ff3b30", al: alMuro * u70, tam: 50,
      });
    }
    g.restore();
  }

  // ---------------------------------------------------------------- FASE 12b-13: La famosa pizarra 2x2 de Steve Jobs
  if (uPiz > 0.005) {
    g.save();
    g.globalAlpha *= uPiz;

    const bx = 110, by = 665, bw = 860, bh = 580;
    // Marco de pizarra elegante oscura-luminosa
    g.save();
    g.shadowColor = "rgba(0,0,0,0.65)"; g.shadowBlur = 36; g.shadowOffsetY = 14;
    k.redondo(g, bx, by, bw, bh, 28);
    const pg = g.createLinearGradient(bx, by, bx + bw, by + bh);
    pg.addColorStop(0, "#131c30"); pg.addColorStop(1, "#0a101e");
    g.fillStyle = pg; g.fill();
    g.restore();
    k.redondo(g, bx, by, bw, bh, 28);
    g.strokeStyle = "rgba(255,255,255,0.35)"; g.lineWidth = 4; g.stroke();

    // Cruz central dibujándose en vivo en «cuatro»
    const cx = bx + bw * 0.56, cy = by + bh * 0.54;
    g.strokeStyle = "rgba(255,255,255,0.75)";
    g.lineWidth = 6;
    g.lineCap = "round";
    g.beginPath();
    g.moveTo(cx, by + 90);
    g.lineTo(cx, k.mez(by + 90, by + bh - 28, uLineas));
    g.moveTo(bx + 150, cy);
    g.lineTo(k.mez(bx + 150, bx + bw - 28, uLineas), cy);
    g.stroke();

    // Encabezados que se iluminan con la voz en Frase 13
    const uCons = k.entra(k.tramo(tAnim, Tcons - 0.12, Tcons + 0.35));
    const uProf = k.entra(k.tramo(tAnim, Tprof - 0.12, Tprof + 0.35));
    const uEscr = k.entra(k.tramo(tAnim, Tescr - 0.12, Tescr + 0.35));
    const uPort = k.entra(k.tramo(tAnim, Tport - 0.12, Tport + 0.35));
    const uNada = k.entra(k.tramo(tAnim, Tnada - 0.12, Tnada + 0.35));

    g.textAlign = "center"; g.textBaseline = "middle";
    g.font = "900 32px Figtree";
    g.fillStyle = uCons > 0.1 ? "#4ade80" : "rgba(255,255,255,0.3)";
    g.fillText("CONSUMO", bx + 315, by + 56);

    g.fillStyle = uProf > 0.1 ? "#38bdf8" : "rgba(255,255,255,0.3)";
    g.fillText("PROFESIONAL", bx + 665, by + 56);

    g.font = "900 26px Figtree";
    g.fillStyle = uEscr > 0.1 ? "#ffffff" : "rgba(255,255,255,0.3)";
    g.fillText("ESCRITORIO", bx + 95, by + 205);

    g.fillStyle = uPort > 0.1 ? "#ffffff" : "rgba(255,255,255,0.3)";
    g.fillText("PORTÁTIL", bx + 95, by + 445);

    // 4 iconos limpios dentro de cada cuadrante
    dibujaIconoMac(g, bx + 315, by + 205, false, false, uPiz * Math.max(0.25, uCons, uEscr));
    dibujaIconoMac(g, bx + 665, by + 205, false, true, uPiz * Math.max(0.25, uProf, uEscr));
    dibujaIconoMac(g, bx + 315, by + 445, true, false, uPiz * Math.max(0.25, uCons, uPort));
    dibujaIconoMac(g, bx + 665, by + 445, true, true, uPiz * Math.max(0.25, uProf, uPort));

    if (uNada > 0.01) {
      pastillaDato(g, 540, 1345, "SOLO 4 OPCIONES", {
        color: "#ffffff", acento: "#22c55e", al: uPiz * uNada, tam: 54, sc: k.mez(0.84, 1, uNada),
      });
    }
    g.restore();
  }

  veloSubtitulos(g, 0.56);
  vineta(g, 0.52);
}
