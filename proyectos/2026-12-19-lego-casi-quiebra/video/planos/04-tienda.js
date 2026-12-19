// Plano 04 — Escena 3a: El pasillo saturado de la tienda (41.68 – 48.00 s, Frase 9)
// Pasillo de tienda en perspectiva 3D lleno de cajas chillonas que abruman al comprador en primer plano.
import * as k from "#kit";
import { v } from "#voz";
import { vineta, veloSubtitulos } from "../mundo.js";
import { caja } from "#piezas/objetos.js";

const F9 = v.frase(9);

export const desde = F9.inicio;         // 41.68
export const entrada = "corte";

const Ttienda = F9.t("tienda");         // ~44.88
const Tcajas = F9.t("cajas");           // ~46.00
const Tconf = F9.t("confundian");       // ~46.44

export const momentos = {
  tienda: Ttienda,
  confundian: Tconf,
};

// Cajas en las estanterías izquierda y derecha del pasillo 3D
const ESTANTES = (() => {
  const az = k.azar(606);
  const arr = [];
  const colores = [
    [235, 68, 64], [248, 198, 36], [42, 134, 232], [46, 188, 102],
    [176, 78, 224], [244, 132, 34], [232, 72, 152], [52, 188, 206],
  ];
  for (const lado of [-1, 1]) {
    for (let iz = 0; iz < 8; iz++) {
      for (let iy = 0; iy < 5; iy++) {
        const x = lado * (3.5 + az() * 0.25);
        const y = -2.4 + iy * 1.38;
        const z = 4 - iz * 2.35;
        const w = 1.2 + az() * 0.45;
        const h = 0.88 + az() * 0.34;
        const d = 1.55 + az() * 0.45;
        arr.push({ x, y, z, w, h, d, col: colores[Math.floor(az() * colores.length)], lado });
      }
    }
  }
  return arr;
})();

export function dibuja(g, t) {
  const tAnim = Math.min(t, 47.72); // reposo antes del corte a 05-menu
  const uAvanza = k.suave(k.tramo(tAnim, F9.inicio, 47.4));
  const uConf = k.entra(k.tramo(tAnim, Tconf - 0.15, Tconf + 0.55));

  // Fondo cálido de pasillo de tienda (distinto al azul oscuro de la fábrica)
  g.save();
  g.setTransform(1, 0, 0, 1, 0, 0);
  const bg = g.createLinearGradient(0, 0, 0, 1920);
  bg.addColorStop(0, "#1c1528");
  bg.addColorStop(0.45, "#2b2038");
  bg.addColorStop(1, "#120d1a");
  g.fillStyle = bg;
  g.fillRect(0, 0, 1080, 1920);

  // Luces fluorescentes cálidas del techo del pasillo en fuga
  const lCen = g.createRadialGradient(540, 820, 40, 540, 860, 760);
  lCen.addColorStop(0, "rgba(255,232,185,0.28)");
  lCen.addColorStop(0.6, "rgba(255,190,130,0.08)");
  lCen.addColorStop(1, "rgba(0,0,0,0)");
  g.fillStyle = lCen;
  g.fillRect(0, 0, 1080, 1920);
  g.restore();

  // Cámara avanzando por el pasillo
  const camZ = k.mez(12.2, 7.6, uAvanza);
  const cam = k.mira([Math.sin(tAnim * 1.4) * 0.25, 0.85, camZ], [0, 0.45, -10]);

  // Suelo del pasillo con reflejo suave
  const cosas = [];
  for (const c of ESTANTES) {
    // Las estanterías se estrechan sutilmente al avanzar («tantas cajas»)
    const estrecha = k.mez(0, 0.45, k.suave(k.tramo(tAnim, Tcajas - 0.4, Tconf + 0.4)));
    const cx = c.x - c.lado * estrecha;
    const p = k.proyecta(cam, [cx, c.y + c.h * 0.5, c.z]);
    if (!p || p.z < 1.2) continue;
    cosas.push({
      z: p.z,
      dibuja: () => caja(g, cam, {
        x: [cx - c.w / 2, cx + c.w / 2],
        y: [c.y, c.y + c.h],
        z: [c.z - c.d / 2, c.z + c.d / 2],
      }, c.col, { bisel: 0.55, borde: "rgba(0,0,0,0.35)" }),
    });
  }
  k.deLejosACerca(cosas);

  // Silueta del comprador abajo en el centro mirando de lado a lado
  g.save();
  g.setTransform(1, 0, 0, 1, 0, 0);
  const mira = Math.sin(tAnim * 3.8) * 14 * (1 - k.tramo(t, 47.4, 47.72));
  const px = 540 + mira * 0.5, py = 1480;

  // Aura suave detrás del comprador
  k.brillo(g, px, py - 240, 380, uConf > 0.2 ? "255,90,70" : "255,215,140", 0.35);

  // Hombros y cabeza
  g.fillStyle = "#0b0d16";
  g.beginPath();
  g.moveTo(px - 175, py + 120);
  g.quadraticCurveTo(px - 160, py - 95, px - 65, py - 115);
  g.lineTo(px + 65, py - 115);
  g.quadraticCurveTo(px + 160, py - 95, px + 175, py + 120);
  g.closePath();
  g.fill();
  g.strokeStyle = "rgba(255,220,165,0.4)";
  g.lineWidth = 4;
  g.stroke();

  g.beginPath();
  g.arc(px + mira, py - 205, 82, 0, Math.PI * 2);
  g.fillStyle = "#0b0d16";
  g.fill();
  g.strokeStyle = "rgba(255,220,165,0.5)";
  g.lineWidth = 4;
  g.stroke();

  // Signos de interrogación flotando alrededor de su cabeza en «confundían»
  if (uConf > 0.01) {
    const signos = [
      [-145, -310, 74, -0.22, "#facc15"],
      [0, -375, 92, 0.05, "#ff4b40"],
      [150, -305, 70, 0.24, "#facc15"],
      [-210, -200, 56, -0.32, "#ffffff"],
      [210, -195, 58, 0.3, "#ffffff"],
    ];
    g.textAlign = "center";
    g.textBaseline = "middle";
    for (let i = 0; i < signos.length; i++) {
      const [ox, oy, tam, ang, col] = signos[i];
      const bob = Math.sin(tAnim * 5 + i * 1.4) * 10;
      g.save();
      g.translate(px + ox, py + oy + bob);
      g.rotate(ang);
      g.globalAlpha *= uConf;
      g.font = `900 ${tam}px Figtree`;
      g.shadowColor = "rgba(0,0,0,0.8)";
      g.shadowBlur = 18;
      g.fillStyle = col;
      g.fillText("?", 0, 0);
      g.restore();
    }
  }
  g.restore();

  veloSubtitulos(g, 0.58);
  vineta(g, 0.55);
}
