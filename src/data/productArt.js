// Product-specific illustrations, generated as inline SVG (no network needed).
// Each product maps to a shape (bottle, tube, pump, thermometer, ...) plus colours/labels.

const esc = (s) => String(s).replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");

function shade(hex, amt) {
  const n = parseInt(hex.slice(1), 16);
  let r = (n >> 16) & 255, g = (n >> 8) & 255, b = n & 255;
  const t = amt < 0 ? 0 : 255, p = Math.abs(amt);
  r = Math.round((t - r) * p + r); g = Math.round((t - g) * p + g); b = Math.round((t - b) * p + b);
  return `#${((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1)}`;
}
const fit = (text, w, max) => Math.max(11, Math.min(max, w / (text.length * 0.66)));
const txt = (x, y, s, w, max, fill, weight = 700, extra = "") =>
  `<text x="${x}" y="${y}" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-weight="${weight}" font-size="${fit(s, w, max).toFixed(1)}" fill="${fill}" ${extra}>${esc(s)}</text>`;

function icon(name, cx, cy, col) {
  if (!name) return "";
  if (name.startsWith("t:")) return `<circle cx="${cx}" cy="${cy}" r="26" fill="${col}"/>${txt(cx, cy + 9, name.slice(2), 40, 26, "#fff")}`;
  switch (name) {
    case "plus": return `<rect x="${cx - 7}" y="${cy - 22}" width="14" height="44" rx="4" fill="${col}"/><rect x="${cx - 22}" y="${cy - 7}" width="44" height="14" rx="4" fill="${col}"/>`;
    case "drop": return `<path d="M${cx} ${cy - 26} C${cx + 26} ${cy + 2} ${cx + 22} ${cy + 24} ${cx} ${cy + 24} C${cx - 22} ${cy + 24} ${cx - 26} ${cy + 2} ${cx} ${cy - 26}Z" fill="${col}"/>`;
    case "sun": return `<circle cx="${cx}" cy="${cy}" r="12" fill="${col}"/>` + [0, 45, 90, 135, 180, 225, 270, 315].map(a => `<line x1="${cx}" y1="${cy - 18}" x2="${cx}" y2="${cy - 27}" stroke="${col}" stroke-width="5" stroke-linecap="round" transform="rotate(${a} ${cx} ${cy})"/>`).join("");
    case "leaf": return `<path d="M${cx - 24} ${cy + 20} C${cx - 28} ${cy - 20} ${cx + 4} ${cy - 28} ${cx + 26} ${cy - 24} C${cx + 28} ${cy + 4} ${cx + 8} ${cy + 24} ${cx - 24} ${cy + 20}Z" fill="${col}"/><path d="M${cx - 22} ${cy + 20} L${cx + 12} ${cy - 12}" stroke="#fff" stroke-width="3" fill="none"/>`;
    case "heart": return `<path d="M${cx} ${cy + 22} C${cx - 36} ${cy - 2} ${cx - 22} ${cy - 28} ${cx} ${cy - 10} C${cx + 22} ${cy - 28} ${cx + 36} ${cy - 2} ${cx} ${cy + 22}Z" fill="${col}"/>`;
    case "star": return `<polygon points="${[0, 1, 2, 3, 4].map(i => { const a = -Math.PI / 2 + i * 2 * Math.PI / 5, b = a + Math.PI / 5; return `${(cx + 26 * Math.cos(a)).toFixed(1)},${(cy + 26 * Math.sin(a)).toFixed(1)} ${(cx + 11 * Math.cos(b)).toFixed(1)},${(cy + 11 * Math.sin(b)).toFixed(1)}`; }).join(" ")}" fill="${col}"/>`;
    case "fish": return `<ellipse cx="${cx - 4}" cy="${cy}" rx="20" ry="12" fill="${col}"/><polygon points="${cx + 14},${cy} ${cx + 30},${cy - 12} ${cx + 30},${cy + 12}" fill="${col}"/><circle cx="${cx - 14}" cy="${cy - 3}" r="3" fill="#fff"/>`;
    case "bone": return `<rect x="${cx - 20}" y="${cy - 6}" width="40" height="12" fill="${col}"/>` + [[-22, -8], [-22, 8], [22, -8], [22, 8]].map(([dx, dy]) => `<circle cx="${cx + dx}" cy="${cy + dy}" r="8" fill="${col}"/>`).join("");
    case "orange": return `<circle cx="${cx}" cy="${cy}" r="24" fill="${col}"/><circle cx="${cx}" cy="${cy}" r="17" fill="#fff" opacity=".35"/><path d="M${cx} ${cy - 24} q10 -12 18 -6 q-8 10 -18 6z" fill="#3a9d4f"/>`;
    case "coconut": return `<circle cx="${cx}" cy="${cy}" r="24" fill="${col}"/><path d="M${cx - 24} ${cy} a24 24 0 0 0 48 0z" fill="#fff"/><circle cx="${cx - 7}" cy="${cy - 9}" r="3" fill="#fff"/><circle cx="${cx + 4}" cy="${cy - 11}" r="3" fill="#fff"/>`;
    case "duck": return `<ellipse cx="${cx - 2}" cy="${cy + 8}" rx="22" ry="14" fill="${col}"/><circle cx="${cx + 12}" cy="${cy - 8}" r="12" fill="${col}"/><polygon points="${cx + 22},${cy - 8} ${cx + 33},${cy - 5} ${cx + 22},${cy - 2}" fill="#f08a24"/><circle cx="${cx + 15}" cy="${cy - 11}" r="2.5" fill="#fff"/>`;
    case "pill": return `<g transform="rotate(-35 ${cx} ${cy})"><rect x="${cx - 24}" y="${cy - 11}" width="48" height="22" rx="11" fill="${col}"/><rect x="${cx}" y="${cy - 11}" width="24" height="22" rx="11" fill="#fff" stroke="${col}" stroke-width="3"/></g>`;
    case "therm": return `<rect x="${cx - 6}" y="${cy - 28}" width="12" height="44" rx="6" fill="#fff"/><circle cx="${cx}" cy="${cy + 18}" r="12" fill="#fff"/><rect x="${cx - 2.5}" y="${cy - 6}" width="5" height="30" fill="${col}"/><circle cx="${cx}" cy="${cy + 18}" r="7" fill="${col}"/>`;
    default: return "";
  }
}

