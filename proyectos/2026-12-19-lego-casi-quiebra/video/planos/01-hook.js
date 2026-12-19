// Plano 01 — Escena 1: El hook (0.00 – 14.48 s, Frases 1–3)
// 1) Fotograma 0: gran torre 3D de ladrillos LEGO resquebrajándose y cayendo hacia la cámara + entra PARTE 1.
//    En «quebrar» grieta roja y desplome; en «mitad» haz de corte barre la mitad derecha de las piezas.
// 2) Frase 2: avalancha de cajas/bloques raros sepultando el ladrillo clásico rojo; en «mata» alerta roja.
// 3) Frase 3: la avalancha se abre y una balanza dorada inclina el peso hacia un solo ladrillo brillante en «menos».
import * as k from "#kit";
import { v } from "#voz";
import {
  COLORES, LISTA_LEGO, fondoSerie, vineta, veloSubtitulos,
  ladrillo3D, ladrillo2D, rotuloParte, polvo,
} from "../mundo.js";
import { caja, sombraContacto } from "#piezas/objetos.js";

export const desde = 0;
export const entrada = "corte";

const F1 = v.frase(1);
const F2 = v.frase(2);
const F3 = v.frase(3);

const Tquebrar = F1.t("quebrar");     // ~1.44
const Tmitad = F1.t("mitad");         // ~3.52
const Tvender = F2.t("vender");       // ~6.28
const Tproductos = F2.t("productos"); // ~7.92
const Tmata = F2.t("mata");           // ~10.32
const Tcomo = F3.inicio;              // ~11.28
const Tmenos = F3.t("menos");         // ~12.64

// Exportamos momentos clave para sonidos.js
export const momentos = {
  quebrar: Tquebrar,
  mitad: Tmitad,
  mata: Tmata,
  balanza: Tcomo + 0.15,
  menos: Tmenos,
};

// Torre inicial de ladrillos LEGO (en 3D)
const TORRE = (() => {
  const az = k.azar(101);
  const arr = [];
  const filas = 7;
  for (let fy = 0; fy < filas; fy++) {
    const cols = 3;
    for (let cx = 0; cx < cols; cx++) {
      const side = cx === 0 ? -1 : cx === 1 ? 0 : 1;
      const x = (cx - 1) * 2.55 + (fy % 2 ? 0.35 : -0.35);
      const y = fy * 1.15 - 3.6;
      const z = (az() - 0.5) * 1.1;
      const col = LISTA_LEGO[(fy * 3 + cx) % LISTA_LEGO.length];
      arr.push({
        x, y, z, col,
        ladoDer: x >= 0.15,
        vx: (x * 0.75 + (az() - 0.5) * 1.6),
        vy: -1.8 - az() * 2.2,
        vz: 1.4 + az() * 3.0,
        retardo: (filas - 1 - fy) * 0.08 + az() * 0.12,
      });
    }
  }
  return arr;
})();

// Piezas volando en primer plano desde fotograma 0 (sensación de caída inmediata)
const VOLANDO = (() => {
  const az = k.azar(202);
  const arr = [];
  for (let i = 0; i < 14; i++) {
    arr.push({
      x0: 140 + az() * 800,
      y0: 520 + az() * 680,
      vx: (az() - 0.5) * 320,
      vy: 260 + az() * 440,
      ang0: (az() - 0.5) * 1.2,
      vang: (az() - 0.5) * 2.4,
      w: 110 + az() * 90,
      col: LISTA_LEGO[i % LISTA_LEGO.length],
      ladoDer: i % 2 === 1,
    });
  }
  return arr;
})();

// Cajas y productos raros que se apilan en Frase 2
const PILA = (() => {
  const az = k.azar(303);
  const arr = [];
  const tonos = [
    [168, 74, 210], [235, 118, 42], [46, 170, 198], [218, 66, 134],
    [136, 144, 160], [210, 180, 56], [88, 120, 210], [186, 88, 78],
  ];
  for (let i = 0; i < 24; i++) {
    const fila = Math.floor(i / 4);
    const col = i % 4;
    const x = (col - 1.5) * 2.3 + (az() - 0.5) * 0.7;
    const y = -3.4 + fila * 1.25;
    const z = -1.6 + (az() - 0.5) * 2.4;
    const w = 1.6 + az() * 0.9;
    const h = 1.0 + az() * 0.55;
    const d = 1.3 + az() * 0.7;
    arr.push({
      x, y, z, w, h, d,
      color: tonos[i % tonos.length],
      tIn: Tvender + (i / 24) * (Tmata - Tvender - 0.55),
      lado: x < 0 ? -1 : 1,
    });
  }
  return arr;
})();

