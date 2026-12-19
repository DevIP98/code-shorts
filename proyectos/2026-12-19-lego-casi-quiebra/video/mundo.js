// Mundo compartido de la serie «Marcas que casi quiebran y se salvaron» (Parte 1: LEGO).
// Paleta de la serie: bóveda corporativa oscura (carbón / azul noche), acento rojo #FF3B30,
// verde esmeralda #22C55E, dorado #FACC15, y colores plásticos vivos de ladrillos LEGO.
import * as k from "#kit";
import { caja, proy, poli, sombraContacto } from "#piezas/objetos.js";

const { azar, mez, tramo, suave, entra, sale, redondo } = k;

export const COLORES = {
  rojo: [226, 38, 34],
  rojoMarca: [255, 59, 48],
  amarillo: [248, 202, 24],
  azul: [24, 114, 218],
  verde: [34, 178, 86],
  naranja: [244, 128, 28],
  morado: [148, 72, 214],
  gris: [118, 126, 142],
  blanco: [238, 242, 248],
  oscuro: [34, 40, 54],
};

export const LISTA_LEGO = [
  COLORES.rojo,
  COLORES.amarillo,
  COLORES.azul,
  COLORES.verde,
  COLORES.naranja,
];

// ---------------------------------------------------------------- fondo de la serie
// Fondo oscuro profundo con luz cenital, textura suave y rejilla sutil de estudio/bóveda.
export function fondoSerie(g, t, { tinte = "36,68,128", rojo = 0, verde = 0, rejilla = 0.08 } = {}) {
  g.save();
  g.setTransform(1, 0, 0, 1, 0, 0);
  const bg = g.createLinearGradient(0, 0, 0, 1920);
  bg.addColorStop(0, "#070b14");
  bg.addColorStop(0.5, "#0c1322");
  bg.addColorStop(1, "#05070e");
  g.fillStyle = bg;
  g.fillRect(0, 0, 1080, 1920);

  // Luz ambiente principal
  const l1 = g.createRadialGradient(540, 880, 80, 540, 940, 1150);
  l1.addColorStop(0, `rgba(${tinte},0.38)`);
  l1.addColorStop(0.6, `rgba(${tinte},0.10)`);
  l1.addColorStop(1, "rgba(0,0,0,0)");
  g.fillStyle = l1;
  g.fillRect(0, 0, 1080, 1920);

  // Tinte de crisis (rojo)
  if (rojo > 0.01) {
    const lr = g.createRadialGradient(540, 960, 60, 540, 960, 1100);
    lr.addColorStop(0, `rgba(255,59,48,${0.34 * rojo})`);
    lr.addColorStop(0.6, `rgba(200,20,20,${0.12 * rojo})`);
    lr.addColorStop(1, "rgba(0,0,0,0)");
    g.fillStyle = lr;
    g.fillRect(0, 0, 1080, 1920);
  }

  // Tinte de rescate/éxito (verde)
  if (verde > 0.01) {
    const lv = g.createRadialGradient(540, 920, 60, 540, 960, 1100);
    lv.addColorStop(0, `rgba(34,197,94,${0.30 * verde})`);
    lv.addColorStop(0.6, `rgba(16,140,70,${0.10 * verde})`);
    lv.addColorStop(1, "rgba(0,0,0,0)");
    g.fillStyle = lv;
    g.fillRect(0, 0, 1080, 1920);
  }

  // Rejilla sutil arquitectónica
  if (rejilla > 0.005) {
    g.strokeStyle = `rgba(180,210,255,${rejilla})`;
    g.lineWidth = 1.5;
    const paso = 90;
    g.beginPath();
    for (let x = 0; x <= 1080; x += paso) { g.moveTo(x, 0); g.lineTo(x, 1920); }
    for (let y = 0; y <= 1920; y += paso) { g.moveTo(0, y); g.lineTo(1080, y); }
    g.stroke();
  }

  // Textura sutil para que no sea plano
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

// Velo suave detrás de los subtítulos (y = 318..482)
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

// ---------------------------------------------------------------- ladrillo LEGO 3D
// Dibuja un ladrillo LEGO 3D con cuerpo biselado (piezas/objetos.js) y sus tacos cilíndricos arriba.
// pos: [cx, yBase, cz], tam: [ancho, alto, fondo], color: [r,g,b]
export function ladrillo3D(g, cam, pos, tam, color, op = {}) {
  const [cx, y0, cz] = pos;
  const [W, H, D] = tam;
  const al = op.al ?? 1;
  if (al <= 0.004) return;
  const nx = op.nx ?? 4, nz = op.nz ?? 2;
  const box = { x: [cx - W / 2, cx + W / 2], y: [y0, y0 + H], z: [cz - D / 2, cz + D / 2] };

  g.save();
  g.globalAlpha *= al;
  if (op.sombra) {
    sombraContacto(g, cam, { x: box.x, z: box.z, y: y0 + 0.01 }, { al: 0.45, blur: 18 });
  }
  caja(g, cam, box, color, { bisel: 0.85, brillo: op.brillo ?? 0.28, borde: "rgba(0,0,0,0.22)", bordeAncho: 1.5 });

  // Tacos cilíndricos encima (si la cámara ve la cara superior)
  if (cam.p[1] > y0 + H * 0.65) {
    const pasoX = W / nx, pasoZ = D / nz;
    const rTaco = Math.min(pasoX, pasoZ) * 0.30;
    const hTaco = H * 0.24;
    const tacos = [];
    for (let ix = 0; ix < nx; ix++) {
      for (let iz = 0; iz < nz; iz++) {
        const tx = cx - W / 2 + pasoX * (ix + 0.5);
        const tz = cz - D / 2 + pasoZ * (iz + 0.5);
        const qBase = k.proyecta(cam, [tx, y0 + H, tz]);
        const qTop = k.proyecta(cam, [tx, y0 + H + hTaco, tz]);
        if (!qBase || !qTop) continue;
        tacos.push({ z: qBase.z, tx, tz, qBase, qTop });
      }
    }
    tacos.sort((a, b) => b.z - a.z);
    const rgb = (c, m) => `rgb(${Math.min(255, Math.round(c[0] * m))},${Math.min(255, Math.round(c[1] * m))},${Math.min(255, Math.round(c[2] * m))})`;
    for (const tc of tacos) {
      const rx = (k.F * rTaco) / tc.qBase.z;
      const ry = rx * 0.42;
      const bx = tc.qBase.x, by = tc.qBase.y, tx = tc.qTop.x, ty = tc.qTop.y;
      if (rx < 1.5) continue;
      // Cuerpo del cilindro
      g.beginPath();
      g.ellipse(bx, by, rx, ry, 0, 0, Math.PI);
      g.lineTo(tx - rx, ty);
      g.ellipse(tx, ty, rx, ry, 0, Math.PI, 0, true);
      g.closePath();
      const cg = g.createLinearGradient(tx - rx, ty, tx + rx, ty);
      cg.addColorStop(0, rgb(color, 1.12));
      cg.addColorStop(0.45, rgb(color, 0.92));
      cg.addColorStop(1, rgb(color, 0.55));
      g.fillStyle = cg;
      g.fill();
      g.strokeStyle = "rgba(0,0,0,0.28)";
      g.lineWidth = Math.max(1, rx * 0.06);
      g.stroke();

      // Tapa superior del taco
      g.beginPath();
      g.ellipse(tx, ty, rx, ry, 0, 0, Math.PI * 2);
      const tg = g.createLinearGradient(tx - rx, ty - ry, tx + rx, ty + ry);
      tg.addColorStop(0, rgb(color, 1.28));
      tg.addColorStop(1, rgb(color, 0.95));
      g.fillStyle = tg;
      g.fill();
      g.strokeStyle = "rgba(255,255,255,0.42)";
      g.lineWidth = Math.max(1, rx * 0.06);
      g.stroke();
    }
  }
  g.restore();
}

// ---------------------------------------------------------------- ladrillo LEGO 2D (para primer plano / elementos flotantes)
export function ladrillo2D(g, x, y, w, h, color, { ang = 0, al = 1, tacos = 4, brillo = 0.25 } = {}) {
  if (al <= 0.004) return;
  const rgb = (c, m) => `rgb(${Math.min(255, Math.round(c[0] * m))},${Math.min(255, Math.round(c[1] * m))},${Math.min(255, Math.round(c[2] * m))})`;
  g.save();
  g.translate(x, y);
  g.rotate(ang);
  g.globalAlpha *= al;

  // Sombra exterior
  g.save();
  g.shadowColor = "rgba(0,0,0,0.55)";
  g.shadowBlur = h * 0.28;
  g.shadowOffsetY = h * 0.14;
  redondo(g, -w / 2, -h / 2, w, h, h * 0.12);
  const bg = g.createLinearGradient(-w / 2, -h / 2, w / 2, h / 2);
  bg.addColorStop(0, rgb(color, 1.18));
  bg.addColorStop(0.55, rgb(color, 0.95));
  bg.addColorStop(1, rgb(color, 0.65));
  g.fillStyle = bg;
  g.fill();
  g.restore();

  // Tacos superiores
  const tw = (w / tacos) * 0.56, th = h * 0.24;
  for (let i = 0; i < tacos; i++) {
    const tx = -w / 2 + (w / tacos) * (i + 0.5) - tw / 2;
    const ty = -h / 2 - th + 2;
    redondo(g, tx, ty, tw, th, th * 0.25);
    const tg = g.createLinearGradient(tx, ty, tx + tw, ty);
    tg.addColorStop(0, rgb(color, 1.25));
    tg.addColorStop(0.6, rgb(color, 0.95));
    tg.addColorStop(1, rgb(color, 0.62));
    g.fillStyle = tg;
    g.fill();
    g.strokeStyle = "rgba(255,255,255,0.32)";
    g.lineWidth = 2;
    g.stroke();
  }

  // Brillo plástico diagonal
  if (brillo > 0) {
    g.save();
    redondo(g, -w / 2, -h / 2, w, h, h * 0.12);
    g.clip();
    const sg = g.createLinearGradient(-w / 2, -h / 2, w / 2, h / 2);
    sg.addColorStop(0, `rgba(255,255,255,${brillo})`);
    sg.addColorStop(0.35, "rgba(255,255,255,0)");
    sg.addColorStop(1, "rgba(0,0,0,0.22)");
    g.fillStyle = sg;
    g.fillRect(-w / 2, -h / 2, w, h);
    g.restore();
  }

  // Borde biselado
  redondo(g, -w / 2, -h / 2, w, h, h * 0.12);
  g.strokeStyle = "rgba(255,255,255,0.26)";
  g.lineWidth = 2.5;
  g.stroke();
  g.restore();
}

// ---------------------------------------------------------------- rótulo de serie «PARTE N»
// Entra grande en el primer segundo, debajo del subtítulo (y=560) para nunca solaparse.
export function rotuloParte(g, texto, t, tIn = 0.05, tOut = 2.6) {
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
  // Sombra + fondo rojo de marca
  g.save();
  g.shadowColor = "rgba(255,59,48,0.55)";
  g.shadowBlur = 28;
  redondo(g, -w / 2, -h / 2, w, h, 16);
  const bg = g.createLinearGradient(-w / 2, -h / 2, w / 2, h / 2);
  bg.addColorStop(0, "#ff4b40");
  bg.addColorStop(1, "#cc1e15");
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

// ---------------------------------------------------------------- pastilla de dato grande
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

// Partículas sutiles flotantes de ambiente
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
