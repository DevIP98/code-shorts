// Plano 07 — Escena 4b: El ladrillo simple, Star Wars y el #1 mundial (73.44 – 85.20 s, Frases 14–15)
// Frase 14: gran ladrillo rojo 3D clásico desciende brillando en «ladrillo»; bloques grises se ensamblan en nave espacial en «Star Wars».
// Frase 15: torre verde/dorada de ladrillos sube como gráfica imparable hasta coronar #1 MUNDIAL en «grande».
import * as k from "#kit";
import { v } from "#voz";
import { COLORES, fondoSerie, vineta, veloSubtitulos, ladrillo3D, pastillaDato, polvo } from "../mundo.js";
import { caja, sombraContacto } from "#piezas/objetos.js";

const F14 = v.frase(14);
const F15 = v.frase(15);

export const desde = F14.inicio;        // 73.44
export const entrada = "corte";

const Tladrillo = F14.t("ladrillo");    // ~75.92
const Tmundos = F14.t("mundos");        // ~77.60
const Tstar = F14.t("star");            // ~78.80
const Tganar = F15.t("ganar");          // ~81.12
const Tgrande = F15.t("grande");        // ~83.68

export const momentos = {
  ladrillo: Tladrillo,
  starWars: Tstar,
  ganar: Tganar,
  grande: Tgrande,
};

// Estrellas para el momento Star Wars
const ESTRELLAS = (() => {
  const az = k.azar(707);
  const arr = [];
  for (let i = 0; i < 65; i++) {
    arr.push({ x: az() * 1080, y: 480 + az() * 1050, r: 1.5 + az() * 3.5, ph: az() * 6.28 });
  }
  return arr;
})();

// Bloques de la nave espacial geométrica de LEGO que se ensamblan en «mundos gigantes como Star Wars»
const NAVE = [
  // Fuselaje central gris claro
  { x: 0, y: 1.8, z: -0.4, tam: [1.5, 0.9, 3.8], col: [215, 222, 232], d: 0.0 },
  // Cabina oscura azulada
  { x: 0, y: 2.7, z: -0.2, tam: [1.1, 0.65, 1.5], col: [36, 48, 72], d: 0.12 },
  // Alas izquierda y derecha (en X)
  { x: -2.4, y: 2.35, z: -0.6, tam: [3.2, 0.38, 1.4], col: [200, 208, 220], d: 0.24 },
  { x: 2.4, y: 2.35, z: -0.6, tam: [3.2, 0.38, 1.4], col: [200, 208, 220], d: 0.28 },
  { x: -2.3, y: 1.45, z: -0.6, tam: [3.0, 0.38, 1.4], col: [185, 194, 208], d: 0.36 },
  { x: 2.3, y: 1.45, z: -0.6, tam: [3.0, 0.38, 1.4], col: [185, 194, 208], d: 0.40 },
  // Detalles rojos en las alas
  { x: -2.8, y: 2.68, z: -0.6, tam: [1.0, 0.25, 0.7], col: COLORES.rojo, d: 0.48 },
  { x: 2.8, y: 2.68, z: -0.6, tam: [1.0, 0.25, 0.7], col: COLORES.rojo, d: 0.52 },
];

