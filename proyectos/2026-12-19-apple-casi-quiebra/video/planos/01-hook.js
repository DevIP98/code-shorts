// Plano 01 — Escena 1: El hook (0.00 – 15.04 s, Frases 1–3)
// 1) Fotograma 0: gran batería/reloj de efectivo cae en rojo hasta 90 DÍAS + entra PARTE 2;
//    en «enemigo: Microsoft» haz azul-dorado con 4 ventanas irrumpe y frena el colapso.
// 2) Frase 2: smartphone icónico brillante y valoración disparada que se desvanece en «desaparecer».
// 3) Frase 3: dos escudos/monolitos rivales frente a frente unidos por un puente de luz en «salvarle».
import * as k from "#kit";
import { v } from "#voz";
import { fondoSerie, vineta, veloSubtitulos, rotuloParte, pastillaDato, polvo, logoVentanas, logoApple } from "../mundo.js";

const F1 = v.frase(1);
const F2 = v.frase(2);
const F3 = v.frase(3);

export const desde = 0;
export const entrada = "corte";

const T90 = F1.t("dias") - 0.55;       // ~0.80 («90 días»)
const Tdolar = F1.t("dolar");          // ~2.64
const Tenemigo = F1.t("enemigo");      // ~4.68
const Tms = F1.t("microsoft");         // ~5.60
const Tiphone = F2.t("iphone");        // ~9.48
const Tdesap = F2.t("desaparecer");    // ~10.72
const Tsalvar = F3.t("salvarle");      // ~13.44

export const momentos = {
  dias90: T90,
  dolar: Tdolar,
  enemigo: Tenemigo,
  microsoft: Tms,
  iphone: Tiphone,
  desaparecer: Tdesap,
  salvarle: Tsalvar,
};

function dibujaIphone(g, cx, cy, sc, al, glitch = 0) {
  if (al <= 0.005) return;
  g.save();
  g.translate(cx + Math.sin(glitch * 45) * glitch * 16, cy);
  g.scale(sc, sc);
  g.globalAlpha *= al;

  const w = 230, h = 460;
  g.save();
  g.shadowColor = "rgba(0,0,0,0.65)"; g.shadowBlur = 36; g.shadowOffsetY = 18;
  k.redondo(g, -w / 2, -h / 2, w, h, 38);
  const bg = g.createLinearGradient(-w / 2, -h / 2, w / 2, h / 2);
  bg.addColorStop(0, "#e2e8f0"); bg.addColorStop(0.5, "#94a3b8"); bg.addColorStop(1, "#334155");
  g.fillStyle = bg; g.fill();
  g.restore();

  // Pantalla interna
  k.redondo(g, -w / 2 + 12, -h / 2 + 12, w - 24, h - 24, 30);
  const sg = g.createLinearGradient(0, -h / 2, 0, h / 2);
  sg.addColorStop(0, glitch > 0.3 ? "#7f1d1d" : "#1e3a8a");
  sg.addColorStop(0.6, glitch > 0.3 ? "#2b0a0d" : "#0f172a");
  sg.addColorStop(1, "#05070e");
  g.fillStyle = sg; g.fill();

  // Isla dinámica arriba
  k.redondo(g, -38, -h / 2 + 24, 76, 18, 9);
  g.fillStyle = "#000000"; g.fill();

  // Brillo en pantalla
  g.fillStyle = "rgba(255,255,255,0.12)";
  g.beginPath(); g.moveTo(-w / 2 + 14, -h / 2 + 14); g.lineTo(40, -h / 2 + 14); g.lineTo(-40, h / 2 - 14); g.lineTo(-w / 2 + 14, h / 2 - 14); g.closePath(); g.fill();

  // Barras de glitch rojo cuando desaparece
  if (glitch > 0.05) {
    g.fillStyle = `rgba(255,59,48,${0.65 * glitch})`;
    for (let i = 0; i < 6; i++) {
      g.fillRect(-w / 2 + 18, -160 + i * 62, w - 36, 10 + (i % 3) * 8);
    }
  }
  g.restore();
}