const shadow = (cx = 350, rx = 170) => `<ellipse cx="${cx}" cy="566" rx="${rx}" ry="16" fill="#000" opacity=".12"/>`;
const body = (c) => `fill="${c}" stroke="${shade(c, -0.18)}" stroke-width="3"`;
const gloss = (x, y, h) => `<rect x="${x}" y="${y}" width="20" height="${h}" rx="10" fill="#fff" opacity=".28"/>`;
const groundPills = () => `<g fill="#fff" stroke="#c9c9c9" stroke-width="2"><ellipse cx="505" cy="548" rx="24" ry="10"/><ellipse cx="545" cy="556" rx="24" ry="10"/><ellipse cx="520" cy="528" rx="24" ry="10"/></g>`;

function label(x, y, w, h, o, withIcon = true) {
  const accent = o.cap || shade(o.c, -0.25);
  const ink = shade(accent, -0.3);
  const ty = y + 30 + (h - 30) * 0.26;
  let s = `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#fff"/><rect x="${x}" y="${y}" width="${w}" height="30" fill="${accent}"/>`;
  s += `<text x="${x + w / 2}" y="${y + 20}" text-anchor="middle" font-family="Arial" font-size="13" letter-spacing="4" fill="#fff">MEDINEST</text>`;
  s += txt(x + w / 2, ty + 14, o.l1, w - 24, 30, ink);
  if (o.l2) s += txt(x + w / 2, ty + 40, o.l2, w - 30, 19, ink, 600);
  if (withIcon && o.icon && h >= 150) s += icon(o.icon, x + w / 2, y + h - 32, accent);
  return s;
}
const whiteLabel = (x, y, w, o, lines = 2) => txt(x, y, o.l1, w, 28, "#fff") + (o.l2 ? txt(x, y + 30, o.l2, w, 18, "#fff", 600, 'opacity=".9"') : "");