function dibujaBalanza(g, t, uEntra, uInclina, uBrillo) {
  if (uEntra <= 0.005) return;
  g.save();
  g.setTransform(1, 0, 0, 1, 0, 0);
  g.globalAlpha *= uEntra;

  const cx = 540;
  const cyBase = 1360 + (1 - uEntra) * 180;
  const cyPivote = cyBase - 390;

  // Pedestal metálico dorado-oscuro
  const ped = g.createLinearGradient(cx - 110, cyBase, cx + 110, cyBase);
  ped.addColorStop(0, "#3a3f4e");
  ped.addColorStop(0.5, "#8b95ab");
  ped.addColorStop(1, "#2a2f3c");
  g.fillStyle = ped;
  k.redondo(g, cx - 120, cyBase - 32, 240, 38, 12);
  g.fill();
  g.fillRect(cx - 16, cyPivote, 32, cyBase - cyPivote - 28);

  // Ángulo de inclinación: empieza levemente inclinado a la izquierda (muchas cajas)
  // y en «menos» se inclina fuerte a la derecha (un solo ladrillo rojo brillante pesa más)
  const ang = k.mez(-0.18, 0.28, uInclina);
  const brazo = 310;
  const lx = cx - Math.cos(ang) * brazo, ly = cyPivote - Math.sin(ang) * brazo;
  const rx = cx + Math.cos(ang) * brazo, ry = cyPivote + Math.sin(ang) * brazo;

  // Viga dorada
  g.save();
  g.translate(cx, cyPivote);
  g.rotate(ang);
  const vg = g.createLinearGradient(-brazo, -12, brazo, 12);
  vg.addColorStop(0, "#b8892a");
  vg.addColorStop(0.5, "#fde074");
  vg.addColorStop(1, "#a67820");
  g.fillStyle = vg;
  k.redondo(g, -brazo - 16, -12, brazo * 2 + 32, 24, 12);
  g.fill();
  g.restore();

  // Pivote central
  g.beginPath();
  g.arc(cx, cyPivote, 24, 0, Math.PI * 2);
  g.fillStyle = "#fde074";
  g.fill();
  g.strokeStyle = "#5c4212";
  g.lineWidth = 4;
  g.stroke();

  // Cadenas y platillos
  const dibujaPlatillo = (px, py, esDer) => {
    const pyPlat = py + 175;
    g.strokeStyle = "rgba(235,205,120,0.85)";
    g.lineWidth = 4;
    g.beginPath();
    g.moveTo(px, py); g.lineTo(px - 115, pyPlat);
    g.moveTo(px, py); g.lineTo(px + 115, pyPlat);
    g.stroke();

    // Platillo
    const pg = g.createLinearGradient(px - 135, pyPlat, px + 135, pyPlat);
    pg.addColorStop(0, "#7c5e22"); pg.addColorStop(0.5, "#f5d061"); pg.addColorStop(1, "#6b4f1b");
    g.fillStyle = pg;
    g.beginPath();
    g.moveTo(px - 135, pyPlat);
    g.lineTo(px + 135, pyPlat);
    g.quadraticCurveTo(px + 100, pyPlat + 38, px, pyPlat + 38);
    g.quadraticCurveTo(px - 100, pyPlat + 38, px - 135, pyPlat);
    g.closePath();
    g.fill();

    if (!esDer) {
      // Lado izquierdo: montón gris apagado de muchas piezas raras
      const grises = [[96, 102, 114], [78, 84, 96], [116, 122, 134], [86, 92, 104]];
      const piezas = [
        [-60, -28, 88, 34, -0.08], [32, -26, 82, 32, 0.1], [-18, -60, 90, 34, 0.05],
        [-52, -92, 74, 30, -0.14], [38, -88, 78, 30, 0.12], [0, -120, 72, 28, -0.05],
      ];
      piezas.forEach(([ox, oy, w, h, a], idx) => {
        ladrillo2D(g, px + ox, pyPlat + oy, w, h, grises[idx % grises.length], { ang: a, tacos: 3, brillo: 0.08 });
      });
    } else {
      // Lado derecho: UN solo ladrillo rojo clásico radiante
      if (uBrillo > 0.01) {
        k.brillo(g, px, pyPlat - 52, 340 * (0.85 + 0.25 * uBrillo), "255,210,80", 0.72 * uBrillo);
        k.brillo(g, px, pyPlat - 52, 220, "255,70,50", 0.45 * uBrillo);
      }
      ladrillo2D(g, px, pyPlat - 44, 186, 78, COLORES.rojo, { tacos: 4, brillo: 0.42 });
    }
  };

  dibujaPlatillo(lx, ly, false);
  dibujaPlatillo(rx, ry, true);
  g.restore();
}

