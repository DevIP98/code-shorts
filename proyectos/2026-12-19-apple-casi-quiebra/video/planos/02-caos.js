// Plano 02 — Escena 2: El caos del catálogo de Apple (15.04 – 26.20 s, Frases 4–5)
// Frase 4: pérdidas de -$1,000M/año y 9 computadoras beige idénticas con nombres imposibles.
// Frase 5: empleado y cliente confundidos en la tienda con signos «?» sobre los modelos.
import * as k from "#kit";
import { v } from "#voz";
import { fondoSerie, vineta, veloSubtitulos, pastillaDato, polvo, pcBeige } from "../mundo.js";

const F4 = v.frase(4);
const F5 = v.frase(5);

export const desde = F4.inicio;        // 15.04
export const entrada = "corte";

const Tmil = F4.t("mil");              // ~16.16
const Tcomp = F4.t("computadoras");    // ~18.96
const Timpos = F4.t("imposibles");     // ~21.04
const Trecom = F5.t("recomendarle");   // ~24.08

export const momentos = {
  milMillones: Tmil,
  computadoras: Tcomp,
  imposibles: Timpos,
  recomendarle: Trecom,
};

const MODELOS = [
  "PERFORMA 6360", "QUADRA 840AV", "CENTRIS 650",
  "LC 580", "POWERMAC 7200", "PERFORMA 5200",
  "QUADRA 610", "CENTRIS 610", "POWERMAC 6100",
];

export function dibuja(g, t) {
  const tAnim = Math.min(t, 25.85); // reposo antes del corte a Escena 3
  const uF5 = k.suave(k.tramo(t, F5.inicio - 0.18, F5.inicio + 0.35));
  const uPerdida = k.entra(k.tramo(t, F4.inicio, Tmil + 0.55));
  const uGrid = k.entra(k.tramo(t, Tcomp - 0.45, Timpos + 0.35));
  const uRecom = k.entra(k.tramo(tAnim, Trecom - 0.25, Trecom + 0.45));

  const tinte = k.mezRgb("64,28,38", "44,36,78", uF5);
  fondoSerie(g, t, {
    tinte,
    rojo: (1 - uF5) * 0.72,
    rejilla: 0.06,
  });
  polvo(g, tAnim, uF5 > 0.4 ? "255,215,140" : "255,140,130", 0.7);

  // ---------------------------------------------------------------- FASE 4: -$1,000M/año + 9 PCs beige idénticas
  if (uF5 < 0.995) {
    const al4 = 1 - uF5;
    g.save();
    g.globalAlpha *= al4;

    // Pastilla de pérdida anual arriba del grid (sube justo antes de que aparezcan las PCs)
    const uSubeP = k.suave(k.tramo(t, Tcomp - 0.75, Tcomp - 0.2));
    const py = k.mez(920, 625, uSubeP);
    const val = Math.round(k.mez(0, 1000, uPerdida));
    pastillaDato(g, 540, py, `-$${val.toLocaleString("en-US")}M / AÑO`, {
      color: "#ff5a52",
      acento: "#ff3b30",
      al: al4 * uPerdida,
      tam: 56,
    });

    // Cuadrícula 3x3 de computadoras beige casi iguales con nombres imposibles
    if (uGrid > 0.01) {
      for (let i = 0; i < 9; i++) {
        const fila = Math.floor(i / 3), col = i % 3;
        const uItem = k.entra(k.tramo(uGrid, i * 0.06, i * 0.06 + 0.42));
        if (uItem <= 0.01) continue;
        const x = 230 + col * 310;
        const y = 825 + fila * 235 + (1 - uItem) * 40;
        pcBeige(g, x, y, 0.96 * k.mez(0.75, 1, uItem), {
          etiqueta: MODELOS[i],
          al: al4 * uItem,
        });
      }
    }
    g.restore();
  }

  // ---------------------------------------------------------------- FASE 5: Empleado y cliente confundidos en la tienda
  if (uF5 > 0.005) {
    g.save();
    g.globalAlpha *= uF5;

    // Estante de fondo lleno de PCs beige idénticas
    for (let col = 0; col < 4; col++) {
      pcBeige(g, 195 + col * 230, 795, 0.8, { etiqueta: MODELOS[col], al: uF5 * 0.65 });
    }
    // Mesa mostrador
    g.fillStyle = "#1e293b";
    k.redondo(g, 90, 910, 900, 32, 10); g.fill();
    g.strokeStyle = "rgba(255,255,255,0.22)"; g.lineWidth = 3; g.stroke();

    // Silueta del empleado (izquierda, con gafete azul) y cliente (derecha)
    const dibujaPersona = (px, py, esEmpleado) => {
      g.fillStyle = "#0b1120";
      g.beginPath();
      g.moveTo(px - 115, py + 150);
      g.quadraticCurveTo(px - 105, py - 50, px - 40, py - 68);
      g.lineTo(px + 40, py - 68);
      g.quadraticCurveTo(px + 105, py - 50, px + 115, py + 150);
      g.closePath();
      g.fill();
      g.strokeStyle = esEmpleado ? "rgba(56,189,248,0.65)" : "rgba(255,220,160,0.5)";
      g.lineWidth = 4; g.stroke();

      g.beginPath(); g.arc(px, py - 135, 62, 0, Math.PI * 2); g.fill(); g.stroke();

      if (esEmpleado) {
        // Gafete azul de empleado
        k.redondo(g, px + 18, py - 24, 46, 30, 6);
        g.fillStyle = "#38bdf8"; g.fill();
        g.font = "800 22px Figtree"; g.fillStyle = "#38bdf8"; g.textAlign = "center";
        g.fillText("EMPLEADO", px, py + 95);
      } else {
        g.font = "800 22px Figtree"; g.fillStyle = "#fde68a"; g.textAlign = "center";
        g.fillText("CLIENTE", px, py + 95);
      }
    };

    dibujaPersona(315, 1255, true);
    dibujaPersona(765, 1255, false);

    // Signos «?» flotando sobre ambos en «recomendarle»
    if (uRecom > 0.01) {
      const signos = [
        [245, 1020, 66, -0.2, "#facc15"],
        [315, 975, 86, 0.05, "#ff4b40"],
        [395, 1020, 62, 0.22, "#facc15"],
        [765, 1015, 76, -0.1, "#ffffff"],
      ];
      g.textAlign = "center"; g.textBaseline = "middle";
      for (let i = 0; i < signos.length; i++) {
        const [sx, sy, tam, ang, col] = signos[i];
        const bob = Math.sin(tAnim * 5 + i * 1.5) * 8;
        g.save();
        g.translate(sx, sy + bob);
        g.rotate(ang);
        g.globalAlpha *= uF5 * uRecom;
        g.font = `900 ${tam}px Figtree`;
        g.fillStyle = col;
        g.fillText("?", 0, 0);
        g.restore();
      }
    }
    g.restore();
  }

  veloSubtitulos(g, 0.56);
  vineta(g, 0.52);
}