const draw = {
  bottle(o) {
    const w = o.slim ? 150 : 210, x = 350 - w / 2, top = o.slim ? 200 : 225;
    return shadow() + (o.pills ? groundPills() : "") +
      `<rect x="${x}" y="${top}" width="${w}" height="${560 - top}" rx="40" ${body(o.c)}/>` + gloss(x + 16, top + 22, 540 - top - 40) +
      `<rect x="${350 - 55}" y="${top - 40}" width="110" height="50" fill="${shade(o.c, -0.1)}"/>` +
      `<rect x="${350 - 72}" y="${top - 100}" width="144" height="70" rx="16" ${body(o.cap)}/>` +
      [-48, -24, 0, 24, 48].map(d => `<line x1="${350 + d}" y1="${top - 92}" x2="${350 + d}" y2="${top - 40}" stroke="${shade(o.cap, -0.25)}" stroke-width="3"/>`).join("") +
      label(x, top + 85, w, o.slim ? 200 : 185, o);
  },
  flip(o) {
    return shadow() +
      `<rect x="250" y="215" width="200" height="345" rx="52" ${body(o.c)}/>` + gloss(268, 245, 280) +
      `<rect x="285" y="190" width="130" height="36" rx="8" ${body(o.cap)}/><rect x="305" y="130" width="90" height="70" rx="14" ${body(o.cap)}/><rect x="325" y="150" width="50" height="8" rx="4" fill="${shade(o.cap, -0.3)}"/>` +
      label(250, 305, 200, 190, o);
  },
  pump(o) {
    return shadow() +
      `<rect x="255" y="255" width="190" height="305" rx="40" ${body(o.c)}/>` + gloss(272, 285, 250) +
      `<rect x="325" y="225" width="50" height="40" fill="${shade(o.c, -0.12)}"/>` +
      `<rect x="338" y="150" width="24" height="80" fill="${shade(o.cap, -0.1)}"/><rect x="296" y="125" width="108" height="34" rx="12" ${body(o.cap)}/><rect x="396" y="132" width="52" height="16" rx="8" ${body(o.cap)}/>` +
      label(255, 330, 190, 175, o);
  },
  jar(o) {
    return shadow(350, 190) +
      `<rect x="220" y="330" width="260" height="230" rx="34" ${body(o.c)}/>` + gloss(238, 350, 180) +
      `<rect x="208" y="262" width="284" height="80" rx="18" ${body(o.cap)}/><rect x="208" y="262" width="284" height="20" rx="10" fill="#fff" opacity=".2"/>` +
      `<rect x="220" y="385" width="260" height="115" fill="#fff"/>` + txt(350, 435, o.l1, 230, 30, shade(o.cap, -0.3)) + (o.l2 ? txt(350, 466, o.l2, 220, 19, shade(o.cap, -0.3), 600) : "") +
      `<rect x="220" y="385" width="260" height="8" fill="${o.cap}"/><rect x="220" y="492" width="260" height="8" fill="${o.cap}"/>`;
  },
  tube(o) {
    return shadow(350, 120) +
      `<path d="M262 150 L438 150 L420 505 L280 505 Z" ${body(o.c)} stroke-linejoin="round"/>` +
      `<rect x="262" y="112" width="176" height="42" rx="4" fill="${shade(o.c, -0.18)}"/>` + [0, 1, 2, 3, 4, 5].map(i => `<line x1="${272 + i * 31}" y1="116" x2="${272 + i * 31}" y2="150" stroke="${shade(o.c, -0.35)}" stroke-width="3"/>`).join("") +
      `<rect x="302" y="503" width="96" height="62" rx="12" fill="#fff" stroke="#d8d8d8" stroke-width="3"/>` +
      `<path d="M285 175 L300 175 L312 490 L296 490Z" fill="#fff" opacity=".22"/>` +
      icon(o.icon, 350, 235, "#fff") + whiteLabel(350, 330, 140, o) +
      `<text x="350" y="440" text-anchor="middle" font-family="Arial" font-size="14" letter-spacing="4" fill="#fff" opacity=".8">MEDINEST</text>`;
  },
  dropper(o) {
    return shadow() +
      `<rect x="265" y="300" width="170" height="260" rx="38" fill="${o.c}" stroke="${shade(o.c, -0.2)}" stroke-width="3"/>` + gloss(282, 322, 210) +
      `<rect x="315" y="262" width="70" height="44" fill="${shade(o.c, -0.12)}"/><rect x="302" y="238" width="96" height="36" rx="8" ${body(o.cap)}/>` +
      `<rect x="324" y="130" width="52" height="115" rx="26" ${body(o.cap)}/>` +
      label(265, 360, 170, 130, o, false);
  },
  spray(o) {
    return shadow(350, 130) +
      `<rect x="265" y="290" width="170" height="270" rx="32" ${body(o.c)}/>` + gloss(280, 312, 220) +
      `<rect x="310" y="245" width="80" height="52" rx="10" fill="#fff" stroke="#d8d8d8" stroke-width="3"/>` +
      `<rect x="334" y="170" width="32" height="80" rx="8" ${body(o.cap)}/><rect x="320" y="140" width="62" height="36" rx="14" ${body(o.cap)}/><rect x="378" y="150" width="30" height="12" rx="6" fill="${shade(o.cap, -0.2)}"/>` +
      label(265, 340, 170, 150, o, false);
  },
  mist(o) {
    return shadow() +
      `<rect x="260" y="270" width="180" height="290" rx="42" ${body(o.c)}/>` + gloss(276, 296, 235) +
      `<rect x="322" y="236" width="56" height="40" fill="${shade(o.c, -0.12)}"/>` +
      `<rect x="298" y="160" width="104" height="82" rx="22" ${body(o.cap)}/><rect x="396" y="184" width="46" height="14" rx="7" ${body(o.cap)}/>` +
      `<g fill="${o.cap}" opacity=".5"><circle cx="470" cy="180" r="4"/><circle cx="486" cy="168" r="3"/><circle cx="486" cy="194" r="3"/></g>` +
      label(260, 340, 180, 165, o, false);
  },
  tin(o) {
    return shadow(350, 160) + (o.pills ? groundPills().replace(/505|545|520/g, m => ({ "505": 545, "545": 580, "520": 560 }[m])) : "") +
      `<path d="M210 330 L210 520 A140 34 0 0 0 490 520 L490 330Z" ${body(o.c)}/>` +
      `<ellipse cx="350" cy="330" rx="140" ry="34" fill="${shade(o.c, 0.25)}" stroke="${shade(o.c, -0.18)}" stroke-width="3"/><ellipse cx="350" cy="330" rx="108" ry="22" fill="${shade(o.c, 0.1)}"/>` +
      `<rect x="210" y="385" width="280" height="105" fill="#fff"/><rect x="210" y="385" width="280" height="8" fill="${o.c}"/><rect x="210" y="482" width="280" height="8" fill="${o.c}"/>` +
      txt(350, 435, o.l1, 250, 30, shade(o.c, -0.3)) + (o.l2 ? txt(350, 465, o.l2, 240, 19, shade(o.c, -0.3), 600) : "");
  },
  carton(o) {
    return shadow(350, 190) +
      `<polygon points="240,200 470,200 520,168 290,168" fill="${shade(o.c, 0.25)}" stroke="${shade(o.c, -0.18)}" stroke-width="3"/>` +
      `<polygon points="470,200 520,168 520,508 470,540" fill="${shade(o.c, -0.22)}" stroke="${shade(o.c, -0.3)}" stroke-width="3"/>` +
      `<rect x="240" y="200" width="230" height="340" rx="4" ${body(o.c)}/>` + `<rect x="252" y="212" width="16" height="316" fill="#fff" opacity=".18"/>` +
      icon(o.icon, 355, 270, "#fff") + whiteLabel(355, 365, 200, o) +
      `<rect x="240" y="470" width="230" height="70" fill="${shade(o.c, -0.15)}"/><text x="355" y="512" text-anchor="middle" font-family="Arial" font-size="16" letter-spacing="5" fill="#fff">MEDINEST</text>`;
  },
  sachets(o) {
    const one = (x, y, rot, c, l1, l2) => `<g transform="rotate(${rot} ${x + 80} ${y + 130})"><rect x="${x}" y="${y}" width="160" height="260" rx="8" ${body(c)}/><rect x="${x}" y="${y}" width="160" height="20" fill="${shade(c, -0.2)}"/>` + Array.from({ length: 9 }, (_, i) => `<line x1="${x + 8 + i * 18}" y1="${y + 3}" x2="${x + 8 + i * 18}" y2="${y + 17}" stroke="${shade(c, -0.4)}" stroke-width="2"/>`).join("") + `<rect x="${x}" y="${y + 240}" width="160" height="20" fill="${shade(c, -0.2)}"/>` + icon("drop", x + 80, y + 85, "#fff") + txt(x + 80, y + 150, l1, 140, 30, "#fff") + (l2 ? txt(x + 80, y + 178, l2, 140, 17, "#fff", 600) : "") + `</g>`;
    return shadow(350, 190) + one(190, 215, -9, shade(o.c, -0.1), o.l1, o.l2) + one(350, 230, 8, o.c, o.l1, o.l2);
  },
  bandage(o) {
    const strip = (x, y, rot) => `<g transform="rotate(${rot} ${x + 100} ${y + 17})"><rect x="${x}" y="${y}" width="200" height="34" rx="17" fill="#f2c9a0" stroke="#d9a574" stroke-width="2"/><rect x="${x + 70}" y="${y + 3}" width="60" height="28" fill="#fff"/><g fill="#d9a574" opacity=".6">${[0, 1, 2, 3, 4, 5].map(i => `<circle cx="${x + 18 + i * 13}" cy="${y + 12}" r="2"/><circle cx="${x + 18 + i * 13}" cy="${y + 24}" r="2"/><circle cx="${x + 152 + i * 0}" cy="${y + 12 + i * 2}" r="0"/>`).join("")}</g></g>`;
    return shadow(350, 200) +
      `<rect x="200" y="290" width="300" height="200" rx="18" ${body(o.c)}/>` +
      `<rect x="228" y="318" width="244" height="64" rx="10" fill="#fff" opacity=".95"/>` + strip(250, 333, 0) +
      icon("plus", 350, 425, "#fff") + `<text x="350" y="470" text-anchor="middle" font-family="Arial" font-weight="700" font-size="22" fill="#fff">${esc(o.l1)} · ${esc(o.l2 || "")}</text>` +
      strip(260, 515, -6);
  },
  tub(o) {
    return shadow(350, 150) +
      `<rect x="240" y="240" width="220" height="320" rx="30" ${body(o.c)}/>` + gloss(256, 262, 270) +
      `<rect x="228" y="185" width="244" height="66" rx="16" ${body(o.cap)}/><rect x="228" y="185" width="244" height="18" rx="9" fill="#fff" opacity=".2"/>` +
      label(240, 310, 220, 200, o);
  },
  shaker(o) {
    return shadow() +
      `<rect x="255" y="240" width="190" height="320" rx="46" ${body(o.c)}/>` + gloss(272, 268, 270) +
      `<rect x="272" y="180" width="156" height="72" rx="22" ${body(o.cap)}/>` + [[310, 205], [350, 200], [390, 205], [330, 228], [370, 228]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="6" fill="${shade(o.cap, -0.35)}"/>`).join("") +
      label(255, 310, 190, 185, o);
  },
  stick(o) {
    return shadow(350, 110) +
      `<path d="M318 270 L318 190 Q318 150 350 140 Q382 150 382 190 L382 270Z" fill="#f08aa0" stroke="#c8607a" stroke-width="3"/>` +
      `<path d="M330 180 Q350 168 370 180" stroke="#fff" stroke-width="5" fill="none" opacity=".5" stroke-linecap="round"/>` +
      `<rect x="305" y="262" width="90" height="46" rx="8" fill="#fff" stroke="#d8d8d8" stroke-width="3"/>` +
      `<rect x="295" y="300" width="110" height="262" rx="20" ${body(o.c)}/>` + gloss(308, 322, 215) +
      `<rect x="295" y="350" width="110" height="130" fill="#fff"/>` + txt(350, 408, o.l1, 96, 26, shade(o.c, -0.3)) + txt(350, 436, "BALM", 90, 17, shade(o.c, -0.3), 600) + `<rect x="295" y="350" width="110" height="8" fill="${o.c}"/><rect x="295" y="472" width="110" height="8" fill="${o.c}"/>`;
  },
  wipes(o) {
    return shadow(350, 190) +
      `<path d="M300 290 Q300 240 330 232 L370 232 Q400 240 400 290Z" fill="#fff" stroke="#d8d8d8" stroke-width="3"/>` +
      `<rect x="215" y="330" width="270" height="232" rx="38" ${body(o.c)}/>` + gloss(234, 352, 180) +
      `<rect x="250" y="282" width="200" height="62" rx="18" ${body(o.cap)}/><rect x="320" y="296" width="60" height="12" rx="6" fill="#fff" opacity=".7"/>` +
      `<rect x="245" y="385" width="210" height="115" rx="14" fill="#fff"/>` + txt(350, 435, o.l1, 190, 30, shade(o.cap, -0.3)) + txt(350, 465, o.l2 || "", 180, 18, shade(o.cap, -0.3), 600) + icon("heart", 350, 490, o.cap).replace(/scale/, "");
  },
  diaper(o) {
    return shadow(350, 200) +
      `<path d="M300 225 Q350 120 400 225" stroke="${shade(o.c, -0.25)}" stroke-width="16" fill="none" stroke-linecap="round"/>` +
      `<path d="M225 235 Q350 205 475 235 L495 560 L205 560 Z" ${body(o.c)} stroke-linejoin="round"/>` +
      `<path d="M225 235 Q350 205 475 235 L478 262 Q350 235 222 262Z" fill="${shade(o.c, -0.18)}"/>` +
      `<rect x="258" y="320" width="184" height="170" rx="18" fill="#fff"/>` + icon("duck", 350, 372, "#ffd043") +
      txt(350, 440, o.l1, 170, 22, shade(o.c, -0.4)) + txt(350, 466, o.l2 || "", 160, 16, shade(o.c, -0.4), 600) +
      `<text x="350" y="530" text-anchor="middle" font-family="Arial" font-size="14" letter-spacing="4" fill="#fff" opacity=".85">MEDINEST</text>`;
  },
  feeding(o) {
    return shadow(350, 120) +
      `<path d="M322 220 Q320 120 350 105 Q380 120 378 220Z" fill="#f4cf9f" stroke="#d3a566" stroke-width="3"/>` +
      `<rect x="268" y="248" width="164" height="312" rx="36" fill="#eaf6fc" stroke="${shade(o.cap, -0.1)}" stroke-width="4"/>` +
      `<rect x="274" y="400" width="152" height="154" rx="30" fill="#fff"/>` +
      [300, 340, 380, 420, 460, 500].map((y, i) => `<line x1="274" y1="${y}" x2="${i % 2 ? 300 : 318}" y2="${y}" stroke="${o.cap}" stroke-width="3"/>`).join("") +
      `<rect x="255" y="208" width="190" height="48" rx="14" ${body(o.cap)}/>` +
      txt(372, 450, o.l1, 100, 20, shade(o.cap, -0.3)) + txt(372, 474, o.l2 || "", 90, 15, shade(o.cap, -0.3), 600);
  },
  buds(o) {
    const bud = (x, y, r, h) => `<g transform="rotate(${r} ${x} ${y + h / 2})"><rect x="${x - 3}" y="${y}" width="6" height="${h}" fill="#e5e5e5"/><ellipse cx="${x}" cy="${y}" rx="10" ry="15" fill="#fff" stroke="#d3d3d3" stroke-width="2"/><ellipse cx="${x}" cy="${y + h}" rx="10" ry="15" fill="#fff" stroke="#d3d3d3" stroke-width="2"/></g>`;
    return shadow(350, 160) +
      `<rect x="250" y="320" width="200" height="240" rx="30" fill="#e6f4fb" stroke="${shade(o.cap, -0.1)}" stroke-width="4"/>` +
      [[285, 355, -4], [318, 350, 3], [350, 358, -2], [382, 352, 5], [415, 357, -3]].map(([x, y, r]) => bud(x, y, r, 80)).join("") +
      `<rect x="250" y="440" width="200" height="105" rx="12" fill="#fff"/><rect x="250" y="440" width="200" height="8" fill="${o.cap}"/>` +
      txt(350, 490, o.l1, 180, 28, shade(o.cap, -0.3)) + txt(350, 518, o.l2 || "", 170, 18, shade(o.cap, -0.3), 600) +
      `<rect x="238" y="278" width="224" height="52" rx="14" ${body(o.cap)}/>`;
  },
  comb(o) {
    return shadow(350, 200) +
      `<g transform="rotate(-8 350 400)"><rect x="165" y="290" width="370" height="80" rx="30" ${body(o.c)}/>` +
      Array.from({ length: 10 }, (_, i) => `<rect x="${182 + i * 35}" y="360" width="20" height="150" rx="9" ${body(o.c)}/>`).join("") +
      `<rect x="165" y="290" width="370" height="22" rx="11" fill="#fff" opacity=".22"/>` +
      txt(350, 342, o.l1, 300, 30, "#fff", 700, 'letter-spacing="3"') + `</g>`;
  },
  // ---------- health devices ----------
  thermometer(o) {
    return shadow(350, 200) + `<g transform="rotate(-14 350 340)">` +
      `<rect x="150" y="310" width="330" height="62" rx="31" fill="#fff" stroke="${o.c}" stroke-width="8"/>` +
      `<path d="M472 310 L520 341 L472 372Z" fill="#b8bec6" stroke="#8e959e" stroke-width="3" stroke-linejoin="round"/>` +
      `<rect x="215" y="325" width="110" height="32" rx="6" fill="#cdeae1"/><text x="270" y="351" text-anchor="middle" font-family="monospace" font-size="24" font-weight="700" fill="#1d4d43">36.8°</text>` +
      `<circle cx="385" cy="341" r="14" fill="${o.c}"/><circle cx="430" cy="341" r="8" fill="${shade(o.c, 0.4)}"/></g>`;
  },
  oximeter(o) {
    return shadow(350, 170) +
      `<rect x="225" y="270" width="250" height="260" rx="50" ${body(o.c)}/>` + gloss(244, 295, 200) +
      `<rect x="255" y="295" width="190" height="95" rx="14" fill="#10202e"/>` +
      `<text x="300" y="352" text-anchor="middle" font-family="monospace" font-size="46" font-weight="700" fill="#5eead4">98</text><text x="300" y="375" text-anchor="middle" font-family="Arial" font-size="13" fill="#5eead4">SpO₂ %</text>` +
      `<text x="395" y="352" text-anchor="middle" font-family="monospace" font-size="40" font-weight="700" fill="#fb7185">72</text><text x="395" y="375" text-anchor="middle" font-family="Arial" font-size="13" fill="#fb7185">PR bpm</text>` +
      `<rect x="255" y="415" width="190" height="62" rx="31" fill="${shade(o.c, -0.4)}"/><circle cx="350" cy="505" r="9" fill="#fff" opacity=".85"/>`;
  },
  bp(o) {
    return shadow(350, 190) +
      `<rect x="190" y="130" width="320" height="120" rx="44" ${body(o.c)}/><rect x="190" y="130" width="320" height="26" rx="13" fill="#fff" opacity=".2"/><rect x="230" y="190" width="240" height="14" rx="7" fill="#fff" opacity=".35"/>` +
      `<path d="M350 250 C350 275 350 275 350 300" stroke="#2b3440" stroke-width="12" fill="none"/>` +
      `<rect x="235" y="295" width="230" height="250" rx="34" fill="#fff" stroke="#cfd5db" stroke-width="3"/>` +
      `<rect x="262" y="322" width="176" height="105" rx="12" fill="#10202e"/>` +
      `<text x="350" y="372" text-anchor="middle" font-family="monospace" font-size="44" font-weight="700" fill="#e7f6ff">120</text><text x="350" y="414" text-anchor="middle" font-family="monospace" font-size="34" font-weight="700" fill="#7dd3fc">80</text><text x="416" y="342" font-family="Arial" font-size="11" fill="#9fb3c5">SYS</text>` +
      `<circle cx="350" cy="486" r="26" fill="${o.c}"/><circle cx="350" cy="486" r="11" fill="#fff" opacity=".85"/>`;
  },
  glucometer(o) {
    return shadow(350, 170) +
      `<path d="M335 190 L365 190 L368 262 L332 262Z" fill="#fff" stroke="#c7ccd2" stroke-width="3"/><rect x="335" y="205" width="30" height="14" fill="#f2b705"/>` +
      `<path d="M350 100 C372 132 368 156 350 156 C332 156 328 132 350 100Z" fill="#d33a3a"/>` +
      `<rect x="255" y="255" width="190" height="305" rx="40" ${body(o.c)}/>` + gloss(272, 280, 250) +
      `<rect x="282" y="285" width="136" height="105" rx="12" fill="#e7f5e9"/><text x="350" y="345" text-anchor="middle" font-family="monospace" font-size="48" font-weight="700" fill="#1f5130">105</text><text x="350" y="374" text-anchor="middle" font-family="Arial" font-size="14" fill="#1f5130">mg/dL</text>` +
      `<circle cx="312" cy="450" r="24" fill="#fff" opacity=".9"/><circle cx="388" cy="450" r="24" fill="#fff" opacity=".9"/><rect x="330" y="495" width="40" height="8" rx="4" fill="#fff" opacity=".6"/>` +
      `<g transform="rotate(12 520 480)"><rect x="495" y="410" width="50" height="150" rx="18" fill="#fff" stroke="#c7ccd2" stroke-width="3"/><rect x="495" y="410" width="50" height="40" rx="18" fill="${shade(o.c, -0.1)}"/></g>`;
  },
  heatpad(o) {
    return shadow(350, 210) +
      `<path d="M470 400 C520 400 520 440 548 450" stroke="#3a3f47" stroke-width="8" fill="none"/>` +
      `<rect x="530" y="430" width="70" height="120" rx="14" fill="#fff" stroke="#cfd5db" stroke-width="3"/><circle cx="565" cy="465" r="8" fill="#e8553f"/><circle cx="565" cy="495" r="8" fill="#f2b705"/><circle cx="565" cy="525" r="8" fill="#43b581"/>` +
      `<rect x="150" y="250" width="320" height="290" rx="48" ${body(o.c)}/>` +
      Array.from({ length: 5 }, (_, i) => `<line x1="${200 + i * 55}" y1="270" x2="${200 + i * 55}" y2="520" stroke="${shade(o.c, -0.22)}" stroke-width="3" stroke-dasharray="10 8"/>`).join("") +
      Array.from({ length: 4 }, (_, i) => `<line x1="170" y1="${315 + i * 55}" x2="450" y2="${315 + i * 55}" stroke="${shade(o.c, -0.22)}" stroke-width="3" stroke-dasharray="10 8"/>`).join("") +
      `<rect x="150" y="250" width="320" height="30" rx="15" fill="#fff" opacity=".22"/>`;
  },
  nebulizer(o) {
    return shadow(350, 200) +
      `<path d="M330 335 C330 380 300 360 300 400" stroke="#8fa6b5" stroke-width="12" fill="none" stroke-linecap="round"/>` +
      `<rect x="305" y="215" width="90" height="125" rx="18" fill="#eef6ff" stroke="#8fb4d6" stroke-width="4"/><rect x="305" y="290" width="90" height="50" rx="14" fill="#bfe0f7"/>` +
      `<rect x="390" y="248" width="70" height="36" rx="14" fill="#fff" stroke="#8fb4d6" stroke-width="4"/><rect x="318" y="188" width="64" height="32" rx="8" ${body(o.c)}/>` +
      `<g fill="#8fb4d6" opacity=".6"><circle cx="480" cy="250" r="5"/><circle cx="500" cy="236" r="4"/><circle cx="500" cy="266" r="4"/></g>` +
      `<rect x="190" y="395" width="320" height="170" rx="30" ${body(o.c)}/><rect x="190" y="395" width="320" height="28" rx="14" fill="#fff" opacity=".22"/>` +
      `<circle cx="270" cy="485" r="32" fill="#fff"/><circle cx="270" cy="485" r="20" fill="${shade(o.c, -0.2)}"/><line x1="270" y1="485" x2="282" y2="470" stroke="#fff" stroke-width="4" stroke-linecap="round"/>` +
      `<rect x="340" y="455" width="130" height="46" rx="12" fill="#fff"/><text x="405" y="487" text-anchor="middle" font-family="Arial" font-weight="700" font-size="20" fill="${shade(o.c, -0.3)}">ON / OFF</text>`;
  },
  scale(o) {
    return shadow(350, 190) +
      `<rect x="190" y="150" width="320" height="410" rx="56" ${body(o.c)}/>` +
      `<rect x="205" y="165" width="290" height="380" rx="46" fill="${shade(o.c, 0.55)}" opacity=".35"/>` +
      `<rect x="285" y="200" width="130" height="68" rx="10" fill="#10202e"/><text x="350" y="250" text-anchor="middle" font-family="monospace" font-size="38" font-weight="700" fill="#5eead4">62.4</text>` +
      `<g fill="#fff" opacity=".85"><ellipse cx="305" cy="380" rx="24" ry="48"/><ellipse cx="395" cy="380" rx="24" ry="48"/><ellipse cx="305" cy="450" rx="20" ry="22"/><ellipse cx="395" cy="450" rx="20" ry="22"/></g>` +
      `<text x="350" y="520" text-anchor="middle" font-family="Arial" font-size="15" letter-spacing="5" fill="#fff" opacity=".8">MEDINEST</text>`;
  },
  inhaler(o) {
    return shadow(350, 190) +
      `<g stroke="${o.c}" stroke-width="6" fill="none" stroke-linecap="round" opacity=".5"><path d="M320 150 q-16 -20 0 -40 q16 -20 0 -40"/><path d="M355 160 q-16 -20 0 -40 q16 -20 0 -40"/><path d="M390 150 q-16 -20 0 -40 q16 -20 0 -40"/></g>` +
      `<path d="M262 400 Q262 250 350 205 Q438 250 438 400Z" fill="#eaf7fa" stroke="${o.c}" stroke-width="5" opacity=".95"/><ellipse cx="350" cy="205" rx="30" ry="14" fill="${o.c}"/>` +
      `<path d="M285 380 Q290 290 330 255" stroke="#fff" stroke-width="10" fill="none" opacity=".7" stroke-linecap="round"/>` +
      `<rect x="230" y="395" width="240" height="165" rx="40" ${body(o.c)}/><rect x="230" y="395" width="240" height="28" rx="14" fill="#fff" opacity=".22"/>` +
      `<circle cx="300" cy="480" r="22" fill="#fff" opacity=".9"/><rect x="345" y="465" width="95" height="30" rx="15" fill="#fff" opacity=".9"/><circle cx="420" cy="480" r="9" fill="${o.c}"/>`;
  },
  firstaid(o) {
    return shadow(350, 200) +
      `<path d="M298 285 L298 245 Q298 225 318 225 L382 225 Q402 225 402 245 L402 285" stroke="${shade(o.c, -0.35)}" stroke-width="16" fill="none" stroke-linejoin="round"/>` +
      `<rect x="170" y="280" width="360" height="270" rx="30" ${body(o.c)}/><rect x="170" y="280" width="360" height="36" rx="18" fill="#fff" opacity=".2"/>` +
      `<rect x="170" y="395" width="360" height="12" fill="${shade(o.c, -0.2)}"/><rect x="330" y="378" width="40" height="46" rx="8" fill="#e8d9a8" stroke="#b7a468" stroke-width="3"/>` +
      `<rect x="334" y="440" width="32" height="90" rx="6" fill="#fff"/><rect x="305" y="469" width="90" height="32" rx="6" fill="#fff"/>` +
      `<rect x="334" y="300" width="32" height="70" rx="6" fill="#fff" opacity="0"/>`;
  },
  organizer(o) {
    const days = ["S", "M", "T", "W", "T", "F", "S"];
    return shadow(350, 220) +
      `<rect x="140" y="320" width="420" height="170" rx="24" ${body(o.c)}/>` +
      days.map((d, i) => { const x = 156 + i * 57; return `<rect x="${x}" y="335" width="48" height="140" rx="9" fill="#fff"/><rect x="${x}" y="335" width="48" height="36" rx="9" fill="${shade(o.c, 0.35)}"/>${txt(x + 24, 362, d, 30, 22, shade(o.c, -0.35))}<circle cx="${x + 24}" cy="420" r="9" fill="${["#f2b705", "#e8553f", "#43b581"][i % 3]}"/><circle cx="${x + 24}" cy="446" r="9" fill="${["#43b581", "#f2b705", "#e8553f"][i % 3]}"/>`; }).join("") +
      `<rect x="140" y="320" width="420" height="14" rx="7" fill="#fff" opacity=".25"/>`;
  }
};

// [shape, options] in the same order as the catalogue (10 per category)
export const artSpecs = [
  // Medicines
  [["carton", { c: "#2f7fd0", l1: "PARACETAMOL", l2: "TABLETS", icon: "pill" }],
   ["carton", { c: "#3aa57a", l1: "ANTACID", l2: "CHEWABLE", icon: "plus" }],
   ["sachets", { c: "#f08a24", l1: "ORS", l2: "ELECTROLYTE" }],
   ["bottle", { c: "#b8742a", cap: "#c0392b", l1: "ANTISEPTIC", l2: "LIQUID", icon: "plus" }],
   ["tin", { c: "#7b4fb0", l1: "COUGH", l2: "LOZENGES", pills: true }],
   ["spray", { c: "#4aa8d8", cap: "#2b6f96", l1: "SALINE", l2: "NASAL SPRAY" }],
   ["carton", { c: "#e5533d", l1: "FEVER CARE", l2: "HOME PACK", icon: "therm" }],
   ["bandage", { c: "#2f9ed6", l1: "BANDAGE", l2: "ADHESIVE PACK" }],
   ["tube", { c: "#1fb5c9", l1: "COOLING", l2: "PAIN GEL", icon: "drop" }],
   ["pump", { c: "#8fd3ea", cap: "#2b6f96", l1: "HAND", l2: "SANITIZER", icon: "drop" }]],
  // Vitamins & Supplements
  [["bottle", { c: "#f39c12", cap: "#d35400", l1: "VITAMIN C", l2: "TABLETS", icon: "orange", pills: true }],
   ["bottle", { c: "#f7c948", cap: "#c98f00", l1: "VITAMIN D3", l2: "CAPSULES", icon: "sun", pills: true }],
   ["bottle", { c: "#43b581", cap: "#1f7a55", l1: "MULTIVITAMIN", l2: "TABLETS", icon: "star", pills: true }],
   ["bottle", { c: "#8fb8e8", cap: "#3d6fb5", l1: "CALCIUM", l2: "TABLETS", icon: "bone", pills: true }],
   ["bottle", { c: "#9aa5b1", cap: "#4a5a6a", l1: "ZINC", l2: "TABLETS", icon: "t:Zn", pills: true }],
   ["bottle", { c: "#f4a259", cap: "#c4661f", l1: "VITAMIN B", l2: "COMPLEX", icon: "t:B", pills: true }],
   ["bottle", { c: "#3fb7b0", cap: "#1b7f79", l1: "OMEGA-3", l2: "CAPSULES", icon: "fish", pills: true }],
   ["bottle", { c: "#d9534f", cap: "#9b2d2a", l1: "IRON", l2: "TABLETS", icon: "t:Fe", pills: true }],
   ["tub", { c: "#35b6c9", cap: "#1d7f91", l1: "ELECTROLYTE", l2: "POWDER", icon: "drop" }],
   ["tub", { c: "#8a5a44", cap: "#4b2e1f", l1: "PROTEIN", l2: "NUTRITION MIX", icon: "t:P" }]],
  // Skin Care
  [["pump", { c: "#f3e6d8", cap: "#8e6bbf", l1: "GENTLE", l2: "CLEANSER", icon: "drop" }],
   ["jar", { c: "#f7efe9", cap: "#b08bd9", l1: "HYDRATING", l2: "MOISTURIZER" }],
   ["tube", { c: "#f5a623", l1: "SPF 50", l2: "SUNSCREEN", icon: "sun" }],
   ["tube", { c: "#4caf50", l1: "ALOE VERA", l2: "GEL", icon: "leaf" }],
   ["dropper", { c: "#d8c7f0", cap: "#6c4fa1", l1: "NIACINAMIDE", l2: "SERUM" }],
   ["stick", { c: "#e75480", l1: "LIP CARE" }],
   ["pump", { c: "#f4d6e0", cap: "#c2527a", l1: "BODY", l2: "LOTION", icon: "heart" }],
   ["tube", { c: "#6fb3e0", l1: "FACE WASH", l2: "GENTLE", icon: "drop" }],
   ["tube", { c: "#e58fb0", l1: "HAND", l2: "CREAM", icon: "heart" }],
   ["bottle", { c: "#cfe8f5", cap: "#5aa0c8", l1: "MICELLAR", l2: "WATER", icon: "drop", slim: true }]],
  // Hair Care
  [["flip", { c: "#2fa58f", cap: "#1c6e5e", l1: "NOURISHING", l2: "SHAMPOO", icon: "drop" }],
   ["flip", { c: "#e8a0bf", cap: "#b04f7f", l1: "DAILY", l2: "CONDITIONER", icon: "heart" }],
   ["bottle", { c: "#f2e9d8", cap: "#8b5a2b", l1: "COCONUT", l2: "HAIR OIL", icon: "coconut" }],
   ["flip", { c: "#3b82c4", cap: "#1d4f85", l1: "ANTI-DANDRUFF", l2: "SHAMPOO", icon: "plus" }],
   ["dropper", { c: "#f0c27b", cap: "#8a5a1a", l1: "HAIR", l2: "SERUM" }],
   ["jar", { c: "#7a4b9a", cap: "#4a2a63", l1: "REPAIR", l2: "HAIR MASK" }],
   ["flip", { c: "#ffd966", cap: "#d9a000", l1: "GENTLE BABY", l2: "SHAMPOO", icon: "duck" }],
   ["comb", { c: "#c98f5b", l1: "WIDE TOOTH COMB" }],
   ["flip", { c: "#6aa84f", cap: "#38761d", l1: "HERBAL", l2: "HAIR WASH", icon: "leaf" }],
   ["mist", { c: "#f6b8c8", cap: "#c2527a", l1: "LEAVE-IN", l2: "CONDITIONER" }]],
  // Baby Care
  [["pump", { c: "#ffe3ec", cap: "#e57ea0", l1: "BABY", l2: "LOTION", icon: "heart" }],
   ["wipes", { c: "#8fd3e8", cap: "#3a9dbd", l1: "BABY WIPES", l2: "SOFT & GENTLE" }],
   ["flip", { c: "#ffe08a", cap: "#d9a000", l1: "BABY", l2: "SHAMPOO", icon: "duck" }],
   ["diaper", { c: "#6cc6e8", l1: "BABY DIAPERS", l2: "PACK" }],
   ["bottle", { c: "#f7d9a8", cap: "#c98a2b", l1: "BABY MASSAGE", l2: "OIL", icon: "heart" }],
   ["pump", { c: "#bfe6f5", cap: "#3a9dbd", l1: "BABY", l2: "WASH", icon: "duck" }],
   ["shaker", { c: "#f6c1d6", cap: "#d6659a", l1: "BABY", l2: "POWDER", icon: "heart" }],
   ["tube", { c: "#f7a8c4", l1: "DIAPER RASH", l2: "CREAM", icon: "plus" }],
   ["feeding", { cap: "#5db7d8", l1: "FEEDING", l2: "BOTTLE" }],
   ["buds", { cap: "#4fb0d6", l1: "COTTON", l2: "BUDS" }]],
  // Health Devices
  [["thermometer", { c: "#2f8f83" }], ["oximeter", { c: "#3b6fb6" }], ["bp", { c: "#e0584f" }],
   ["glucometer", { c: "#7a5bb5" }], ["heatpad", { c: "#f08a5d" }], ["nebulizer", { c: "#4aa3df" }],
   ["scale", { c: "#2e3a4a" }], ["inhaler", { c: "#4fb3bf" }], ["firstaid", { c: "#e03e3e" }],
   ["organizer", { c: "#5b8def" }]]
];

const bgTints = [["#e8f4ef", "#1b6655"], ["#fff0e7", "#a94f32"], ["#efedff", "#5d579b"], ["#fff5d9", "#8a6922"], ["#fcebf0", "#a64e70"], ["#e8f1ff", "#315d91"]];

export function makeProductArt(name, groupIndex, itemIndex) {
  const [shape, opts] = artSpecs[groupIndex][itemIndex];
  const [bg, ink] = bgTints[groupIndex % bgTints.length];
  const art = draw[shape]({ ...opts, name });
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="700" height="700" viewBox="0 0 700 700"><rect width="700" height="700" fill="${bg}"/><circle cx="590" cy="110" r="110" fill="#fff" opacity=".55"/><circle cx="90" cy="600" r="150" fill="#fff" opacity=".35"/>${art}<text x="350" y="625" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-weight="700" font-size="${Math.min(30, 560 / (name.length * 0.56)).toFixed(1)}" fill="${ink}">${esc(name)}</text><text x="350" y="662" text-anchor="middle" font-family="Arial" font-size="14" letter-spacing="5" fill="${ink}" opacity=".6">MEDINEST</text></svg>`;
  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}
