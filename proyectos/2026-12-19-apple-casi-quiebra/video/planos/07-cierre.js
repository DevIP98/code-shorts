// Plano 07 — Escena 5: Gancho a la Parte 3 (pizzería que dijo que sabía a cartón) y cierre (78.88 – 91.92 s, Frases 15–16)
import * as k from "#kit";
import { v } from "#voz";
import { fondoSerie, vineta, veloSubtitulos, pastillaDato, polvo, logoApple, dibujaImac } from "../mundo.js";

const F15 = v.frase(15);
const F16 = v.frase(16);

export const desde = F15.inicio;        // 78.88
export const entrada = "corte";

const Tpizza = F15.t("pizzeria");       // ~82.16
const Ttv = F15.t("television");        // ~83.84
const Tcarton = F15.t("carton");        // ~85.73
const Tparte3 = F15.t("parte");         // ~86.96
const Temprender = F16.t("emprender");  // ~90.10

export const momentos = {
  pizzeria: Tpizza,
  tv: Ttv,
  carton: Tcarton,
  parte3: Tparte3,
  emprender: Temprender,
};

// Rebanada de pizza estilizada sobre caja de cartón dentro de pantalla de TV
function dibujaPizzaCarton(g, cx, cy, uPizza, uCarton) {
  if (uPizza <= 0.01) return;
  g.save();
  g.translate(cx, cy);
  g.scale(k.mez(0.78, 1, uPizza), k.mez(0.78, 1, uPizza));
  g.globalAlpha *= uPizza;

  // Caja de cartón abierta en el fondo
  k.redondo(g, -220, -155, 440, 310, 22);
  const cg = g.createLinearGradient(-220, -155, 220, 155);
  cg.addColorStop(0, "#d6a468"); cg.addColorStop(1, "#9a6c3a");
  g.fillStyle = cg; g.fill();
  g.strokeStyle = "rgba(0,0,0,0.35)"; g.lineWidth = 4; g.stroke();

  // Rebanada grande de pizza en el centro
  g.beginPath();
  g.moveTo(0, 118);
  g.lineTo(-125, -82);
  g.quadraticCurveTo(0, -135, 125, -82);
  g.closePath();
  const qg = g.createLinearGradient(0, -110, 0, 118);
  qg.addColorStop(0, uCarton > 0.3 ? "#c9a06c" : "#fbbf24");
  qg.addColorStop(1, uCarton > 0.3 ? "#9c7244" : "#f59e0b");
  g.fillStyle = qg; g.fill();
  // Borde/corteza de la pizza
  g.strokeStyle = "#b45309"; g.lineWidth = 16; g.lineCap = "round";
  g.beginPath(); g.moveTo(-122, -80); g.quadraticCurveTo(0, -132, 122, -80); g.stroke();

  // Pepperonis
  const peps = [[-36, -34], [38, -28], [0, 18], [-22, 56], [26, 48]];
  for (const [px, py] of peps) {
    g.beginPath(); g.arc(px, py, 16, 0, Math.PI * 2);
    g.fillStyle = uCarton > 0.3 ? "#8b4b3b" : "#dc2626"; g.fill();
  }

  // Sello rojo inclinado «SABÍA A CARTÓN» en «cartón»
  if (uCarton > 0.01) {
    g.save();
    g.rotate(-0.14);
    g.scale(k.mez(1.28, 1, uCarton), k.mez(1.28, 1, uCarton));
    g.globalAlpha *= uCarton;
    k.redondo(g, -205, -36, 410, 72, 14);
    g.fillStyle = "rgba(18,12,16,0.92)"; g.fill();
    g.strokeStyle = "#ff3b30"; g.lineWidth = 5; g.stroke();
    g.font = "900 38px Figtree"; g.fillStyle = "#ff4b40"; g.textAlign = "center"; g.textBaseline = "middle";
    g.fillText("«SABÍA A CARTÓN»", 0, 2);
    g.restore();
  }
  g.restore();
}

