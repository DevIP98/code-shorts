// Mundo compartido de la Parte 2 (Apple), apoyado en la base de la serie (#piezas/serie-corporativa.js).
import * as k from "#kit";
export { fondoSerie, vineta, veloSubtitulos, rotuloParte, pastillaDato, polvo } from "#piezas/serie-corporativa.js";

// Símbolo geométrico de 4 ventanas (Microsoft)
export function logoVentanas(g, cx, cy, tam, al = 1) {
  if (al <= 0.005) return;
  const gap = tam * 0.08, s = (tam - gap) / 2;
  const cols = [
    [-s - gap / 2, -s - gap / 2, "#f25022"],
    [gap / 2, -s - gap / 2, "#7fba00"],
    [-s - gap / 2, gap / 2, "#00a4ef"],
    [gap / 2, gap / 2, "#ffb900"],
  ];
  g.save();
  g.translate(cx, cy);
  g.globalAlpha *= al;
  for (const [x, y, col] of cols) {
    g.fillStyle = col;
    k.redondo(g, x, y, s, s, s * 0.1);
    g.fill();
    g.strokeStyle = "rgba(255,255,255,0.28)";
    g.lineWidth = 2;
    g.stroke();
  }
  g.restore();
}

// Manzana mordida icónica de Apple (plateada con volumen y hojita)
export function logoApple(g, cx, cy, tam, al = 1) {
  if (al <= 0.005) return;
  const s = tam / 120;
  g.save();
  g.translate(cx, cy + 8 * s);
  g.scale(s, s);
  g.globalAlpha *= al;

  const ag = g.createLinearGradient(-50, -60, 50, 55);
  ag.addColorStop(0, "#ffffff");
  ag.addColorStop(0.45, "#e2e8f0");
  ag.addColorStop(1, "#94a3b8");
  g.fillStyle = ag;

  // Cuerpo de la manzana con mordida a la derecha
  g.beginPath();
  // Hendidura superior
  g.moveTo(0, -34);
  // Lóbulo superior izquierdo
  g.bezierCurveTo(-18, -46, -46, -42, -52, -16);
  // Costado izquierdo hacia abajo
  g.bezierCurveTo(-58, 16, -38, 52, -18, 52);
  // Hendidura inferior
  g.bezierCurveTo(-8, 52, -5, 46, 0, 46);
  g.bezierCurveTo(5, 46, 8, 52, 18, 52);
  // Costado inferior derecho hasta la base de la mordida
  g.bezierCurveTo(34, 52, 46, 34, 50, 18);
  // Mordida cóncava icónica a la derecha
  g.bezierCurveTo(30, 12, 28, -16, 48, -24);
  // Lóbulo superior derecho de vuelta a la hendidura superior
  g.bezierCurveTo(40, -42, 18, -46, 0, -34);
  g.closePath();
  g.fill();

  g.strokeStyle = "rgba(255,255,255,0.55)";
  g.lineWidth = 2;
  g.stroke();

  // Hojita superior inclinada a la derecha
  g.beginPath();
  g.moveTo(1, -39);
  g.bezierCurveTo(0, -58, 16, -70, 29, -70);
  g.bezierCurveTo(30, -52, 17, -38, 1, -39);
  g.closePath();
  g.fill();
  g.stroke();

  g.restore();
}

