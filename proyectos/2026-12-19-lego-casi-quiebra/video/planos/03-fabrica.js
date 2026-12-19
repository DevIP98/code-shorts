// Plano 03 — Escena 2b: Fábrica de 13,000+ moldes, billetes quemándose y deuda de -$800M (24.96 – 41.68 s, Frases 6–8)
// Frase 6: prensa metálica escupiendo cascada de piezas raras; contador corre a 13,000+; piezas a cajón gris en «sola vez».
// Frase 7: estanterías de bodega llenas de moldes; billetes salen volando y se tiñen de rojo en «fortuna» / «desangrarse».
// Frase 8: gráfica roja cae en picada a -$800M y reloj girando con -$1M / DÍA.
import * as k from "#kit";
import { v } from "#voz";
import { COLORES, LISTA_LEGO, fondoSerie, vineta, veloSubtitulos, pastillaDato, polvo } from "../mundo.js";

const F6 = v.frase(6);
const F7 = v.frase(7);
const F8 = v.frase(8);

export const desde = F6.inicio;        // 24.96
export const entrada = "corte";

const T13k = F6.t("mas") + 0.35;       // ~27.12 («13,000»)
const Tsola = F6.t("sola");            // ~29.44
const Tfortuna = F7.t("fortuna");      // ~32.00
const Tdesang = F7.t("desangrarse");   // ~35.23
const T800 = F8.t("millones") - 0.70;  // ~37.30 («800»)
const Tmillon = F8.t("millon");        // ~39.92

export const momentos = {
  piezas13k: T13k,
  sola: Tsola,
  fortuna: Tfortuna,
  desangrarse: Tdesang,
  deuda800: T800,
  millonDia: Tmillon,
};

// Piezas raras que escupe la prensa en Frase 6
const PIEZAS_RARAS = (() => {
  const az = k.azar(404);
  const arr = [];
  for (let i = 0; i < 34; i++) {
    arr.push({
      t0: F6.inicio + 0.15 + (i / 34) * (F7.inicio - F6.inicio - 0.8),
      vx: (az() - 0.5) * 420,
      vy: 160 + az() * 240,
      forma: i % 4, // 0: triángulo, 1: engranaje/círculo, 2: L rara, 3: hexágono
      tam: 28 + az() * 26,
      col: LISTA_LEGO[i % LISTA_LEGO.length],
      ang: az() * 6.28,
      vang: (az() - 0.5) * 4,
    });
  }
  return arr;
})();

// Billetes volando en Frase 7
const BILLETES = (() => {
  const az = k.azar(505);
  const arr = [];
  for (let i = 0; i < 24; i++) {
    arr.push({
      x0: 180 + az() * 720,
      y0: 760 + az() * 440,
      vx: (az() - 0.5) * 180,
      vy: 180 + az() * 240,
      ang: (az() - 0.5) * 0.9,
      vang: (az() - 0.5) * 2.2,
      t0: F7.inicio + (i / 24) * 3.6,
    });
  }
  return arr;
})();

function dibujaPiezaRara(g, x, y, tam, forma, col, ang, gris, al) {
  if (al <= 0.01) return;
  const c = gris > 0 ? [
    Math.round(k.mez(col[0], 95, gris)),
    Math.round(k.mez(col[1], 100, gris)),
    Math.round(k.mez(col[2], 112, gris)),
  ] : col;
  g.save();
  g.translate(x, y);
  g.rotate(ang);
  g.globalAlpha *= al;
  g.fillStyle = `rgb(${c[0]},${c[1]},${c[2]})`;
  g.strokeStyle = "rgba(255,255,255,0.35)";
  g.lineWidth = 2.5;
  g.beginPath();
  if (forma === 0) {
    g.moveTo(0, -tam); g.lineTo(tam, tam * 0.8); g.lineTo(-tam, tam * 0.8); g.closePath();
  } else if (forma === 1) {
    g.arc(0, 0, tam * 0.78, 0, Math.PI * 2);
  } else if (forma === 2) {
    g.moveTo(-tam, -tam); g.lineTo(0, -tam); g.lineTo(0, 0); g.lineTo(tam, 0); g.lineTo(tam, tam); g.lineTo(-tam, tam); g.closePath();
  } else {
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2;
      i === 0 ? g.moveTo(Math.cos(a) * tam, Math.sin(a) * tam) : g.lineTo(Math.cos(a) * tam, Math.sin(a) * tam);
    }
    g.closePath();
  }
  g.fill();
  g.stroke();
  g.restore();
}

