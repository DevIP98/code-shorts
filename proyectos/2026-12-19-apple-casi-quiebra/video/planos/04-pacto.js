// Plano 04 — Escena 3b: El pacto win-win — Oxígeno + Office 5 años para Apple, sin Monopolio para Microsoft (43.36 – 53.76 s, Frases 9–10)
import * as k from "#kit";
import { v } from "#voz";
import { fondoSerie, vineta, veloSubtitulos, pastillaDato, polvo, logoApple, logoVentanas } from "../mundo.js";

const F9 = v.frase(9);
const F10 = v.frase(10);

export const desde = F9.inicio;         // 43.36
export const entrada = "corte";

const Toxig = F9.t("oxigeno");          // ~44.08
const Toffice = F9.t("office");         // ~46.32
const Tcinco = F9.t("cinco");           // ~48.08
const Tmono = F10.t("monopolio");       // ~51.44

export const momentos = {
  oxigeno: Toxig,
  office: Toffice,
  cinco: Tcinco,
  monopolio: Tmono,
};

// Mazo de juez estilizado
function dibujaMazo(g, cx, cy, ang, al) {
  if (al <= 0.01) return;
  g.save();
  g.translate(cx, cy);
  g.rotate(ang);
  g.globalAlpha *= al;
  // Mango
  const mg = g.createLinearGradient(-12, 0, 12, 0);
  mg.addColorStop(0, "#92400e"); mg.addColorStop(0.5, "#d97706"); mg.addColorStop(1, "#78350f");
  g.fillStyle = mg;
  k.redondo(g, -14, -10, 28, 170, 10); g.fill();
  // Cabeza del mazo
  k.redondo(g, -92, -78, 184, 74, 18);
  const cg = g.createLinearGradient(-92, -78, 92, -4);
  cg.addColorStop(0, "#b45309"); cg.addColorStop(0.5, "#f59e0b"); cg.addColorStop(1, "#78350f");
  g.fillStyle = cg; g.fill();
  g.strokeStyle = "rgba(255,255,255,0.4)"; g.lineWidth = 3; g.stroke();
  // Aros dorados
  g.fillStyle = "#fde047";
  g.fillRect(-68, -78, 14, 74);
  g.fillRect(54, -78, 14, 74);
  g.restore();
}

export function dibuja(g, t) {
  const tAnim = Math.min(t, 53.45); // reposo antes del corte a Escena 4
  const uF10 = k.suave(k.tramo(t, F10.inicio - 0.18, F10.inicio + 0.35));
  const uOx = k.entra(k.tramo(t, F9.inicio, Toxig + 0.55));
  const uOff = k.entra(k.tramo(t, Toffice - 0.25, Tcinco + 0.35));
  const uMono = k.entra(k.tramo(tAnim, Tmono - 0.55, Tmono + 0.45));

  fondoSerie(g, t, {
    tinte: k.mezRgb("24,84,96", "36,54,118", uF10),
    verde: (1 - uF10) * 0.75 * uOx,
    rojo: uF10 * (1 - uMono * 0.5) * 0.45,
    rejilla: 0.07,
  });
  polvo(g, tAnim, uF10 > 0.5 ? "160,210,255" : "120,255,190", 0.75);

  // ---------------------------------------------------------------- FASE 9: Apple recibe oxígeno + Office 5 años
  if (uF10 < 0.995) {
    const al9 = 1 - uF10;
    g.save();
    g.globalAlpha *= al9;

    // Tarjeta principal de Apple recargándose al 100%
    const cx = 540, cy = 835;
    k.brillo(g, cx, cy, 480, "34,197,94", 0.55 * uOx);
    k.redondo(g, 140, 625, 800, 390, 30);
    g.fillStyle = "rgba(12,20,34,0.92)"; g.fill();
    g.strokeStyle = "#22c55e"; g.lineWidth = 4; g.stroke();

    logoApple(g, 315, 795, 130, al9);

    // Barra de oxígeno / efectivo llenándose al 100%
    g.font = "800 32px Figtree"; g.fillStyle = "#4ade80"; g.textAlign = "left";
    g.fillText("OXÍGENO FINANCIERO", 445, 745);
    k.redondo(g, 445, 775, 425, 46, 23);
    g.fillStyle = "rgba(255,255,255,0.12)"; g.fill();
    k.redondo(g, 445, 775, 425 * k.mez(0.12, 1, uOx), 46, 23);
    const bg = g.createLinearGradient(445, 0, 870, 0);
    bg.addColorStop(0, "#22c55e"); bg.addColorStop(1, "#38bdf8");
    g.fillStyle = bg; g.fill();
    g.font = "900 38px Figtree"; g.fillStyle = "#ffffff";
    g.fillText(`+$150M`, 445, 875);

    // Tarjeta inferior: Microsoft Office asegurado 5 años
    if (uOff > 0.01) {
      const oy = k.mez(1240, 1185, uOff);
      g.save();
      g.globalAlpha *= uOff;
      k.redondo(g, 140, oy - 110, 800, 220, 26);
      g.fillStyle = "rgba(16,28,48,0.94)"; g.fill();
      g.strokeStyle = "#38bdf8"; g.lineWidth = 4; g.stroke();
      logoVentanas(g, 285, oy, 108, uOff);
      g.font = "900 44px Figtree"; g.fillStyle = "#ffffff"; g.textAlign = "left";
      g.fillText("MICROSOFT OFFICE", 395, oy - 16);
      g.font = "800 32px Figtree"; g.fillStyle = "#38bdf8";
      g.fillText("ASEGURADO POR 5 AÑOS", 395, oy + 38);
      g.restore();
    }
    g.restore();
  }

  // ---------------------------------------------------------------- FASE 10: Microsoft frena el mazo antimonopolio
  if (uF10 > 0.005) {
    g.save();
    g.globalAlpha *= uF10;

    // Mazo de juez bajando y frenándose contra el escudo azul-verde
    const angMazo = k.mez(-0.75, -0.18, uMono);
    dibujaMazo(g, 540, 770, angMazo, uF10);

    // Escudo de competencia activa frenando el golpe
    const sy = 1045;
    k.brillo(g, 540, sy, 460, "56,189,248", 0.55 * uMono);
    k.redondo(g, 160, sy - 115, 760, 230, 30);
    g.fillStyle = "rgba(12,24,44,0.94)"; g.fill();
    g.strokeStyle = "#38bdf8"; g.lineWidth = 5; g.stroke();

    logoVentanas(g, 335, sy, 115, uF10);
    // Flecha doble / equilibrio
    g.font = "900 56px Figtree"; g.fillStyle = "#22c55e"; g.textAlign = "center"; g.textBaseline = "middle";
    g.fillText("+", 540, sy);
    logoApple(g, 745, sy, 115, uF10);

    pastillaDato(g, 540, 1295, "SIN ACUSACIÓN DE MONOPOLIO", {
      color: "#ffffff",
      acento: "#22c55e",
      al: uF10 * uMono,
      tam: 42,
      sc: k.mez(0.84, 1, uMono),
    });
    g.restore();
  }

  veloSubtitulos(g, 0.56);
  vineta(g, 0.52);
}
