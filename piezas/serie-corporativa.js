// Base visual para series de negocios y marcas: fondo oscuro tipo bóveda corporativa con tintes de crisis/éxito,
// viñeta, velo para subtítulos, rótulo inicial «PARTE N», pastilla de cifras grandes y partículas suaves.
//   import { fondoSerie, vineta, veloSubtitulos, rotuloParte, pastillaDato, polvo } from "#piezas/serie-corporativa.js";
//   fondoSerie(g, t, { tinte: "36,68,128", rojo: 0, verde: 0, rejilla: 0.08 });
//   rotuloParte(g, "PARTE 2", t, 0.05, 2.75);
//   pastillaDato(g, 540, 1300, "-$800M", { color: "#ffffff", acento: "#ff3b30", al: 1, tam: 62 });
import * as k from "#kit";

const { azar, mez, tramo, entra, sale, redondo } = k;

export function fondoSerie(g, t, { tinte = "36,68,128", rojo = 0, verde = 0, rejilla = 0.08 } = {}) {
  g.save();
  g.setTransform(1, 0, 0, 1, 0, 0);
  const bg = g.createLinearGradient(0, 0, 0, 1920);
  bg.addColorStop(0, "#070b14");
  bg.addColorStop(0.5, "#0c1322");
  bg.addColorStop(1, "#05070e");
  g.fillStyle = bg;
  g.fillRect(0, 0, 1080, 1920);

  const l1 = g.createRadialGradient(540, 880, 80, 540, 940, 1150);
  l1.addColorStop(0, `rgba(${tinte},0.38)`);
  l1.addColorStop(0.6, `rgba(${tinte},0.10)`);
  l1.addColorStop(1, "rgba(0,0,0,0)");
  g.fillStyle = l1;
  g.fillRect(0, 0, 1080, 1920);

  if (rojo > 0.01) {
    const lr = g.createRadialGradient(540, 960, 60, 540, 960, 1100);
    lr.addColorStop(0, `rgba(255,59,48,${0.34 * rojo})`);
    lr.addColorStop(0.6, `rgba(200,20,20,${0.12 * rojo})`);
    lr.addColorStop(1, "rgba(0,0,0,0)");
    g.fillStyle = lr;
    g.fillRect(0, 0, 1080, 1920);
  }

  if (verde > 0.01) {
    const lv = g.createRadialGradient(540, 920, 60, 540, 960, 1100);
    lv.addColorStop(0, `rgba(34,197,94,${0.30 * verde})`);
    lv.addColorStop(0.6, `rgba(16,140,70,${0.10 * verde})`);
    lv.addColorStop(1, "rgba(0,0,0,0)");
    g.fillStyle = lv;
    g.fillRect(0, 0, 1080, 1920);
  }

  if (rejilla > 0.005) {
    g.strokeStyle = `rgba(180,210,255,${rejilla})`;
    g.lineWidth = 1.5;
    const paso = 90;
    g.beginPath();
    for (let x = 0; x <= 1080; x += paso) { g.moveTo(x, 0); g.lineTo(x, 1920); }
    for (let y = 0; y <= 1920; y += paso) { g.moveTo(0, y); g.lineTo(1080, y); }
    g.stroke();
  }

  g.globalCompositeOperation = "screen";
  g.globalAlpha = 0.06;
  g.drawImage(k.manchas, -120, -120, 1320, 2160);
  g.restore();
}

export function vineta(g, al = 0.55) {
  g.save();
  g.setTransform(1, 0, 0, 1, 0, 0);
  const vg = g.createRadialGradient(540, 960, 480, 540, 960, 1280);
  vg.addColorStop(0, "rgba(0,0,0,0)");
  vg.addColorStop(1, `rgba(0,0,0,${al})`);
  g.fillStyle = vg;
  g.fillRect(0, 0, 1080, 1920);
  g.restore();
}

