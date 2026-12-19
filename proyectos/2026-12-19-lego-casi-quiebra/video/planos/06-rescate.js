// Plano 06 — Escena 4a: La plataforma en llamas y el recorte del catálogo a la mitad (60.48 – 73.44 s, Frases 12–13)
// Frase 12: plataforma metálica oscura con insignia 35 AÑOS y llamas vivas rugiendo debajo en «llamas».
// Frase 13: cuadrícula de catálogo partida por la mitad con un haz brillante; la mitad derecha sobrante desaparece.
import * as k from "#kit";
import { v } from "#voz";
import { COLORES, LISTA_LEGO, fondoSerie, vineta, veloSubtitulos, ladrillo2D, pastillaDato } from "../mundo.js";

const F12 = v.frase(12);
const F13 = v.frase(13);

export const desde = F12.inicio;         // 60.48
export const entrada = "corte";

const T35 = F12.t("anos") - 0.65;        // ~62.15 («35 años»)
const Tplat = F12.t("plataforma");       // ~65.52
const Tllamas = F12.t("llamas");         // ~66.24
const Tmitad = F13.t("mitad");           // ~69.92
const Tsobraba = F13.t("sobraba");       // ~72.48

export const momentos = {
  ceo35: T35,
  llamas: Tllamas,
  mitad: Tmitad,
  sobraba: Tsobraba,
};

// Cuadrícula de 24 elementos del catálogo (4 columnas x 6 filas; izq: ladrillos LEGO, der: extras que sobran)
const CATALOGO = (() => {
  const arr = [];
  const tagsDer = ["PARQUE", "RELOJ", "ROPA", "CINE", "EXTRA", "MUÑECO"];
  for (let fila = 0; fila < 5; fila++) {
    for (let col = 0; col < 4; col++) {
      const esDer = col >= 2;
      arr.push({
        fila, col, esDer,
        x: 205 + col * 224,
        y: 650 + fila * 145,
        color: LISTA_LEGO[(fila * 2 + col) % LISTA_LEGO.length],
        tag: tagsDer[(fila + col) % tagsDer.length],
      });
    }
  }
  return arr;
})();