export function dibuja(g, t) {
  const tAnim = Math.min(t, 14.65); // reposo antes del corte a Escena 2
  const u90 = k.entra(k.tramo(t, 0, T90 + 0.65));
  const uDolar = k.suave(k.tramo(t, T90 + 0.3, Tdolar + 0.35));
  const uMs = k.entra(k.tramo(t, Tenemigo - 0.15, Tms + 0.35));
  const uF2 = k.suave(k.tramo(t, F2.inicio - 0.2, F2.inicio + 0.3));
  const uDesap = k.entra(k.tramo(t, Tdesap - 0.35, Tdesap + 0.5));
  const uF3 = k.suave(k.tramo(t, F3.inicio - 0.2, F3.inicio + 0.32));
  const uSalva = k.entra(k.tramo(tAnim, Tsalvar - 0.2, Tsalvar + 0.45));

  const rojo = Math.max(
    (1 - uMs) * (1 - uF2) * (0.65 + 0.25 * Math.sin(t * 9)),
    uDesap * (1 - uF3) * 0.85
  );

  fondoSerie(g, t, {
    tinte: uF3 > 0.3 ? "38,74,142" : (uMs > 0.3 && uF2 < 0.5 ? "36,92,168" : "42,58,118"),
    rojo,
    rejilla: 0.07,
  });
  polvo(g, tAnim, rojo > 0.3 ? "255,140,130" : "160,215,255", 0.82);

  // ---------------------------------------------------------------- FASE 1: Reloj 90 DÍAS + Haz de Microsoft
  if (uF2 < 0.995) {
    const al1 = 1 - uF2;
    const cx = 540, cy = 985;
    g.save();
    g.globalAlpha *= al1;

    // Reloj gigante de cuenta regresiva desde fotograma 0
    const R = 215;
    k.brillo(g, cx, cy, 560, uMs > 0.3 ? "56,189,248" : "255,59,48", 0.55);
    g.beginPath(); g.arc(cx, cy, R, 0, Math.PI * 2);
    g.fillStyle = "rgba(8,12,24,0.92)"; g.fill();
    g.strokeStyle = "rgba(255,255,255,0.14)"; g.lineWidth = 22; g.stroke();

    // Arco rojo bajando -> recargándose azul en Microsoft
    const frac = k.mez(0.92, 0.12, uDolar) + uMs * 0.78;
    g.beginPath();
    g.arc(cx, cy, R, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * Math.min(0.98, frac));
    g.strokeStyle = uMs > 0.3 ? "#38bdf8" : "#ff3b30";
    g.lineWidth = 22;
    g.lineCap = "round";
    g.stroke();

    // Número corriendo rápido desde 365 hasta 90 DÍAS
    const dias = Math.round(k.mez(365, 90, u90));
    g.font = "900 132px Figtree";
    g.fillStyle = uMs > 0.3 ? "#ffffff" : "#ff5a52";
    g.textAlign = "center";
    g.textBaseline = "middle";
    g.fillText(`${dias}`, cx, cy - 16);
    g.font = "800 38px Figtree";
    g.fillStyle = "rgba(255,255,255,0.82)";
    g.fillText("DÍAS DE EFECTIVO", cx, cy + 72);

    // Barra inferior de efectivo
    const bx = 220, by = 1275, bw = 640, bh = 42;
    k.redondo(g, bx, by, bw, bh, 21);
    g.fillStyle = "rgba(255,255,255,0.1)"; g.fill();
    const niv = Math.max(0.06, k.mez(0.72, 0.06, uDolar) + uMs * 0.72);
    k.redondo(g, bx, by, bw * Math.min(1, niv), bh, 21);
    g.fillStyle = uMs > 0.3 ? "#22c55e" : "#ff3b30"; g.fill();

    // Símbolo de Microsoft entrando con haz desde la izquierda en «enemigo: Microsoft»
    if (uMs > 0.01) {
      const mx = k.mez(-160, 215, uMs);
      k.brillo(g, mx, cy, 340, "56,189,248", 0.75 * uMs);
      logoVentanas(g, mx, cy, 130, uMs);
      // Haz conectando hacia el reloj
      g.save();
      g.globalCompositeOperation = "lighter";
      const hg = g.createLinearGradient(mx + 60, cy, cx - 180, cy);
      hg.addColorStop(0, `rgba(56,189,248,${0.85 * uMs})`);
      hg.addColorStop(1, `rgba(34,197,94,${0.85 * uMs})`);
      g.strokeStyle = hg; g.lineWidth = 18; g.lineCap = "round";
      g.beginPath(); g.moveTo(mx + 75, cy); g.lineTo(cx - R, cy); g.stroke();
      g.restore();

      pastillaDato(g, 540, 1385, "RESCATE: MICROSOFT", {
        color: "#ffffff", acento: "#38bdf8", al: al1 * uMs, tam: 46,
      });
    }
    g.restore();
  }

  // ---------------------------------------------------------------- FASE 2: iPhone brillante -> desaparece
  if (uF2 > 0.005 && uF3 < 0.995) {
    const al2 = uF2 * (1 - uF3);
    const sc = k.mez(0.88, 1.05, k.entra(k.tramo(t, F2.inicio, Tiphone + 0.3)));
    const alTel = al2 * (1 - uDesap * 0.78);

    k.brillo(g, 540, 960, 520, uDesap > 0.2 ? "255,59,48" : "56,189,248", 0.5 * al2);
    dibujaIphone(g, 540, 955, sc, alTel, uDesap);

    pastillaDato(g, 540, 1315, uDesap > 0.3 ? "AL BORDE DE DESAPARECER" : "MILES DE MILLONES", {
      color: "#ffffff",
      acento: uDesap > 0.3 ? "#ff3b30" : "#22c55e",
      al: al2,
      tam: 46,
    });
  }

  // ---------------------------------------------------------------- FASE 3: Dos rivales frente a frente + puente de rescate
  if (uF3 > 0.005) {
    g.save();
    g.globalAlpha *= uF3;
    const cy = 980;
    const lx = k.mez(150, 265, uF3), rx = k.mez(930, 815, uF3);

    // Puente luminoso conectando a ambos rivales en «salvarle»
    if (uSalva > 0.01) {
      g.save();
      g.globalCompositeOperation = "lighter";
      const pg = g.createLinearGradient(lx, cy, rx, cy);
      pg.addColorStop(0, `rgba(56,189,248,${0.95 * uSalva})`);
      pg.addColorStop(0.5, `rgba(250,204,21,${0.95 * uSalva})`);
      pg.addColorStop(1, `rgba(255,255,255,${0.95 * uSalva})`);
      g.strokeStyle = pg;
      g.lineWidth = 22 * uSalva;
      g.lineCap = "round";
      g.beginPath();
      g.moveTo(lx + 110, cy);
      g.lineTo(k.mez(lx + 110, rx - 110, uSalva), cy);
      g.stroke();
      g.restore();
      k.brillo(g, 540, cy, 380, "250,204,21", 0.65 * uSalva);
    }

    // Escudo izquierdo (Microsoft)
    k.redondo(g, lx - 125, cy - 135, 250, 270, 32);
    g.fillStyle = "rgba(14,24,44,0.94)"; g.fill();
    g.strokeStyle = "#38bdf8"; g.lineWidth = 5; g.stroke();
    logoVentanas(g, lx, cy - 18, 120, uF3);
    g.font = "800 28px Figtree"; g.fillStyle = "#e2e8f0"; g.textAlign = "center";
    g.fillText("MICROSOFT", lx, cy + 92);

    // Escudo derecho (Apple)
    k.redondo(g, rx - 125, cy - 135, 250, 270, 32);
    g.fillStyle = "rgba(22,26,38,0.94)"; g.fill();
    g.strokeStyle = uSalva > 0.3 ? "#22c55e" : "#ff3b30"; g.lineWidth = 5; g.stroke();
    logoApple(g, rx, cy - 16, 118, uF3);
    g.font = "800 28px Figtree"; g.fillStyle = "#ffffff"; g.textAlign = "center";
    g.fillText("APPLE", rx, cy + 92);

    // Gran signo «?» en el centro
    g.font = "900 96px Figtree";
    g.fillStyle = "#facc15";
    g.textAlign = "center";
    g.textBaseline = "middle";
    g.fillText("?", 540, cy - 190);
    g.restore();
  }

  rotuloParte(g, "PARTE 2", t, 0.05, 2.75);
  veloSubtitulos(g, 0.56);
  vineta(g, 0.52);
}
