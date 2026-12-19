// Plano 08 — Escena 5: Gancho a la Parte 2 (90 días, enemigo) y cierre (85.20 – 98.96 s, Frases 16–17)
// Frase 16: tarjeta misteriosa con reloj 90 DÍAS en rojo, barra de efectivo al límite, haz azul-dorado del enemigo y sello PARTE 2.
// Frase 17: regreso al ladrillo rojo clásico 3D rodeado de bloques de colores latiendo en «emprender».
import * as k from "#kit";
import { v } from "#voz";
import {
  COLORES, LISTA_LEGO, fondoSerie, vineta, veloSubtitulos,
  ladrillo3D, ladrillo2D, pastillaDato, polvo,
} from "../mundo.js";
import { sombraContacto } from "#piezas/objetos.js";

const F16 = v.frase(16);
const F17 = v.frase(17);

export const desde = F16.inicio;        // 85.20
export const entrada = "corte";

const T90 = F16.t("dias") - 0.5;        // ~87.90 («90 días»)
const Tdolar = F16.t("dolar");          // ~89.72
const Tenemigo = F16.t("enemigo");      // ~91.76
const Tparte2 = F16.t("parte");         // ~93.64
const Temprender = F17.t("emprender");  // ~97.14

export const momentos = {
  dias90: T90,
  dolar: Tdolar,
  enemigo: Tenemigo,
  parte2: Tparte2,
  emprender: Temprender,
};

// Bloques flotantes del cierre enlazando con el principio
const FLOTA = (() => {
  const az = k.azar(808);
  const arr = [];
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    arr.push({
      a,
      rx: 320 + az() * 85,
      ry: 240 + az() * 75,
      w: 115 + az() * 45,
      col: LISTA_LEGO[i % LISTA_LEGO.length],
      ph: az() * 6.28,
    });
  }
  return arr;
})();