// Computadora beige clásica de los 90 (CRT + torre)
export function pcBeige(g, cx, cy, sc, { etiqueta = "", al = 1, tachada = 0 } = {}) {
  if (al <= 0.005) return;
  g.save();
  g.translate(cx, cy);
  g.scale(sc, sc);
  g.globalAlpha *= al;

  // Monitor CRT beige
  g.save();
  g.shadowColor = "rgba(0,0,0,0.5)"; g.shadowBlur = 18; g.shadowOffsetY = 8;
  k.redondo(g, -90, -95, 180, 145, 14);
  const mg = g.createLinearGradient(-90, -95, 90, 50);
  mg.addColorStop(0, "#dfd7c4"); mg.addColorStop(1, "#a89f8c");
  g.fillStyle = mg; g.fill();
  g.restore();
  g.strokeStyle = "rgba(0,0,0,0.3)"; g.lineWidth = 2.5; g.stroke();

  // Pantalla oscura verde/gris
  k.redondo(g, -72, -77, 144, 102, 8);
  g.fillStyle = "#18222c"; g.fill();
  // Brillo diagonal en pantalla
  g.fillStyle = "rgba(255,255,255,0.08)";
  g.beginPath(); g.moveTo(-70, -75); g.lineTo(10, -75); g.lineTo(-40, 22); g.lineTo(-70, 22); g.closePath(); g.fill();

  // Base/CPU horizontal debajo
  k.redondo(g, -104, 54, 208, 46, 8);
  g.fillStyle = "#c8bfa9"; g.fill();
  g.strokeStyle = "rgba(0,0,0,0.3)"; g.stroke();
  // Ranura disquete
  g.fillStyle = "#333944"; g.fillRect(28, 70, 56, 8);
  g.fillStyle = "#22c55e"; g.beginPath(); g.arc(-78, 76, 5, 0, Math.PI * 2); g.fill();

  if (etiqueta) {
    g.font = "800 17px Figtree";
    g.fillStyle = "#94f2b8";
    g.textAlign = "center";
    g.textBaseline = "middle";
    g.fillText(etiqueta, 0, -26);
  }

  if (tachada > 0.01) {
    g.save();
    g.globalAlpha *= tachada;
    g.strokeStyle = "#ff3b30"; g.lineWidth = 10; g.lineCap = "round";
    g.beginPath(); g.moveTo(-95, -90); g.lineTo(95, 95); g.moveTo(95, -90); g.lineTo(-95, 95); g.stroke();
    g.restore();
  }
  g.restore();
}

// iMac G3 translúcida icónica (turquesa Bondi Blue o colores)
export function dibujaImac(g, cx, cy, sc, colorHex = "#14b8a6", brillo = 1, al = 1) {
  if (al <= 0.005) return;
  g.save();
  g.translate(cx, cy);
  g.scale(sc, sc);
  g.globalAlpha *= al;

  if (brillo > 0.01) {
    k.brillo(g, 0, -10, 440, "56,210,200", 0.55 * brillo);
  }

  // Carcasa trasera translúcida redondeada (huevo icónico)
  g.save();
  g.shadowColor = "rgba(0,0,0,0.6)"; g.shadowBlur = 34; g.shadowOffsetY = 18;
  g.beginPath();
  g.moveTo(-175, 110);
  g.bezierCurveTo(-200, -120, -145, -210, 0, -210);
  g.bezierCurveTo(145, -210, 200, -120, 175, 110);
  g.quadraticCurveTo(0, 155, -175, 110);
  g.closePath();
  const cg = g.createRadialGradient(-55, -110, 25, 0, -20, 230);
  cg.addColorStop(0, "#ffffff");
  cg.addColorStop(0.28, colorHex);
  cg.addColorStop(1, "#0b3b42");
  g.fillStyle = cg;
  g.fill();
  g.restore();

  g.strokeStyle = "rgba(255,255,255,0.45)";
  g.lineWidth = 4;
  g.stroke();

  // Marco frontal blanco translúcido
  k.redondo(g, -138, -148, 276, 212, 26);
  g.fillStyle = "rgba(245,250,255,0.9)";
  g.fill();

  // Pantalla brillante encendida
  k.redondo(g, -116, -126, 232, 166, 14);
  const sg = g.createLinearGradient(-116, -126, 116, 40);
  sg.addColorStop(0, "#38bdf8");
  sg.addColorStop(0.55, "#1d4ed8");
  sg.addColorStop(1, "#0f172a");
  g.fillStyle = sg;
  g.fill();

  // Reflejo curvo de cristal
  g.fillStyle = "rgba(255,255,255,0.22)";
  g.beginPath();
  g.moveTo(-110, -122); g.lineTo(40, -122); g.lineTo(-45, 36); g.lineTo(-110, 36); g.closePath();
  g.fill();

  // Rejilla de altavoces y ranura CD abajo
  g.fillStyle = "rgba(15,23,42,0.55)";
  k.redondo(g, -54, 84, 108, 12, 6); g.fill();
  g.beginPath(); g.arc(-108, 90, 10, 0, Math.PI * 2); g.arc(108, 90, 10, 0, Math.PI * 2); g.fill();
  // Botón encendido verde
  g.beginPath(); g.arc(0, 114, 9, 0, Math.PI * 2); g.fillStyle = "#4ade80"; g.fill();

  g.restore();
}
