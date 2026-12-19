// Plano 03 — Escena 3a: Steve Jobs en el escenario, Bill Gates en pantalla gigante y los $150M (26.20 – 43.36 s, Frases 6–8)
import * as k from "#kit";
import { v } from "#voz";
import { fondoSerie, vineta, veloSubtitulos, pastillaDato, logoVentanas, logoApple } from "../mundo.js";

const F6 = v.frase(6);
const F7 = v.frase(7);
const F8 = v.frase(8);

export const desde = F6.inicio;        // 26.20
export const entrada = "corte";

const Tjobs = F6.t("jobs");            // ~27.52
const Tbomba = F6.t("bomba");          // ~30.00
const Tbill = F7.t("bill");            // ~33.76
const T150 = F7.t("millones") - 0.95;  // ~36.33 («150 millones»)
const Tabuch = F8.t("abuchear");       // ~40.16
const Tdos = F8.t("dos");              // ~42.80

export const momentos = {
  jobs: Tjobs,
  bomba: Tbomba,
  bill: Tbill,
  inv150: T150,
  abuchear: Tabuch,
  dos: Tdos,
};

export function dibuja(g, t) {
  const tAnim = Math.min(t, 43.05); // reposo antes del corte a 04-pacto
  const uJobs = k.entra(k.tramo(t, F6.inicio, Tjobs + 0.55));
  const uBomba = k.entra(k.tramo(t, Tbomba - 0.15, Tbomba + 0.45));
  const uBill = k.entra(k.tramo(t, Tbill - 0.35, Tbill + 0.45));
  const u150 = k.entra(k.tramo(t, T150 - 0.12, T150 + 0.45));
  const uAbuch = k.entra(k.tramo(tAnim, Tabuch - 0.15, Tabuch + 0.35));
  const uDos = k.entra(k.tramo(tAnim, F8.t("genial") - 0.1, Tdos + 0.25));

  fondoSerie(g, t, {
    tinte: k.mezRgb("28,44,88", "24,78,136", uBill * (1 - uAbuch * (1 - uDos))),
    rojo: uAbuch * (1 - uDos) * 0.78,
    verde: uDos * 0.65,
    rejilla: 0.04,
  });

  // Haz cenital de auditorio cayendo sobre el escenario
  g.save();
  g.globalCompositeOperation = "lighter";
  const haz = g.createLinearGradient(540, 480, 540, 1450);
  haz.addColorStop(0, "rgba(210,230,255,0.22)");
  haz.addColorStop(1, "rgba(210,230,255,0)");
  g.fillStyle = haz;
  g.beginPath();
  g.moveTo(410, 480); g.lineTo(670, 480); g.lineTo(890, 1450); g.lineTo(190, 1450); g.closePath();
  g.fill();
  g.restore();

  // Pantalla gigante del auditorio arriba (y = 585..1005)
  const px = 120, py = 585, pw = 840, ph = 420;
  g.save();
  g.shadowColor = "rgba(0,0,0,0.7)"; g.shadowBlur = 32;
  k.redondo(g, px, py, pw, ph, 20);
  const pg = g.createLinearGradient(px, py, px, py + ph);
  pg.addColorStop(0, uBill > 0.1 ? "#0c2b4e" : "#111827");
  pg.addColorStop(1, uBill > 0.1 ? "#061529" : "#070b14");
  g.fillStyle = pg; g.fill();
  g.restore();
  k.redondo(g, px, py, pw, ph, 20);
  g.strokeStyle = uBill > 0.1 ? "#38bdf8" : "rgba(255,255,255,0.25)";
  g.lineWidth = 4; g.stroke();

  // Contenido de la pantalla gigante: enlace satelital de Bill Gates + Microsoft
  if (uBill > 0.01) {
    g.save();
    k.redondo(g, px + 4, py + 4, pw - 8, ph - 8, 16);
    g.clip();
    g.globalAlpha *= uBill;

    // Líneas sutiles de transmisión satelital
    g.fillStyle = "rgba(56,189,248,0.06)";
    for (let y = py; y < py + ph; y += 12) g.fillRect(px, y, pw, 4);

    // Silueta icónica de Bill Gates en la pantalla gigante (lentes grandes y traje)
    const gx = 540, gy = py + ph + 10;
    k.brillo(g, gx, py + 190, 360, "56,189,248", 0.45);
    g.fillStyle = "#172554";
    g.beginPath();
    g.moveTo(gx - 155, gy);
    g.quadraticCurveTo(gx - 140, gy - 145, gx - 55, gy - 165);
    g.lineTo(gx + 55, gy - 165);
    g.quadraticCurveTo(gx + 140, gy - 145, gx + 155, gy);
    g.closePath(); g.fill();
    // Camisa y corbata
    g.fillStyle = "#e2e8f0";
    g.beginPath(); g.moveTo(gx - 30, gy - 165); g.lineTo(gx, gy - 105); g.lineTo(gx + 30, gy - 165); g.closePath(); g.fill();
    // Cabeza + lentes característicos
    g.beginPath(); g.arc(gx, gy - 245, 78, 0, Math.PI * 2);
    g.fillStyle = "#1e3a8a"; g.fill();
    g.strokeStyle = "rgba(186,230,253,0.6)"; g.lineWidth = 3; g.stroke();
    // Lentes grandes
    g.strokeStyle = "#e2e8f0"; g.lineWidth = 5;
    k.redondo(g, gx - 56, gy - 268, 48, 34, 8); g.stroke();
    k.redondo(g, gx + 8, gy - 268, 48, 34, 8); g.stroke();
    g.beginPath(); g.moveTo(gx - 8, gy - 252); g.lineTo(gx + 8, gy - 252); g.stroke();

    // Etiqueta EN VIVO + logo Microsoft en la esquina de la pantalla
    logoVentanas(g, px + 78, py + 72, 66, uBill);
    g.font = "800 24px Figtree"; g.fillStyle = "#38bdf8"; g.textAlign = "right";
    g.fillText("BILL GATES · EN VIVO", px + pw - 32, py + 58);
    g.restore();
  } else if (uBomba > 0.01) {
    // Destello en «bomba» justo antes de encenderse la pantalla
    k.brillo(g, 540, py + ph / 2, 460 * uBomba, "250,204,21", 0.65 * uBomba);
  }

  // Suelo del escenario
  const sg = g.createLinearGradient(0, 1210, 0, 1340);
  sg.addColorStop(0, "#1e293b"); sg.addColorStop(1, "#090d16");
  g.fillStyle = sg; g.fillRect(0, 1210, 1080, 180);
  g.fillStyle = "rgba(255,255,255,0.2)"; g.fillRect(0, 1210, 1080, 3);

  // Silueta de Steve Jobs en el escenario (izquierda-centro) con cuello de tortuga negro y lentes redondos
  const jx = k.mez(340, 290, uBill), jy = 1225;
  g.save();
  g.globalAlpha *= uJobs;
  g.fillStyle = "#080b12";
  g.beginPath();
  g.moveTo(jx - 64, jy);
  g.lineTo(jx - 50, jy - 135);
  g.quadraticCurveTo(jx, jy - 150, jx + 50, jy - 135);
  g.lineTo(jx + 64, jy);
  g.closePath(); g.fill();
  g.strokeStyle = "rgba(255,255,255,0.5)"; g.lineWidth = 3; g.stroke();
  g.beginPath(); g.arc(jx, jy - 178, 36, 0, Math.PI * 2); g.fill(); g.stroke();
  // Lentes redondos icónicos
  g.strokeStyle = "rgba(255,255,255,0.85)"; g.lineWidth = 2.5;
  g.beginPath(); g.arc(jx - 13, jy - 180, 10, 0, Math.PI * 2); g.arc(jx + 13, jy - 180, 10, 0, Math.PI * 2); g.stroke();
  g.font = "800 22px Figtree"; g.fillStyle = "rgba(255,255,255,0.8)"; g.textAlign = "center";
  g.fillText("STEVE JOBS", jx, jy + 32);
  g.restore();

  // Sello grande +$150M entrando hacia Apple en «150 millones»
  if (u150 > 0.01) {
    pastillaDato(g, 605, 1125, "+$150 MILLONES", {
      color: "#4ade80",
      acento: "#22c55e",
      al: u150,
      tam: 44,
      sc: k.mez(0.82, 1, u150),
    });
    logoApple(g, 895, 1125, 76, u150);
  }

  // Siluetas del público abajo (abucheando en rojo -> acuerdo verde en «genial para los dos»)
  g.save();
  const nPub = 9;
  for (let i = 0; i < nPub; i++) {
    const ax = 90 + i * 112;
    const bob = uAbuch * (1 - uDos) * Math.sin(tAnim * 14 + i * 1.3) * 14;
    const ay = 1445 + bob;
    g.fillStyle = "#060912";
    g.beginPath(); g.arc(ax, ay - 62, 26, 0, Math.PI * 2); g.fill();
    k.redondo(g, ax - 36, ay - 32, 72, 110, 26); g.fill();
    g.strokeStyle = uDos > 0.3 ? "rgba(34,197,94,0.6)" : (uAbuch > 0.2 ? "rgba(255,59,48,0.65)" : "rgba(255,255,255,0.18)");
    g.lineWidth = 3; g.stroke();
  }

  // Etiqueta de reacción abajo
  if (uAbuch > 0.05) {
    pastillaDato(g, 540, 1345, uDos > 0.45 ? "GANABAN LOS DOS" : "ABUCHEOS EN LA SALA", {
      color: "#ffffff",
      acento: uDos > 0.45 ? "#22c55e" : "#ff3b30",
      al: uAbuch,
      tam: 42,
    });
  }
  g.restore();

  veloSubtitulos(g, 0.56);
  vineta(g, 0.52);
}