export function dibuja(g, t) {
  const tAnim = Math.min(t, 72.96); // reposo antes del corte a 07-ladrillo
  const uF13 = k.suave(k.tramo(t, F13.inicio - 0.18, F13.inicio + 0.35));
  const uLlamas = k.entra(k.tramo(t, Tplat - 0.35, Tllamas + 0.35));

  fondoSerie(g, t, {
    tinte: uF13 > 0.4 ? "32,68,124" : "68,36,24",
    rojo: uLlamas * (1 - uF13) * 0.85,
    rejilla: 0.06,
  });

  // ---------------------------------------------------------------- FASE 12: Plataforma metálica en llamas + CEO 35 años
  if (uF13 < 0.995) {
    const al12 = 1 - uF13;
    const uCeo = k.entra(k.tramo(t, F12.inicio + 0.15, T35 + 0.45));

    g.save();
    g.globalAlpha *= al12;

    // Mar oscuro abajo con reflejo naranja de las llamas
    const mar = g.createLinearGradient(0, 1220, 0, 1920);
    mar.addColorStop(0, uLlamas > 0.1 ? "#2b1208" : "#0a1628");
    mar.addColorStop(1, "#03060c");
    g.fillStyle = mar;
    g.fillRect(0, 1220, 1080, 700);

    // Pilares metálicos de la plataforma
    const pil = g.createLinearGradient(220, 0, 860, 0);
    pil.addColorStop(0, "#1e293b"); pil.addColorStop(0.5, "#64748b"); pil.addColorStop(1, "#1e293b");
    g.fillStyle = pil;
    g.fillRect(280, 1110, 44, 340);
    g.fillRect(756, 1110, 44, 340);
    // Crucetas de acero
    g.strokeStyle = "#475569"; g.lineWidth = 10;
    g.beginPath();
    g.moveTo(302, 1130); g.lineTo(778, 1340);
    g.moveTo(778, 1130); g.lineTo(302, 1340);
    g.stroke();

    // Cubierta de la plataforma metálica
    const cub = g.createLinearGradient(160, 1060, 920, 1120);
    cub.addColorStop(0, "#475569"); cub.addColorStop(0.5, "#94a3b8"); cub.addColorStop(1, "#334155");
    g.fillStyle = cub;
    k.redondo(g, 165, 1065, 750, 56, 10);
    g.fill();
    g.strokeStyle = "rgba(255,255,255,0.35)"; g.lineWidth = 3; g.stroke();

    // Silueta del nuevo CEO de pie sobre la plataforma
    if (uCeo > 0.01) {
      const cy = 1065;
      g.save();
      g.globalAlpha *= uCeo;
      k.brillo(g, 540, cy - 160, 360, "250,204,21", 0.35);
      g.fillStyle = "#0e1526";
      // Traje y cabeza
      g.beginPath();
      g.moveTo(470, cy);
      g.lineTo(486, cy - 175);
      g.quadraticCurveTo(540, cy - 195, 594, cy - 175);
      g.lineTo(610, cy);
      g.closePath();
      g.fill();
      g.strokeStyle = "rgba(255,230,160,0.6)"; g.lineWidth = 3; g.stroke();
      g.beginPath(); g.arc(540, cy - 228, 44, 0, Math.PI * 2); g.fill(); g.stroke();
      // Corbata roja brillante
      g.fillStyle = "#ff3b30";
      g.beginPath(); g.moveTo(540, cy - 176); g.lineTo(529, cy - 102); g.lineTo(540, cy - 84); g.lineTo(551, cy - 102); g.closePath(); g.fill();
      g.restore();

      pastillaDato(g, 540, 720, "NUEVO CEO · 35 AÑOS", {
        color: "#ffffff",
        acento: "#facc15",
        al: al12 * uCeo,
        tam: 44,
      });
    }

    // Llamas rugiendo alrededor de la plataforma en «plataforma en llamas»
    if (uLlamas > 0.01) {
      g.save();
      g.globalAlpha *= uLlamas;
      k.brillo(g, 540, 1140, 680, "255,120,30", 0.65 * uLlamas);
      k.anilloDeLlamas(g, 540, 1135, 360, 70, t, 1);
      for (let i = 0; i < 9; i++) {
        const lx = 210 + i * 82;
        const h = (130 + (i % 3) * 45) * uLlamas;
        k.lengua(g, lx, 1125, h, 46, t, i * 1.3, "255,90,20", "255,220,90");
      }
      g.restore();
    }
    g.restore();
  }

  // ---------------------------------------------------------------- FASE 13: Catálogo partido por la mitad
  if (uF13 > 0.005) {
    const uCorte = k.entra(k.tramo(tAnim, Tmitad - 0.08, Tmitad + 0.55));
    const uBorra = k.suave(k.tramo(tAnim, Tmitad + 0.5, Tsobraba + 0.35));

    g.save();
    g.globalAlpha *= uF13;

    for (const item of CATALOGO) {
      let ix = item.x;
      let iy = item.y;
      let al = 1;
      if (item.esDer) {
        ix += uCorte * 48 + uBorra * 520;
        al = 1 - uBorra;
      } else {
        // La mitad izquierda (ladrillos clásicos) se centra y brilla al borrarse la derecha
        ix += uBorra * 224;
      }
      if (al <= 0.01) continue;

      g.save();
      g.globalAlpha *= al;
      if (!item.esDer) {
        // Ladrillo LEGO clásico limpio
        ladrillo2D(g, ix, iy, 162, 68, item.color, { tacos: 4, brillo: 0.35 });
      } else {
        // Tarjeta de producto sobrante
        k.redondo(g, ix - 84, iy - 42, 168, 84, 14);
        g.fillStyle = "rgba(45,32,48,0.92)";
        g.fill();
        g.strokeStyle = "#ff4b40";
        g.lineWidth = 3;
        g.stroke();
        g.font = "800 24px Figtree";
        g.fillStyle = "#fca5a5";
        g.textAlign = "center";
        g.textBaseline = "middle";
        g.fillText(item.tag, ix, iy + 2);
      }
      g.restore();
    }

    // Haz vertical brillante partiendo el catálogo por la mitad en «mitad»
    const uHaz = k.pulso(tAnim, Tmitad + 0.12, 0.52);
    if (uHaz > 0.01) {
      g.save();
      g.globalCompositeOperation = "lighter";
      g.globalAlpha *= uHaz;
      const hg = g.createLinearGradient(490, 0, 590, 0);
      hg.addColorStop(0, "rgba(250,204,21,0)");
      hg.addColorStop(0.5, "rgba(255,255,245,0.95)");
      hg.addColorStop(1, "rgba(250,204,21,0)");
      g.fillStyle = hg;
      g.fillRect(490, 560, 100, 820);
      g.restore();
    }

    // Etiqueta limpia -50% CATÁLOGO
    if (uCorte > 0.05) {
      pastillaDato(g, 540, 1365, "CATÁLOGO ÷ 2", {
        color: "#ffffff",
        acento: "#22c55e",
        al: uF13 * uCorte,
        tam: 50,
      });
    }
    g.restore();
  }

  veloSubtitulos(g, 0.56);
  vineta(g, 0.5);
}
