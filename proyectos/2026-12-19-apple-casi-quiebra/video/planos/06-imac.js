// Plano 06 — Escena 4b: Confianza mental rápida y el regreso triunfal con la iMac de colores (70.96 – 78.88 s, Frase 14)
import * as k from "#kit";
import { v } from "#voz";
import { fondoSerie, vineta, veloSubtitulos, pastillaDato, polvo, dibujaImac } from "../mundo.js";

const F14 = v.frase(14);

export const desde = F14.inicio;        // 70.96
export const entrada = "corte";

const Tconfia = F14.t("confia");        // ~73.08
const Timac = F14.t("imac");            // ~75.44
const Tcolores = F14.t("colores");      // ~76.08
const Tganan = F14.t("ganancias");      // ~77.76

export const momentos = {
  confia: Tconfia,
  imac: Timac,
  colores: Tcolores,
  ganancias: Tganan,
};

export function dibuja(g, t) {
  const tAnim = Math.min(t, 78.55); // reposo antes del corte a Escena 5
  const uConf = k.entra(k.tramo(t, Tconfia - 0.3, Tconfia + 0.4));
  const uImac = k.suave(k.tramo(t, Timac - 0.75, Timac + 0.15));
  const uCols = k.entra(k.tramo(tAnim, Tcolores - 0.15, Tcolores + 0.55));
  const uGanan = k.entra(k.tramo(tAnim, Tganan - 0.45, Tganan + 0.4));

  fondoSerie(g, t, {
    tinte: k.mezRgb("28,74,116", "20,96,92", uImac),
    verde: Math.max(uConf * (1 - uImac) * 0.5, uGanan * 0.85),
    rejilla: 0.06,
  });
  polvo(g, tAnim, "140,255,220", 0.78);

  // ---------------------------------------------------------------- Primera mitad: Cerebro despejado + Check verde
  if (uImac < 0.995) {
    const alA = 1 - uImac;
    const cx = 540, cy = 960;
    g.save();
    g.globalAlpha *= alA;
    k.brillo(g, cx, cy, 460, "34,197,94", 0.55 * uConf);

    // Círculo limpio de claridad mental
    g.beginPath(); g.arc(cx, cy, 175, 0, Math.PI * 2);
    g.fillStyle = "rgba(10,22,36,0.92)"; g.fill();
    g.strokeStyle = "#22c55e"; g.lineWidth = 10; g.stroke();

    // Check verde dibujándose en «confía rápido»
    g.strokeStyle = "#4ade80";
    g.lineWidth = 22;
    g.lineCap = "round";
    g.lineJoin = "round";
    g.beginPath();
    g.moveTo(cx - 72, cy + 6);
    g.lineTo(k.mez(cx - 72, cx - 16, Math.min(1, uConf * 2)), k.mez(cy + 6, cy + 62, Math.min(1, uConf * 2)));
    if (uConf > 0.5) {
      const u2 = (uConf - 0.5) * 2;
      g.lineTo(k.mez(cx - 16, cx + 82, u2), k.mez(cy + 62, cy - 58, u2));
    }
    g.stroke();

    pastillaDato(g, 540, 1265, "CERO FRICCIÓN · CONFIANZA", {
      color: "#ffffff", acento: "#22c55e", al: alA * uConf, tam: 44,
    });
    g.restore();
  }

  // ---------------------------------------------------------------- Segunda mitad: iMac Bondi Blue + hermanas de colores + gráfica verde
  if (uImac > 0.005) {
    g.save();
    g.globalAlpha *= uImac;

    // Curva verde de ganancias subiendo por detrás
    if (uGanan > 0.01) {
      g.save();
      g.globalCompositeOperation = "lighter";
      g.strokeStyle = `rgba(34,197,94,${0.8 * uGanan})`;
      g.lineWidth = 14;
      g.lineCap = "round";
      g.beginPath();
      g.moveTo(110, 1260);
      g.quadraticCurveTo(540, 1180, k.mez(110, 960, uGanan), k.mez(1260, 650, uGanan));
      g.stroke();
      g.restore();
    }

    // Hermanas de colores a los lados (Tangerina y Uva) en «colores»
    if (uCols > 0.01) {
      dibujaImac(g, k.mez(340, 210, uCols), 1030, 0.68, "#f97316", 0.3, uImac * uCols * 0.9);
      dibujaImac(g, k.mez(740, 870, uCols), 1030, 0.68, "#a855f7", 0.3, uImac * uCols * 0.9);
    }

    // Gran iMac turquesa Bondi Blue en el centro
    dibujaImac(g, 540, 975, 1.15 * k.mez(0.84, 1, uImac), "#14b8a6", 0.95, uImac);

    if (uGanan > 0.01) {
      pastillaDato(g, 540, 1340, "APPLE VUELVE A GANANCIAS", {
        color: "#4ade80", acento: "#22c55e", al: uImac * uGanan, tam: 46, sc: k.mez(0.84, 1, uGanan),
      });
    }
    g.restore();
  }

  veloSubtitulos(g, 0.56);
  vineta(g, 0.5);
}