function dibujaBillete(g, x, y, ang, rojo, al) {
  if (al <= 0.01) return;
  g.save();
  g.translate(x, y);
  g.rotate(ang);
  g.globalAlpha *= al;
  const w = 136, h = 64;
  const r = Math.round(k.mez(42, 235, rojo));
  const gr = Math.round(k.mez(186, 48, rojo));
  const b = Math.round(k.mez(98, 44, rojo));
  k.redondo(g, -w / 2, -h / 2, w, h, 8);
  g.fillStyle = `rgb(${r},${gr},${b})`;
  g.fill();
  g.strokeStyle = "rgba(255,255,255,0.5)";
  g.lineWidth = 2.5;
  g.stroke();
  g.strokeStyle = "rgba(0,0,0,0.28)";
  g.strokeRect(-w / 2 + 10, -h / 2 + 9, w - 20, h - 18);
  g.font = "900 32px Figtree";
  g.fillStyle = "rgba(255,255,255,0.9)";
  g.textAlign = "center";
  g.textBaseline = "middle";
  g.fillText("$", 0, 2);
  g.restore();
}

export function dibuja(g, t) {
  const uF7 = k.suave(k.tramo(t, F7.inicio - 0.18, F7.inicio + 0.35));
  const uF8 = k.suave(k.tramo(t, F8.inicio - 0.18, F8.inicio + 0.35));
  const uDesang = k.suave(k.tramo(t, Tdesang - 0.15, Tdesang + 0.45));
  const u800 = k.entra(k.tramo(t, F8.inicio + 0.1, T800 + 0.55));
  const uDia = k.entra(k.tramo(t, Tmillon - 0.15, Tmillon + 0.35));
  const tAnim = Math.min(t, 41.36); // reposo antes del corte a Escena 3

  fondoSerie(g, t, {
    tinte: uF8 > 0.3 ? "60,24,36" : "36,56,96",
    rojo: Math.max(uDesang * 0.7, uF8 * 0.92),
    rejilla: 0.08,
  });
  polvo(g, tAnim, uF8 > 0.3 ? "255,110,100" : "180,210,255", 0.75);

  // ---------------------------------------------------------------- FASE 6: Prensa industrial y 13,000+ piezas
  if (uF7 < 0.995) {
    const al6 = 1 - uF7;
    const uSola = k.suave(k.tramo(t, Tsola - 0.15, Tsola + 0.45));

    // Prensa metálica arriba en el centro (y = 580..850)
    const golpe = Math.abs(Math.sin(t * 7.5)) * 36;
    g.save();
    g.globalAlpha *= al6;
    // Pistón superior
    const pg = g.createLinearGradient(340, 560, 740, 560);
    pg.addColorStop(0, "#334155"); pg.addColorStop(0.5, "#94a3b8"); pg.addColorStop(1, "#1e293b");
    g.fillStyle = pg;
    k.redondo(g, 460, 540, 160, 140 + golpe, 10); g.fill();
    // Cabeza de prensa
    k.redondo(g, 300, 665 + golpe, 480, 96, 16); g.fill();
    g.strokeStyle = "rgba(255,255,255,0.35)"; g.lineWidth = 3; g.stroke();
    // Franjas amarillas de peligro industrial
    g.fillStyle = "#facc15";
    for (let i = 0; i < 6; i++) g.fillRect(328 + i * 74, 728 + golpe, 38, 16);

    // Piezas raras saliendo de la prensa
    for (const p of PIEZAS_RARAS) {
      const dt = t - p.t0;
      if (dt < 0 || dt > 3.2) continue;
      const px = 540 + p.vx * dt;
      const py = 780 + p.vy * dt + 220 * dt * dt;
      if (py > 1440) continue;
      dibujaPiezaRara(g, px, py, p.tam, p.forma, p.col, p.ang + p.vang * dt, uSola * 0.85, al6 * (1 - k.tramo(dt, 2.4, 3.2)));
    }

    // Contador grande 6,000 -> 13,000+
    const uCount = k.entra(k.tramo(t, F6.inicio + 0.1, T13k + 0.35));
    const num = Math.round(k.mez(6000, 13000, uCount));
    const txt = num >= 13000 ? "13,000+ PIEZAS" : `${num.toLocaleString("en-US")} PIEZAS`;
    pastillaDato(g, 540, 1295, txt, {
      color: "#ffffff",
      acento: num >= 13000 ? "#ff3b30" : "#facc15",
      al: al6,
      tam: 58,
      sc: 1 + k.pulso(t, T13k + 0.25, 0.35) * 0.08,
    });
    g.restore();
  }

  // ---------------------------------------------------------------- FASE 7: Bodegas llenas de moldes y billetes en rojo
  if (uF7 > 0.005 && uF8 < 0.995) {
    const al7 = uF7 * (1 - uF8);
    const uRojoBill = k.suave(k.tramo(t, Tfortuna - 0.1, Tdesang + 0.2));

    g.save();
    g.globalAlpha *= al7;
    // Estanterías industriales con moldes pesados
    for (let fila = 0; fila < 3; fila++) {
      const y = 720 + fila * 235;
      g.fillStyle = "#334155";
      g.fillRect(110, y + 115, 860, 16);
      for (let col = 0; col < 4; col++) {
        const x = 155 + col * 205;
        const mg = g.createLinearGradient(x, y, x + 150, y + 110);
        mg.addColorStop(0, "#64748b"); mg.addColorStop(0.5, "#475569"); mg.addColorStop(1, "#1e293b");
        g.fillStyle = mg;
        k.redondo(g, x, y + 16, 155, 98, 10); g.fill();
        g.strokeStyle = "rgba(255,255,255,0.22)"; g.lineWidth = 2.5; g.stroke();
        // Etiqueta de molde
        g.fillStyle = uRojoBill > 0.4 ? "#ff3b30" : "#facc15";
        g.fillRect(x + 18, y + 34, 48, 12);
      }
    }

    // Billetes cayendo y tiñéndose de rojo
    for (const b of BILLETES) {
      const dt = t - b.t0;
      if (dt < 0 || dt > 3.2) continue;
      const bx = b.x0 + b.vx * dt;
      const by = b.y0 + b.vy * dt + 60 * dt * dt;
      if (by > 1520) continue;
      dibujaBillete(g, bx, by, b.ang + b.vang * dt, uRojoBill, al7 * (1 - k.tramo(dt, 2.3, 3.2)));
    }
    g.restore();
  }

  // ---------------------------------------------------------------- FASE 8: Gráfica desplomándose a -$800M y -$1M / DÍA
  if (uF8 > 0.005) {
    g.save();
    g.globalAlpha *= uF8;

    // Marco de gráfica financiera
    const gx0 = 110, gx1 = 970, gy0 = 640, gy1 = 1160;
    g.strokeStyle = "rgba(255,255,255,0.14)";
    g.lineWidth = 2;
    for (let i = 0; i <= 4; i++) {
      const yy = k.mez(gy0, gy1, i / 4);
      g.beginPath(); g.moveTo(gx0, yy); g.lineTo(gx1, yy); g.stroke();
    }

    // Puntos de la caída
    const pts = [
      [130, 690], [260, 710], [380, 755], [490, 845],
      [600, 910], [720, 1030], [830, 1095], [930, 1140],
    ];
    const segs = pts.length - 1;
    const prog = u800 * segs;

    // Relleno rojo degradado bajo la línea
    g.beginPath();
    g.moveTo(pts[0][0], gy1);
    g.lineTo(pts[0][0], pts[0][1]);
    let lastX = pts[0][0], lastY = pts[0][1];
    for (let i = 0; i < segs; i++) {
      if (prog <= i) break;
      const f = Math.min(1, prog - i);
      const nx = k.mez(pts[i][0], pts[i + 1][0], f);
      const ny = k.mez(pts[i][1], pts[i + 1][1], f);
      g.lineTo(nx, ny);
      lastX = nx; lastY = ny;
    }
    g.lineTo(lastX, gy1);
    g.closePath();
    const rg = g.createLinearGradient(0, gy0, 0, gy1);
    rg.addColorStop(0, "rgba(255,59,48,0.45)");
    rg.addColorStop(1, "rgba(255,59,48,0.02)");
    g.fillStyle = rg;
    g.fill();

    // Línea brillante de caída
    g.beginPath();
    g.moveTo(pts[0][0], pts[0][1]);
    for (let i = 0; i < segs; i++) {
      if (prog <= i) break;
      const f = Math.min(1, prog - i);
      g.lineTo(k.mez(pts[i][0], pts[i + 1][0], f), k.mez(pts[i][1], pts[i + 1][1], f));
    }
    g.strokeStyle = "#ff3b30";
    g.lineWidth = 10;
    g.lineCap = "round";
    g.lineJoin = "round";
    g.stroke();

    // Punto brillante en la punta
    k.brillo(g, lastX, lastY, 170, "255,59,48", 0.9);
    g.beginPath(); g.arc(lastX, lastY, 13, 0, Math.PI * 2); g.fillStyle = "#ffffff"; g.fill();

    // Pastilla grande -$800M
    const dVal = Math.round(k.mez(0, 800, u800));
    pastillaDato(g, 330, 1275, `-$${dVal}M`, {
      color: "#ff5a52",
      acento: "#ff3b30",
      al: uF8,
      tam: 68,
    });

    // Reloj / sello -$1M / DÍA
    if (uDia > 0.01) {
      pastillaDato(g, 745, 1275, "-$1M / DÍA", {
        color: "#ffffff",
        acento: "#facc15",
        al: uF8 * uDia,
        tam: 48,
        sc: k.mez(0.82, 1, uDia),
      });
    }
    g.restore();
  }

  veloSubtitulos(g, 0.55);
  vineta(g, 0.52);
}