export function dibuja(g, t) {
  // Fases dentro del plano 01
  const uQuiebra = k.entra(k.tramo(t, Tquebrar - 0.1, Tquebrar + 0.9));
  const uCorte = k.suave(k.tramo(t, Tmitad - 0.08, Tmitad + 0.45));
  const uF2 = k.suave(k.tramo(t, F2.inicio - 0.35, F2.inicio + 0.15));
  const uMata = k.suave(k.tramo(t, Tmata - 0.12, Tmata + 0.35));
  const uF3 = k.suave(k.tramo(t, Tcomo - 0.08, Tcomo + 0.48));
  const uMenos = k.entra(k.tramo(t, Tmenos - 0.06, Tmenos + 0.52));

  // Reposo final antes del corte (13.85..14.48)
  const pulsoRojo = Math.max(
    uQuiebra * (1 - uF2) * (0.65 + 0.2 * Math.sin(t * 7)),
    uMata * (1 - uF3) * 0.95
  );

  fondoSerie(g, t, {
    tinte: uF3 > 0.3 ? "48,76,136" : "34,58,118",
    rojo: pulsoRojo,
    rejilla: 0.07,
  });
  polvo(g, t, pulsoRojo > 0.3 ? "255,140,120" : "180,210,255", 0.85);

  // ---------------------------------------------------------------- FASE 1: Torre desplomándose (0 .. F2.inicio)
  if (uF2 < 0.995) {
    const alF1 = 1 - uF2;
    const dist = k.mez(12.2, 16.5, k.suave(k.tramo(t, 0, F2.inicio)));
    const camY = k.mez(3.2, 4.4, k.suave(k.tramo(t, 0, F2.inicio)));
    const cam = k.mira([Math.sin(t * 0.45) * 1.4, camY, dist], [0, -0.4, 0]);

    const cosas = [];
    for (const b of TORRE) {
      // Movimiento desde fotograma 0: vibración y resquebrajamiento sin salirse de pantalla
      const vib = Math.sin(t * 9 + b.retardo * 14) * 0.06 * (1 - uCorte);
      const sepQ = k.entra(k.tramo(t, Tquebrar - 0.05, Tquebrar + 0.85));
      let bx = b.x + b.vx * 0.28 * sepQ + vib;
      let by = b.y - 0.35 * sepQ - b.retardo * 0.45 * sepQ;
      let bz = b.z + b.vz * 0.12 * sepQ;
      let al = alF1;

      // En «mitad», la mitad derecha se barre fuera hacia la derecha y la izquierda se ilumina y se queda firme
      if (b.ladoDer && uCorte > 0.001) {
        bx += uCorte * 14;
        by -= uCorte * 1.5;
        al *= 1 - uCorte;
      } else if (!b.ladoDer && uCorte > 0.001) {
        bx += k.mez(0, 0.8, uCorte);
      }
      if (al <= 0.01) continue;
      const p = k.proyecta(cam, [bx, by + 0.5, bz]);
      if (!p) continue;
      cosas.push({
        z: p.z,
        dibuja: () => ladrillo3D(g, cam, [bx, by, bz], [2.3, 1.05, 1.45], b.col, { al, nx: 4, nz: 2, brillo: 0.36 }),
      });
    }
    k.deLejosACerca(cosas);

    // Bloques en primer plano cayendo desde fotograma 0 (acción inmediata)
    g.save();
    g.setTransform(1, 0, 0, 1, 0, 0);
    for (const v0 of VOLANDO) {
      const dt = t;
      let x = v0.x0 + v0.vx * dt;
      let y = v0.y0 + v0.vy * dt + 140 * dt * dt;
      let al = alF1 * (1 - k.tramo(t, 3.8, 4.9));
      if (v0.ladoDer && uCorte > 0.001) {
        x += uCorte * 560;
        al *= 1 - uCorte;
      }
      if (y > 2050 || al <= 0.01) continue;
      ladrillo2D(g, x, y, v0.w, v0.w * 0.44, v0.col, { ang: v0.ang0 + v0.vang * dt, al, tacos: 3 });
    }

    // Fogonazo y grieta roja en «quebrar»
    const uFog = k.tramo(t, Tquebrar - 0.05, Tquebrar + 0.65);
    if (uFog > 0 && uFog < 1) {
      k.fogonazo(g, 540, 1020, uFog, "255,70,50");
    }

    // Haz vertical de corte en «mitad»
    const uHaz = k.pulso(t, Tmitad + 0.06, 0.38);
    if (uHaz > 0.01 && alF1 > 0.05) {
      g.save();
      g.globalCompositeOperation = "lighter";
      g.globalAlpha *= uHaz * alF1;
      const hx = 540 + uCorte * 90;
      const hg = g.createLinearGradient(hx - 60, 0, hx + 60, 0);
      hg.addColorStop(0, "rgba(255,59,48,0)");
      hg.addColorStop(0.5, "rgba(255,240,220,0.95)");
      hg.addColorStop(1, "rgba(255,59,48,0)");
      g.fillStyle = hg;
      g.fillRect(hx - 60, 520, 120, 960);
      g.restore();
    }
    g.restore();
  }

  // ---------------------------------------------------------------- FASE 2: Avalancha de productos aplastando el ladrillo (F2..F3)
  if (uF2 > 0.005 && uF3 < 0.995) {
    const alF2 = uF2 * (1 - uF3);
    const zCam = k.mez(13.0, 18.2, k.suave(k.tramo(t, Tvender, Tmata)));
    const cam = k.mira([0, 4.2, zCam], [0, -0.5, 0]);

    const cosas = [];
    // Pedestal y ladrillo rojo clásico en el centro (que queda sepultado)
    const pCen = k.proyecta(cam, [0, -2.5, 0]);
    if (pCen) {
      cosas.push({
        z: pCen.z + 0.2,
        dibuja: () => {
          sombraContacto(g, cam, { x: [-2.2, 2.2], z: [-1.4, 1.4], y: -3.55 }, { al: 0.55 * alF2 });
          ladrillo3D(g, cam, [0, -3.5, 0], [3.6, 1.5, 2.0], COLORES.rojo, { al: alF2, brillo: 0.42 });
        },
      });
    }

    // Cajas/productos cayendo y sepultando el centro; al entrar F3 se abren hacia los lados
    for (const c of PILA) {
      const uIn = k.entra(k.tramo(t, c.tIn, c.tIn + 0.42));
      if (uIn <= 0.005) continue;
      const abre = uF3 * 9.5 * c.lado;
      const cx = c.x + abre;
      const cy = c.y + (1 - uIn) * 11;
      const cz = c.z;
      const p = k.proyecta(cam, [cx, cy + c.h * 0.5, cz]);
      if (!p) continue;
      // En «mata», las cajas se oscurecen con tinte rojo opresivo
      const col = uMata > 0.01
        ? [
            Math.round(k.mez(c.color[0], 110, uMata * 0.65)),
            Math.round(k.mez(c.color[1], 32, uMata * 0.65)),
            Math.round(k.mez(c.color[2], 38, uMata * 0.65)),
          ]
        : c.color;
      cosas.push({
        z: p.z,
        dibuja: () => caja(g, cam, {
          x: [cx - c.w / 2, cx + c.w / 2],
          y: [cy, cy + c.h],
          z: [cz - c.d / 2, cz + c.d / 2],
        }, col, { al: alF2 * uIn, bisel: 0.65, borde: "rgba(0,0,0,0.35)" }),
      });
    }
    k.deLejosACerca(cosas);

    // Pulso de alerta en «mata»
    const uPM = k.pulso(t, Tmata + 0.08, 0.55);
    if (uPM > 0.01) {
      g.save();
      g.setTransform(1, 0, 0, 1, 0, 0);
      k.brillo(g, 540, 1020, 680, "255,40,36", 0.55 * uPM * alF2);
      g.restore();
    }
  }

  // ---------------------------------------------------------------- FASE 3: La balanza («¿Cómo es posible que vender menos lo salvara?»)
  if (uF3 > 0.005) {
    dibujaBalanza(g, t, uF3, uMenos, uMenos);
  }

  // Rótulo PARTE 1 en el primer segundo
  rotuloParte(g, "PARTE 1", t, 0.05, 2.75);

  veloSubtitulos(g, 0.55);
  vineta(g, 0.52);
}