export function dibuja(g, t) {
  const uF17 = k.suave(k.tramo(t, F17.inicio - 0.22, F17.inicio + 0.35));
  const u90 = k.entra(k.tramo(t, F16.inicio + 0.2, T90 + 0.45));
  const uDolar = k.suave(k.tramo(t, T90 + 0.2, Tdolar + 0.3));
  const uEnemigo = k.entra(k.tramo(t, Tenemigo - 0.45, Tenemigo + 0.35));
  const uParte2 = k.entra(k.tramo(t, Tparte2 - 0.18, Tparte2 + 0.32));

  fondoSerie(g, t, {
    tinte: uF17 > 0.3 ? "38,68,132" : (uEnemigo > 0.3 ? "42,84,158" : "58,28,44"),
    rojo: (1 - uEnemigo) * (1 - uF17) * u90 * 0.78,
    rejilla: 0.07,
  });
  polvo(g, t, uEnemigo > 0.3 ? "160,215,255" : "255,150,140", 0.8);

  // ---------------------------------------------------------------- FASE 16: Tarjeta misteriosa 90 DÍAS + Enemigo + PARTE 2
  if (uF17 < 0.995) {
    const al16 = 1 - uF17;
    const cx = 540, cy = 975;

    g.save();
    g.globalAlpha *= al16;

    // Tarjeta oscura de expediente secreto
    const cw = 740, ch = 680;
    g.save();
    g.shadowColor = "rgba(0,0,0,0.7)";
    g.shadowBlur = 40;
    g.shadowOffsetY = 18;
    k.redondo(g, cx - cw / 2, cy - ch / 2, cw, ch, 34);
    const tg = g.createLinearGradient(cx - cw / 2, cy - ch / 2, cx + cw / 2, cy + ch / 2);
    tg.addColorStop(0, "#141c2e");
    tg.addColorStop(1, "#0a0f1c");
    g.fillStyle = tg;
    g.fill();
    g.restore();

    k.redondo(g, cx - cw / 2, cy - ch / 2, cw, ch, 34);
    g.strokeStyle = uEnemigo > 0.3 ? "#38bdf8" : "#ff3b30";
    g.lineWidth = 4;
    g.stroke();

    // Reloj circular de cuenta regresiva (90 DÍAS)
    const ry = cy - 95, R = 152;
    g.beginPath(); g.arc(cx, ry, R, 0, Math.PI * 2);
    g.fillStyle = "rgba(5,9,18,0.85)"; g.fill();
    g.strokeStyle = "rgba(255,255,255,0.12)"; g.lineWidth = 16; g.stroke();

    // Arco de progreso en rojo que se recarga en azul-dorado en «enemigo»
    const frac = k.mez(0.85, 0.14, uDolar) + uEnemigo * 0.72;
    g.beginPath();
    g.arc(cx, ry, R, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * Math.min(0.98, frac));
    g.strokeStyle = uEnemigo > 0.35 ? "#38bdf8" : "#ff3b30";
    g.lineWidth = 16;
    g.lineCap = "round";
    g.stroke();

    // Número 90 DÍAS en el centro del reloj
    const dias = Math.round(k.mez(365, 90, u90));
    g.font = "900 104px Figtree";
    g.fillStyle = uEnemigo > 0.35 ? "#ffffff" : "#ff5a52";
    g.textAlign = "center";
    g.textBaseline = "middle";
    g.fillText(`${dias}`, cx, ry - 14);
    g.font = "800 32px Figtree";
    g.fillStyle = "rgba(255,255,255,0.78)";
    g.fillText("DÍAS", cx, ry + 56);

    // Barra de efectivo debajo del reloj
    const bx = cx - 250, by = cy + 125, bw = 500, bh = 36;
    k.redondo(g, bx, by, bw, bh, 18);
    g.fillStyle = "rgba(255,255,255,0.1)";
    g.fill();
    const nivel = Math.max(0.06, k.mez(0.65, 0.07, uDolar) + uEnemigo * 0.68);
    k.redondo(g, bx, by, bw * Math.min(1, nivel), bh, 18);
    g.fillStyle = uEnemigo > 0.35 ? "#22c55e" : "#ff3b30";
    g.fill();

    // Haz luminoso entrando desde el costado en «enemigo»
    const uHaz = k.pulso(t, Tenemigo + 0.05, 0.55);
    if (uHaz > 0.01) {
      k.fogonazo(g, cx, cy, k.tramo(t, Tenemigo - 0.1, Tenemigo + 0.6), "56,189,248");
    }

    // Sello grande PARTE 2 en «parte 2»
    if (uParte2 > 0.01) {
      pastillaDato(g, cx, cy + 250, "PARTE 2 · PRÓXIMAMENTE", {
        color: "#ffffff",
        acento: "#ff3b30",
        al: al16 * uParte2,
        tam: 44,
        sc: k.mez(0.84, 1, uParte2),
      });
    }
    g.restore();
  }

  // ---------------------------------------------------------------- FASE 17: Cierre — Ladrillo rojo clásico + bloques flotantes
  if (uF17 > 0.005) {
    const camDist = k.mez(11.8, 10.6, k.suave(k.tramo(t, F17.inicio, F17.fin)));
    const camAng = (t - F17.inicio) * 0.28;
    const cam = k.mira([Math.sin(camAng) * camDist, 4.1, Math.cos(camAng) * camDist], [0, 0, 0]);
    const late = k.pulso(t, Temprender + 0.1, 0.5);

    // Halo cálido detrás del ladrillo
    k.brillo(g, 540, 1010, 560 * (1 + late * 0.22), "255,190,70", (0.48 + 0.35 * late) * uF17);

    // Bloques flotantes en segundo plano (enlazando con el primer segundo del video)
    g.save();
    g.globalAlpha *= uF17 * 0.88;
    for (const f of FLOTA) {
      const a = f.a + (t - F17.inicio) * 0.25;
      const fx = 540 + Math.cos(a) * f.rx;
      const fy = 1010 + Math.sin(a) * f.ry + Math.sin(t * 2.4 + f.ph) * 14;
      ladrillo2D(g, fx, fy, f.w, f.w * 0.44, f.col, { ang: Math.sin(t + f.ph) * 0.25, al: uF17 * 0.85, tacos: 3 });
    }
    g.restore();

    // Gran ladrillo clásico rojo 3D en el centro
    sombraContacto(g, cam, { x: [-2.7, 2.7], z: [-1.5, 1.5], y: -1.1 }, { al: 0.55 * uF17 });
    ladrillo3D(g, cam, [0, -1.0 + late * 0.18, 0], [4.8, 1.85, 2.4], COLORES.rojo, { al: uF17, nx: 4, nz: 2, brillo: 0.48 });
  }

  veloSubtitulos(g, 0.56);
  vineta(g, 0.5);
}