export function dibuja(g, t) {
  const uF16 = k.suave(k.tramo(t, F16.inicio - 0.22, F16.inicio + 0.35));
  const uPizza = k.entra(k.tramo(t, Tpizza - 0.35, Tpizza + 0.45));
  const uTv = k.entra(k.tramo(t, Ttv - 0.25, Ttv + 0.4));
  const uCarton = k.entra(k.tramo(t, Tcarton - 0.15, Tcarton + 0.35));
  const uParte3 = k.entra(k.tramo(t, Tparte3 - 0.18, Tparte3 + 0.32));

  fondoSerie(g, t, {
    tinte: k.mezRgb("58,34,36", "28,74,116", uF16),
    rojo: (1 - uF16) * uCarton * 0.62,
    verde: uF16 * 0.45,
    rejilla: 0.07,
  });
  polvo(g, t, uF16 > 0.4 ? "150,235,255" : "255,195,130", 0.78);

  // ---------------------------------------------------------------- FASE 15: TV + Pizza de cartón + PARTE 3
  if (uF16 < 0.995) {
    const al15 = 1 - uF16;
    const cx = 540, cy = 965;
    g.save();
    g.globalAlpha *= al15;

    // Marco de televisor retro/pantalla de TV
    const tw = 740, th = 520;
    g.save();
    g.shadowColor = "rgba(0,0,0,0.7)"; g.shadowBlur = 38; g.shadowOffsetY = 16;
    k.redondo(g, cx - tw / 2, cy - th / 2, tw, th, 36);
    g.fillStyle = "#161d2e"; g.fill();
    g.restore();
    k.redondo(g, cx - tw / 2, cy - th / 2, tw, th, 36);
    g.strokeStyle = uCarton > 0.2 ? "#ff3b30" : "#38bdf8";
    g.lineWidth = 5; g.stroke();

    // Pantalla interior
    k.redondo(g, cx - tw / 2 + 26, cy - th / 2 + 26, tw - 52, th - 52, 22);
    g.fillStyle = "#0a0f1c"; g.fill();

    // Antenas sutiles arriba si ya entró «televisión»
    if (uTv > 0.01) {
      g.save();
      g.globalAlpha *= uTv;
      g.strokeStyle = "#94a3b8"; g.lineWidth = 6; g.lineCap = "round";
      g.beginPath();
      g.moveTo(cx - 40, cy - th / 2); g.lineTo(cx - 115, cy - th / 2 - 68);
      g.moveTo(cx + 40, cy - th / 2); g.lineTo(cx + 115, cy - th / 2 - 68);
      g.stroke();
      g.font = "800 22px Figtree"; g.fillStyle = "#ff4b40"; g.textAlign = "right";
      g.fillText("● EN TV NACIONAL", cx + tw / 2 - 42, cy - th / 2 + 64);
      g.restore();
    }

    dibujaPizzaCarton(g, cx, cy + 12, Math.max(0.35, uPizza), uCarton);

    if (uParte3 > 0.01) {
      pastillaDato(g, cx, cy + 345, "PARTE 3 · PRÓXIMAMENTE", {
        color: "#ffffff",
        acento: "#ff3b30",
        al: al15 * uParte3,
        tam: 44,
        sc: k.mez(0.84, 1, uParte3),
      });
    }
    g.restore();
  }

  // ---------------------------------------------------------------- FASE 16: Cierre — Manzana Apple + iMac + Impulso a seguir «Te lo cuento»
  if (uF16 > 0.005) {
    const late = k.pulso(t, Temprender + 0.1, 0.5);
    const uSeguir = k.entra(k.tramo(t, F16.inicio + 0.35, F16.inicio + 0.95));
    const uPulsa = k.pulso(t, Temprender + 0.25, 0.55);

    g.save();
    g.globalAlpha *= uF16;
    k.brillo(g, 540, 910, 520 * (1 + late * 0.2), "56,210,200", (0.48 + 0.28 * late) * uF16);
    dibujaImac(g, 540, 955, 0.92 * (1 + late * 0.03), "#14b8a6", 0.88, uF16);
    logoApple(g, 540, 655, 108 * (1 + late * 0.05), uF16);

    // Tarjeta limpia de impulso a seguir la página «TE LO CUENTO»
    if (uSeguir > 0.01) {
      const sy = k.mez(1390, 1295, uSeguir);
      const sc = 1 + uPulsa * 0.05;
      g.save();
      g.translate(540, sy);
      g.scale(sc, sc);
      g.globalAlpha *= uSeguir;

      // Contenedor oscuro con borde brillante
      const w = 740, h = 136;
      g.save();
      g.shadowColor = "rgba(0,0,0,0.65)"; g.shadowBlur = 28; g.shadowOffsetY = 10;
      k.redondo(g, -w / 2, -h / 2, w, h, 26);
      g.fillStyle = "rgba(10,16,30,0.94)"; g.fill();
      g.restore();
      k.redondo(g, -w / 2, -h / 2, w, h, 26);
      g.strokeStyle = uPulsa > 0.2 ? "#facc15" : "rgba(255,255,255,0.32)";
      g.lineWidth = 4; g.stroke();

      // Texto de la página a la izquierda
      g.textAlign = "left"; g.textBaseline = "middle";
      g.font = "900 40px Figtree"; g.fillStyle = "#ffffff";
      g.fillText("TE LO CUENTO", -w / 2 + 38, -16);
      g.font = "700 26px Figtree"; g.fillStyle = "#94a3b8";
      g.fillText("Más historias así · Parte 3 pronto", -w / 2 + 38, 28);

      // Botón rojo de marca «+ SEGUIR» a la derecha
      const bw = 226, bh = 74, bx = w / 2 - bw - 30, by = -bh / 2;
      g.save();
      g.shadowColor = "rgba(255,59,48,0.55)"; g.shadowBlur = 20;
      k.redondo(g, bx, by, bw, bh, 18);
      const bgBtn = g.createLinearGradient(bx, by, bx + bw, by + bh);
      bgBtn.addColorStop(0, "#ff4b40"); bgBtn.addColorStop(1, "#d91e15");
      g.fillStyle = bgBtn; g.fill();
      g.restore();
      g.font = "900 32px Figtree"; g.fillStyle = "#ffffff"; g.textAlign = "center";
      g.fillText("+ SEGUIR", bx + bw / 2, 2);

      g.restore();
    }
    g.restore();
  }

  veloSubtitulos(g, 0.56);
  vineta(g, 0.52);
}