export function veloSubtitulos(g, al = 0.55) {
  if (al <= 0.01) return;
  g.save();
  g.setTransform(1, 0, 0, 1, 0, 0);
  const vg = g.createLinearGradient(0, 220, 0, 580);
  vg.addColorStop(0, `rgba(5,8,16,${al})`);
  vg.addColorStop(0.65, `rgba(5,8,16,${al * 0.72})`);
  vg.addColorStop(1, "rgba(5,8,16,0)");
  g.fillStyle = vg;
  g.fillRect(0, 220, 1080, 360);
  g.restore();
}

export function rotuloParte(g, texto, t, tIn = 0.05, tOut = 2.6, acentoTop = "#ff4b40", acentoBot = "#cc1e15") {
  const eIn = entra(tramo(t, tIn, tIn + 0.28));
  const eOut = 1 - sale(tramo(t, tOut - 0.3, tOut));
  const al = eIn * eOut;
  if (al <= 0.005) return;

  g.save();
  g.setTransform(1, 0, 0, 1, 0, 0);
  g.globalAlpha *= al;
  const y = 558 + (1 - eIn) * 32;
  const sc = mez(0.86, 1, eIn);
  g.translate(540, y);
  g.scale(sc, sc);

  const w = 264, h = 68;
  g.save();
  g.shadowColor = "rgba(255,59,48,0.55)";
  g.shadowBlur = 28;
  redondo(g, -w / 2, -h / 2, w, h, 16);
  const bg = g.createLinearGradient(-w / 2, -h / 2, w / 2, h / 2);
  bg.addColorStop(0, acentoTop);
  bg.addColorStop(1, acentoBot);
  g.fillStyle = bg;
  g.fill();
  g.restore();

  redondo(g, -w / 2, -h / 2, w, h, 16);
  g.strokeStyle = "rgba(255,255,255,0.45)";
  g.lineWidth = 3;
  g.stroke();

  g.font = "900 38px Figtree";
  g.textAlign = "center";
  g.textBaseline = "middle";
  g.fillStyle = "#ffffff";
  g.fillText(texto, 0, 2);
  g.restore();
}

export function pastillaDato(g, x, y, texto, { color = "#ffffff", acento = "#ff3b30", al = 1, tam = 62, sc = 1 } = {}) {
  if (al <= 0.005) return;
  g.save();
  g.translate(x, y);
  g.scale(sc, sc);
  g.globalAlpha *= al;
  g.font = `900 ${tam}px Figtree`;
  const mw = g.measureText(texto).width;
  const padX = 36, h = tam * 1.55, w = mw + padX * 2;
  g.save();
  g.shadowColor = "rgba(0,0,0,0.65)";
  g.shadowBlur = 24;
  g.shadowOffsetY = 8;
  redondo(g, -w / 2, -h / 2, w, h, 20);
  g.fillStyle = "rgba(10,14,24,0.88)";
  g.fill();
  g.restore();
  redondo(g, -w / 2, -h / 2, w, h, 20);
  g.strokeStyle = acento;
  g.lineWidth = 4;
  g.stroke();
  g.fillStyle = color;
  g.textAlign = "center";
  g.textBaseline = "middle";
  g.fillText(texto, 0, 2);
  g.restore();
}

const POLVO = (() => {
  const az = azar(77), arr = [];
  for (let i = 0; i < 42; i++) {
    arr.push({ x: az() * 1080, y: az() * 1920, r: 2 + az() * 5, vy: 12 + az() * 28, ph: az() * 6.28, al: 0.12 + az() * 0.25 });
  }
  return arr;
})();
export function polvo(g, t, color = "180,210,255", al = 1) {
  if (al <= 0.01) return;
  g.save();
  g.setTransform(1, 0, 0, 1, 0, 0);
  g.globalCompositeOperation = "lighter";
  for (const p of POLVO) {
    const yy = ((p.y - t * p.vy) % 1920 + 1920) % 1920;
    const xx = p.x + Math.sin(t * 0.9 + p.ph) * 18;
    g.fillStyle = `rgba(${color},${p.al * al})`;
    g.beginPath();
    g.arc(xx, yy, p.r, 0, Math.PI * 2);
    g.fill();
  }
  g.restore();
}