export function dibuja(g, t) {
  const tAnim = Math.min(t, 84.56); // reposo antes del corte a Escena 5
  const uF15 = k.suave(k.tramo(t, F15.inicio - 0.18, F15.inicio + 0.38));
  const uLadrillo = k.entra(k.tramo(t, F14.inicio, Tladrillo + 0.4));
  const uNave = k.entra(k.tramo(t, Tmundos - 0.15, Tstar + 0.45));
  const uTorre = k.entra(k.tramo(tAnim, F15.inicio + 0.1, Tgrande + 0.25));
  const uGrande = k.entra(k.tramo(tAnim, Tgrande - 0.15, Tgrande + 0.4));

  fondoSerie(g, t, {
    tinte: uF15 > 0.3 ? "24,96,64" : "34,62,126",
    verde: uF15 * 0.9,
    rejilla: 0.06,
  });

  // Estrellas en el fondo en «mundos gigantes como Star Wars»
  if (uNave > 0.01 && uF15 < 0.98) {
    g.save();
    g.globalAlpha *= uNave * (1 - uF15);
    for (const s of ESTRELLAS) {
      const b = 0.55 + 0.45 * Math.sin(t * 4 + s.ph);
      g.fillStyle = `rgba(255,250,235,${b})`;
      g.beginPath();
      g.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      g.fill();
    }
    g.restore();
  }
  polvo(g, tAnim, uF15 > 0.3 ? "130,255,180" : "255,220,140", 0.7);

  // ---------------------------------------------------------------- FASE 14: El ladrillo simple + Nave de bloques Star Wars
  if (uF15 < 0.995) {
    const al14 = 1 - uF15;
    const angCam = k.mez(-0.45, 0.35, k.suave(k.tramo(t, F14.inicio, F15.inicio)));
    const dist = k.mez(10.5, 13.8, uNave);
    const cam = k.mira([Math.sin(angCam) * dist, 4.2, Math.cos(angCam) * dist], [0, 0.4, 0]);

    // Halo dorado brillante detrás del ladrillo clásico
    k.brillo(g, 540, 1060, 520, "255,200,80", 0.48 * uLadrillo * al14);

    const cosas = [];
    // Gran ladrillo rojo clásico en el centro (baja suavemente al centro)
    const ly = k.mez(2.4, -1.35, uLadrillo);
    const pL = k.proyecta(cam, [0, ly + 0.8, 0]);
    if (pL) {
      cosas.push({
        z: pL.z,
        dibuja: () => {
          sombraContacto(g, cam, { x: [-2.6, 2.6], z: [-1.4, 1.4], y: -1.45 }, { al: 0.5 * uLadrillo * al14 });
          ladrillo3D(g, cam, [0, ly, 0], [4.6, 1.75, 2.3], COLORES.rojo, { al: al14, nx: 4, nz: 2, brillo: 0.45 });
        },
      });
    }

    // Nave espacial ensamblándose encima en «mundos gigantes como Star Wars»
    if (uNave > 0.01) {
      for (const p of NAVE) {
        const up = k.entra(k.tramo(uNave, p.d * 0.65, p.d * 0.65 + 0.42));
        if (up <= 0.01) continue;
        const bx = p.x * k.mez(2.1, 1, up);
        const by = p.y + (1 - up) * 4.5 + Math.sin(t * 2.5) * 0.12;
        const bz = p.z;
        const q = k.proyecta(cam, [bx, by, bz]);
        if (!q) continue;
        cosas.push({
          z: q.z,
          dibuja: () => caja(g, cam, {
            x: [bx - p.tam[0] / 2, bx + p.tam[0] / 2],
            y: [by - p.tam[1] / 2, by + p.tam[1] / 2],
            z: [bz - p.tam[2] / 2, bz + p.tam[2] / 2],
          }, p.col, { al: al14 * up, bisel: 0.8, brillo: 0.35 }),
        });
      }
    }
    k.deLejosACerca(cosas);

    // Destello de motores / hiperespacio en «Star Wars»
    const uStarPulso = k.pulso(t, Tstar + 0.12, 0.45);
    if (uStarPulso > 0.01) {
      k.brillo(g, 540, 810, 480, "110,200,255", 0.72 * uStarPulso * al14);
    }
  }

  // ---------------------------------------------------------------- FASE 15: Torre de ladrillos creciendo al #1 MUNDIAL
  if (uF15 > 0.005) {
    const camY = k.mez(2.2, 5.2, uTorre);
    const cam = k.mira([3.6, camY, 13.5], [0, k.mez(-1.5, 1.2, uTorre), 0]);

    // 4 columnas tipo gráfica hecha de ladrillos LEGO subiendo de izq a der
    const cols = [
      { x: -3.2, pisos: 2, col: COLORES.azul, t0: 0.0 },
      { x: -1.05, pisos: 4, col: COLORES.amarillo, t0: 0.14 },
      { x: 1.1, pisos: 6, col: COLORES.verde, t0: 0.28 },
      { x: 3.25, pisos: 8, col: [250, 204, 21], t0: 0.42 }, // La columna #1 dorada
    ];

    const cosas = [];
    for (const c of cols) {
      for (let i = 0; i < c.pisos; i++) {
        const uB = k.entra(k.tramo(uTorre, c.t0 + i * 0.055, c.t0 + i * 0.055 + 0.2));
        if (uB <= 0.01) continue;
        const by = -4.0 + i * 0.98 + (1 - uB) * 3.5;
        const q = k.proyecta(cam, [c.x, by + 0.5, 0]);
        if (!q) continue;
        cosas.push({
          z: q.z,
          dibuja: () => ladrillo3D(g, cam, [c.x, by, 0], [1.85, 0.92, 1.35], c.col, { al: uF15 * uB, nx: 2, nz: 2, brillo: 0.36 }),
        });
      }
    }
    k.deLejosACerca(cosas);

    // Destello y pastilla #1 MUNDIAL en «grande»
    if (uGrande > 0.01) {
      k.brillo(g, 680, 740, 420, "250,204,21", 0.65 * uGrande * uF15);
      pastillaDato(g, 540, 1345, "#1 MUNDIAL", {
        color: "#ffffff",
        acento: "#22c55e",
        al: uF15 * uGrande,
        tam: 64,
        sc: k.mez(0.84, 1, uGrande),
      });
    }
  }

  veloSubtitulos(g, 0.56);
  vineta(g, 0.5);
}
