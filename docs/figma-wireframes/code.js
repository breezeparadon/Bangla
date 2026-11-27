// Bangla Boxing Stadium — lo-fi wireframes (desktop 1440)
// Mirrors the sections rendered by the Next.js app in this repo.
// Style follows the DriveSure reference wireframe: grayscale, 1280 container,
// gray image placeholders, real copy, Header/Footer as components.
// Rerunnable: nodes from a previous run (tagged with plugin data) are removed first.

const TAG = "bangla-wf";
const errors = [];

const K = {
  black: "000000", ink: "111111", carbon: "2B2B2B", white: "FFFFFF",
  g50: "F5F5F5", g100: "EDEDED", g200: "D9D9D9", g300: "CCCCCC",
  g400: "A3A3A3", g500: "727272", g700: "444444", nav: "D4D4D4",
};

const NAV = ["Home", "Fight Schedule", "Blog", "Gallery", "About", "Contact Us"];

const NIGHTS = [
  { id: "2026-11-26", day: "26", mon: "NOV", label: "Thu 26 Nov", full: "Thursday 26 November 2026" },
  { id: "2026-11-27", day: "27", mon: "NOV", label: "Fri 27 Nov", full: "Friday 27 November 2026" },
  { id: "2026-11-28", day: "28", mon: "NOV", label: "Sat 28 Nov", full: "Saturday 28 November 2026" },
  { id: "2026-11-29", day: "29", mon: "NOV", label: "Sun 29 Nov", full: "Sunday 29 November 2026" },
  { id: "2026-11-30", day: "30", mon: "NOV", label: "Mon 30 Nov", full: "Monday 30 November 2026" },
  { id: "2026-12-01", day: "01", mon: "DEC", label: "Tue 1 Dec", full: "Tuesday 1 December 2026" },
];

const STADIUM = {
  address: "155/16 Phang Muang Sai Kor Rd., Patong, Phuket 83150, Thailand",
  phone: "+66 98 014 4264",
  email: "banglaboxingstadium.phuket@gmail.com",
};

const ARTICLES = [
  { cat: "Traditions", title: "Wai Kru and the Ritual That Opens Every Muay Thai Fight", desc: "The bows, music and movements before the first bell are part of the fight. Here’s what to look for from your seat.", date: "3 Nov 2026" },
  { cat: "The Sport", title: "Muay Thai Rules Explained for First-Time Fight Fans", desc: "Learn what counts as a clean strike, what happens in the clinch and how a bout can end.", date: "26 Oct 2026" },
  { cat: "The Sport", title: "What Is Muay Thai and What You Will See at a Live Fight", desc: "A first-time spectator’s guide to the eight limbs, the pre-fight ritual and a night at the stadium.", date: "26 Oct 2026" },
  { cat: "Plan Your Visit", title: "Muay Thai Fights Tonight in Phuket and How to Get In", desc: "Planning your evening in Patong? Check arrival times, seating and what to bring to the box office.", date: "17 Oct 2026" },
  { cat: "Plan Your Visit", title: "Muay Thai with the Family at a Phuket Boxing Stadium", desc: "Plan the seating, arrival and finish time for a family visit to a live fight night in Phuket.", date: "17 Oct 2026" },
  { cat: "Plan Your Visit", title: "Muay Thai Cost in Phuket for a Night at the Stadium", desc: "Compare ticket prices and plan what you might spend on transport, drinks and snacks.", date: "6 Oct 2026" },
  { cat: "Plan Your Visit", title: "Bangla Stadium Patong Muay Thai Fights and Tickets", desc: "How to choose your seat at Bangla Boxing Stadium, from the raised stands to the edge of the canvas.", date: "26 May 2026" },
];

// Sample booking used across the flow so totals stay consistent: Standard × 2 = ฿3,200
const SAMPLE = { night: NIGHTS[0], ticket: "Standard", seat: "Stadium seating", price: "฿1,600", qty: 2, total: "฿3,200" };

let F = {};

// ---------- primitives ----------
function hex(h) {
  return { r: parseInt(h.slice(0, 2), 16) / 255, g: parseInt(h.slice(2, 4), 16) / 255, b: parseInt(h.slice(4, 6), 16) / 255 };
}
function paint(h, o) {
  return [{ type: "SOLID", color: hex(h), opacity: o === undefined ? 1 : o }];
}

function box(dir, o) {
  o = o || {};
  const f = figma.createFrame();
  f.name = o.name || (dir === "H" ? "Row" : "Stack");
  f.layoutMode = dir === "H" ? "HORIZONTAL" : "VERTICAL";
  f.fills = o.fill ? paint(o.fill) : [];
  f.itemSpacing = o.gap || 0;
  let p = o.pad === undefined ? 0 : o.pad;
  if (!Array.isArray(p)) p = [p, p, p, p];
  else if (p.length === 2) p = [p[0], p[1], p[0], p[1]];
  f.paddingTop = p[0]; f.paddingRight = p[1]; f.paddingBottom = p[2]; f.paddingLeft = p[3];
  if (o.radius) f.cornerRadius = o.radius;
  if (o.stroke) { f.strokes = paint(o.stroke); f.strokeWeight = o.sw || 1; f.strokeAlign = "INSIDE"; }
  f.primaryAxisAlignItems = o.main || "MIN";
  f.counterAxisAlignItems = o.cross || "MIN";
  f.clipsContent = !!o.clip;
  if (o.w || o.h) f.resize(o.w || 100, o.h || 100);
  const fixW = !!o.w, fixH = !!o.h;
  if (dir === "H") { f.primaryAxisSizingMode = fixW ? "FIXED" : "AUTO"; f.counterAxisSizingMode = fixH ? "FIXED" : "AUTO"; }
  else { f.primaryAxisSizingMode = fixH ? "FIXED" : "AUTO"; f.counterAxisSizingMode = fixW ? "FIXED" : "AUTO"; }
  if (o.wrap) { f.layoutWrap = "WRAP"; f.counterAxisSpacing = o.gap || 0; }
  return f;
}

// append child; mode: "fill" (fill width), "fillH" (fill height too)
function add(parent, child, mode) {
  parent.appendChild(child);
  if (mode === "fill" || mode === "both") {
    if (child.type === "TEXT") child.textAutoResize = "HEIGHT";
    child.layoutSizingHorizontal = "FILL";
  }
  if (mode === "both" || mode === "fillV") child.layoutSizingVertical = "FILL";
  return child;
}
function addAll(parent, kids, mode) { kids.forEach(function (k) { add(parent, k, mode); }); return parent; }

function T(str, o) {
  o = o || {};
  const t = figma.createText();
  t.fontName = F[o.f || "r"];
  t.fontSize = o.size || 16;
  t.characters = String(str);
  t.fills = paint(o.color || K.ink);
  if (o.lh) t.lineHeight = { unit: "PERCENT", value: o.lh };
  if (o.ls) t.letterSpacing = { unit: "PERCENT", value: o.ls };
  if (o.upper) t.textCase = "UPPER";
  if (o.align) t.textAlignHorizontal = o.align;
  if (o.under) t.textDecoration = "UNDERLINE";
  if (o.w) { t.resize(o.w, Math.max(t.height, 1)); t.textAutoResize = "HEIGHT"; }
  t.name = o.name || String(str).slice(0, 48);
  return t;
}

function rule(parent, color) {
  const r = figma.createRectangle();
  r.name = "Divider";
  r.resize(100, 1);
  r.fills = paint(color || K.g200);
  parent.appendChild(r);
  r.layoutSizingHorizontal = "FILL";
  return r;
}

function imageIcon(dark) {
  const c = dark ? "6B6B6B" : "A8A8A8";
  const g = figma.createFrame();
  g.name = "Image icon";
  g.resize(56, 44);
  g.fills = [];
  g.strokes = paint(c); g.strokeWeight = 3; g.strokeAlign = "INSIDE";
  g.cornerRadius = 6;
  const sun = figma.createEllipse(); sun.resize(10, 10); sun.x = 11; sun.y = 9; sun.fills = paint(c); g.appendChild(sun);
  const m = figma.createPolygon(); m.pointCount = 3; m.resize(30, 18); m.x = 16; m.y = 19; m.fills = paint(c); g.appendChild(m);
  return g;
}

// image placeholder; w is a starting width (use add(...,"fill") to stretch)
function img(o) {
  o = o || {};
  const f = box("V", { name: o.name || "Image", fill: o.dark ? "3A3A3A" : K.g200, w: o.w || 400, h: o.h || 300, main: "CENTER", cross: "CENTER", radius: o.radius === undefined ? 12 : o.radius, clip: true, gap: 10 });
  f.appendChild(imageIcon(o.dark));
  if (o.label) f.appendChild(T(o.label, { size: 12, f: "m", color: o.dark ? K.g400 : K.g500, align: "CENTER" }));
  return f;
}

function absolute(parent, child, x, y) {
  parent.appendChild(child);
  child.layoutPositioning = "ABSOLUTE";
  child.x = x; child.y = y;
  return child;
}

function iconBox(size, o) {
  o = o || {};
  const f = figma.createFrame();
  f.name = "Icon" + (o.name ? " / " + o.name : "");
  f.resize(size, size);
  f.cornerRadius = o.round ? size / 2 : Math.max(3, size / 5);
  f.fills = o.fill ? paint(o.fill) : [];
  f.strokes = o.fill ? [] : paint(o.color || K.g500);
  f.strokeWeight = 1.5; f.strokeAlign = "INSIDE";
  return f;
}

function chevron(color) {
  const f = figma.createFrame(); f.name = "Chevron"; f.resize(16, 16); f.fills = [];
  const v = figma.createVector();
  v.vectorPaths = [{ windingRule: "NONE", data: "M 0 0 L 5 5 L 10 0" }];
  v.strokes = paint(color || K.ink); v.strokeWeight = 2; v.fills = [];
  f.appendChild(v); v.x = 3; v.y = 5;
  return f;
}

function iconRow(text, o) {
  o = o || {};
  const r = box("H", { name: "Icon row", gap: 8, cross: "CENTER" });
  r.appendChild(iconBox(16, { name: o.icon, color: o.dark ? K.g400 : K.g500 }));
  r.appendChild(T(text, { size: o.size || 14, f: o.f || "r", color: o.color || (o.dark ? K.g300 : K.g700) }));
  return r;
}

const BTN = {
  primary: { fill: K.ink, color: K.white },
  outline: { stroke: K.ink, color: K.ink },
  outlineLight: { stroke: K.white, color: K.white },
  white: { fill: K.white, color: K.ink },
  secondary: { fill: K.white, stroke: K.g300, color: K.ink },
};
function btn(label, v, o) {
  o = o || {};
  const s = BTN[v || "primary"];
  const b = box("H", { name: "Button / " + label, fill: s.fill, stroke: s.stroke, radius: 8, pad: [0, o.px || 20], h: o.h || 48, gap: 8, cross: "CENTER", main: "CENTER" });
  b.appendChild(T(label, { f: "s", size: o.size || 15, color: s.color }));
  return b;
}
function link(label, o) {
  o = o || {};
  return T(label, { f: "s", size: o.size || 14, color: o.color || K.ink, under: o.under !== false, name: "Link / " + label });
}
function chip(label, o) {
  o = o || {};
  const c = box("H", { name: "Tag / " + label, fill: o.fill || K.g100, radius: 4, pad: [4, 8], stroke: o.stroke });
  c.appendChild(T(label, { size: 11, f: "s", color: o.color || K.g700 }));
  return c;
}
function eyebrow(text, dark) { return T(text, { f: "b", size: 12, ls: 14, upper: true, color: dark ? K.g300 : K.g700, name: "Eyebrow" }); }
function h1(text, o) { o = o || {}; return T(text, { f: "x", size: o.size || 64, lh: 100, ls: -4, color: o.color || K.ink, name: "H1" }); }
function h2(text, o) { o = o || {}; return T(text, { f: "b", size: o.size || 40, lh: 115, ls: -3, color: o.color || K.ink, name: "H2" }); }
function para(text, o) { o = o || {}; return T(text, { size: o.size || 16, lh: 165, color: o.color || K.g700, w: o.w }); }

function circleBtn(glyph, dark) {
  const c = box("H", { name: "Icon button", w: 44, h: 44, radius: 22, stroke: dark ? K.g400 : K.g300, main: "CENTER", cross: "CENTER", fill: dark ? null : K.white });
  c.appendChild(T(glyph, { size: 16, f: "s", color: dark ? K.white : K.ink }));
  return c;
}
function arrows(dark) { const r = box("H", { name: "Carousel arrows", gap: 8 }); r.appendChild(circleBtn("←", dark)); r.appendChild(circleBtn("→", dark)); return r; }

function field(value, o) {
  o = o || {};
  const f = box("H", { name: "Field", fill: K.white, stroke: K.g300, radius: 8, pad: [0, 14], h: o.h || 48, main: "SPACE_BETWEEN", cross: o.top ? "MIN" : "CENTER", w: o.w || 240 });
  if (o.top) { f.paddingTop = 12; }
  f.appendChild(T(value, { size: 15, color: o.placeholder ? K.g400 : K.ink }));
  if (o.select) f.appendChild(chevron(K.g500));
  return f;
}
function labelled(label, fieldNode, o) {
  o = o || {};
  const g = box("V", { name: "Field / " + label, gap: 6 });
  g.appendChild(T(label, { size: o.small ? 12 : 14, f: o.small ? "r" : "s", color: o.small ? K.g500 : K.ink }));
  add(g, fieldNode, "fill");
  if (o.hint) add(g, T(o.hint, { size: 12, color: K.g500 }), "fill");
  return g;
}
function quantity(n) {
  const f = box("H", { name: "Quantity", fill: K.white, stroke: K.g300, radius: 8, pad: [0, 6], h: 48, w: 160, main: "SPACE_BETWEEN", cross: "CENTER" });
  ["−", String(n), "+"].forEach(function (g, i) {
    const c = box("H", { w: 40, h: 40, main: "CENTER", cross: "CENTER", name: i === 1 ? "Value" : "Step" });
    c.appendChild(T(g, { size: 16, f: i === 1 ? "b" : "s" }));
    f.appendChild(c);
  });
  return f;
}

// accordion list (FAQ / ticket conditions)
function accordion(items) {
  const list = box("V", { name: "Accordion" });
  list.strokes = paint(K.g200); list.strokeTopWeight = 1; list.strokeBottomWeight = 0; list.strokeLeftWeight = 0; list.strokeRightWeight = 0;
  items.forEach(function (it, i) {
    const item = box("V", { name: "Item" + (i === 0 ? " (open)" : ""), pad: [18, 0], gap: 10 });
    item.strokes = paint(K.g200); item.strokeTopWeight = 0; item.strokeBottomWeight = 1; item.strokeLeftWeight = 0; item.strokeRightWeight = 0;
    add(list, item, "fill");
    const q = box("H", { name: "Question", main: "SPACE_BETWEEN", cross: "CENTER", gap: 16 });
    add(item, q, "fill");
    add(q, T(it.q, { f: "s", size: 16 }), "fill");
    const ch = chevron(K.ink); if (i === 0) ch.rotation = 180; q.appendChild(ch);
    if (i === 0) {
      add(item, para(it.a, { size: 14 }), "fill");
      if (it.link) item.appendChild(link(it.link));
    }
  });
  return list;
}

// ---------- page scaffolding ----------
let comps = {};
let cursor = { x: 0, y: 0, rowH: 0 };

function tag(n) { n.setPluginData(TAG, "1"); return n; }

function newPage(num, title, route, note) {
  const p = box("V", { name: num + " " + title, fill: K.white, w: 1440 });
  p.x = cursor.x; p.y = cursor.y;
  tag(p);
  const lbl = T(num + "  " + title, { f: "b", size: 32, name: "Label / " + title });
  lbl.x = cursor.x; lbl.y = cursor.y - 120; tag(lbl);
  const sub = T(route + (note ? "   ·   " + note : ""), { size: 16, color: K.g500, w: 1440, name: "Route / " + title });
  sub.x = cursor.x; sub.y = cursor.y - 72; tag(sub);
  cursor.x += 1440 + 240;
  return p;
}
function finishPage(p) { cursor.rowH = Math.max(cursor.rowH, p.height); }
function newRow() { cursor.y += cursor.rowH + 480; cursor.x = cursor.x0; cursor.rowH = 0; }

function header(page, active) {
  const inst = comps.header.createInstance();
  add(page, inst, "fill");
  if (active) {
    const t = inst.findOne(function (n) { return n.type === "TEXT" && n.name === "Nav / " + active; });
    if (t) { t.fontName = F.s; t.fills = paint(K.white); t.textDecoration = "UNDERLINE"; }
  }
  return inst;
}
function footer(page) { const inst = comps.footer.createInstance(); add(page, inst, "fill"); return inst; }

// full-width section + 1280 container
function section(page, name, o) {
  o = o || {};
  const sec = box("V", { name: name, fill: o.fill || K.white, pad: [o.py === undefined ? 96 : o.py, 80] });
  add(page, sec, "fill");
  const wrap = box("V", { name: "Container", gap: o.gap === undefined ? 0 : o.gap });
  add(sec, wrap, "fill");
  return wrap;
}
function row(parent, o) { const r = box("H", o || {}); add(parent, r, "fill"); return r; }
function col(parent, o) { const c = box("V", o || {}); add(parent, c, o && o.w ? undefined : "fill"); return c; }

function sectionHead(parent, o) {
  const r = row(parent, { name: "Section heading", main: "SPACE_BETWEEN", cross: "MAX", gap: 24 });
  const l = box("V", { gap: 12, name: "Heading" });
  r.appendChild(l);
  if (o.eyebrow) l.appendChild(eyebrow(o.eyebrow, o.dark));
  l.appendChild(h2(o.title, { color: o.dark ? K.white : K.ink }));
  if (o.sub) l.appendChild(para(o.sub, { size: 15, color: o.dark ? K.g300 : K.g500, w: o.subW }));
  if (o.right) r.appendChild(o.right);
  return r;
}

// ---------- components ----------
function buildHeader() {
  const c = figma.createComponent();
  c.name = "Header / Desktop";
  c.layoutMode = "HORIZONTAL";
  c.resize(1440, 78);
  c.primaryAxisSizingMode = "FIXED"; c.counterAxisSizingMode = "FIXED";
  c.paddingLeft = 80; c.paddingRight = 80;
  c.primaryAxisAlignItems = "SPACE_BETWEEN"; c.counterAxisAlignItems = "CENTER";
  c.fills = paint(K.black);
  const logo = box("H", { name: "Wordmark", gap: 10, cross: "CENTER" });
  const mark = figma.createEllipse(); mark.name = "Logo"; mark.resize(43, 43); mark.fills = paint("4A4A4A"); logo.appendChild(mark);
  const wm = box("V", { gap: 2 });
  wm.appendChild(T("BANGLA BOXING", { f: "x", size: 15, color: K.white }));
  wm.appendChild(T("STADIUM · PHUKET", { f: "s", size: 9, ls: 29, color: K.g400 }));
  logo.appendChild(wm); c.appendChild(logo);
  const nav = box("H", { name: "Nav", gap: 32, cross: "CENTER" });
  NAV.forEach(function (l) { nav.appendChild(T(l, { f: "m", size: 13, color: K.nav, name: "Nav / " + l })); });
  c.appendChild(nav);
  const right = box("H", { name: "Actions", gap: 14, cross: "CENTER" });
  const lang = box("H", { name: "Language", gap: 6, cross: "CENTER" });
  lang.appendChild(iconBox(16, { round: true, color: K.g300, name: "Globe" }));
  lang.appendChild(T("EN", { f: "s", size: 12, color: K.white }));
  lang.appendChild(chevron(K.white));
  right.appendChild(lang);
  right.appendChild(iconBox(20, { color: K.white, name: "Cart" }));
  right.appendChild(btn("Book Tickets", "white", { h: 40, size: 14, px: 16 }));
  c.appendChild(right);
  return c;
}

function buildFooter() {
  const c = figma.createComponent();
  c.name = "Footer / Desktop";
  c.layoutMode = "VERTICAL";
  c.resize(1440, 300);
  c.counterAxisSizingMode = "FIXED"; c.primaryAxisSizingMode = "AUTO";
  c.paddingLeft = 80; c.paddingRight = 80; c.paddingTop = 56; c.paddingBottom = 24;
  c.itemSpacing = 40;
  c.fills = paint(K.black);
  const r = box("H", { name: "Columns", gap: 32 });
  add(c, r, "fill");
  const brand = col(r, { gap: 16, name: "Brand" });
  const logo = box("H", { name: "Wordmark", gap: 10, cross: "CENTER" });
  const mark = figma.createEllipse(); mark.resize(43, 43); mark.fills = paint("4A4A4A"); logo.appendChild(mark);
  const wm = box("V", { gap: 2 });
  wm.appendChild(T("BANGLA BOXING", { f: "x", size: 15, color: K.white }));
  wm.appendChild(T("STADIUM · PHUKET", { f: "s", size: 9, ls: 29, color: K.g400 }));
  logo.appendChild(wm); brand.appendChild(logo);
  brand.appendChild(T("Live Muay Thai in Patong, Phuket.", { size: 13, color: K.g300 }));
  function listCol(title, items) {
    const k = col(r, { gap: 14, name: title });
    k.appendChild(T(title, { f: "s", size: 14, color: K.white }));
    items.forEach(function (i) { k.appendChild(T(i, { size: 13, color: K.g300 })); });
    return k;
  }
  listCol("Explore", ["Book Tickets", "About the Stadium", "Blog", "Gallery", "FAQ"]);
  listCol("Booking information", ["Privacy Policy", "Terms & Conditions", "Cancellation / Refund Policy", "Payment Information"]);
  const contact = col(r, { gap: 12, name: "Contact & Location" });
  contact.appendChild(T("Contact & Location", { f: "s", size: 14, color: K.white }));
  [STADIUM.address, STADIUM.phone, STADIUM.email, "WhatsApp"].forEach(function (i) { add(contact, iconRow(i, { dark: true, size: 13 }), "fill"); });
  contact.appendChild(T("Get Directions ↗", { f: "s", size: 13, color: K.white }));
  rule(c, "333333");
  c.appendChild(T("© Bangla Boxing Stadium", { size: 12, color: K.g400 }));
  return c;
}

// ---------- shared blocks ----------
function contentHero(page, o) {
  const w = section(page, "Hero (ContentHero)", { fill: K.g100, py: 80 });
  const r = row(w, { gap: 56, cross: "CENTER" });
  const l = col(r, { gap: 20 });
  l.appendChild(eyebrow(o.eyebrow));
  add(l, h1(o.title, { size: o.size || 72 }), "fill");
  add(l, para(o.desc, { size: 18 }), "fill");
  if (o.button) l.appendChild(o.button);
  if (o.right) add(r, o.right, "fill");
  else add(r, img({ h: 440, label: o.image }), "fill");
  return w;
}

// dark hero with background photo on the right (schedule / booking / cart)
function photoHero(page, o) {
  const w = section(page, "Hero (photo background)", { fill: K.g200, py: o.py || 72 });
  const r = row(w, { gap: 48, cross: "CENTER" });
  const l = box("V", { gap: 16, w: 640 });
  r.appendChild(l);
  l.appendChild(eyebrow(o.eyebrow));
  add(l, h1(o.title, { size: o.size || 64 }), "fill");
  add(l, para(o.desc, { size: 17 }), "fill");
  if (o.extra) l.appendChild(o.extra);
  add(r, img({ h: o.imgH || 240, label: o.image, radius: 12 }), "fill");
  return w;
}

function fightCard(n, i, o) {
  o = o || {};
  const card = box("V", { name: "Fight card / " + n.label, fill: K.white, stroke: K.g200, radius: 12, clip: true });
  const im = img({ h: o.imgH || 280, radius: 0, label: o.schedule ? "Fight photo (poster overlays when published)" : "Fight poster or photo" });
  add(card, im, "fill");
  if (!o.schedule) {
    const badge = box("V", { name: "Date badge", fill: K.white, radius: 8, pad: [8, 12], cross: "CENTER" });
    badge.appendChild(T(n.day, { f: "b", size: 24 }));
    badge.appendChild(T(n.mon, { f: "s", size: 11, color: K.g700 }));
    absolute(im, badge, 16, 16);
    const pc = chip("Poster coming soon", { fill: K.ink, color: K.white });
    im.appendChild(pc); pc.layoutPositioning = "ABSOLUTE"; pc.x = im.width - 16 - pc.width; pc.y = im.height - 16 - pc.height;
    pc.constraints = { horizontal: "MAX", vertical: "MAX" };
  }
  const body = box("V", { name: "Body", pad: 20, gap: 10 });
  add(card, body, "fill");
  const top = box("H", { gap: 8, cross: "CENTER" });
  top.appendChild(T(i === 0 ? "Next fight night" : "Live Muay Thai", { f: "s", size: 12, color: K.g700 }));
  if (o.schedule) top.appendChild(chip("Poster pending"));
  body.appendChild(top);
  add(body, T(o.schedule ? n.full : n.label, { f: "b", size: 22, ls: -2 }), "fill");
  body.appendChild(iconRow("9:00 PM Phuket time", { icon: "Clock" }));
  body.appendChild(iconRow(o.schedule ? "Bangla Boxing Stadium" : "Patong, Phuket", { icon: "Map pin" }));
  rule(body);
  const foot = row(body, { main: "SPACE_BETWEEN", cross: "CENTER" });
  foot.appendChild(T(o.schedule ? "From ฿1,600" : "From ฿1,600 / person", { size: 14, f: "s" }));
  foot.appendChild(T("Book Ticket →", { f: "s", size: 14, under: true }));
  return card;
}

function articleCard(a) {
  const card = box("V", { name: "Article card", fill: K.white, stroke: K.g200, radius: 12, clip: true });
  add(card, img({ h: 220, radius: 0, label: "Article image" }), "fill");
  const b = box("V", { pad: 24, gap: 10, name: "Body" });
  add(card, b, "fill");
  b.appendChild(T(a.cat, { f: "s", size: 12, color: K.g700 }));
  add(b, T(a.title, { f: "b", size: 20, lh: 120 }), "fill");
  add(b, para(a.desc, { size: 14 }), "fill");
  rule(b);
  const m = row(b, { main: "SPACE_BETWEEN", cross: "CENTER" });
  m.appendChild(T(a.date + " · 3 min read", { size: 12, color: K.g500 }));
  m.appendChild(T("↗", { f: "s", size: 16 }));
  return card;
}

function callout(page, quote) {
  const w = section(page, "Booking callout", { fill: K.carbon, py: 64 });
  const r = row(w, { main: "SPACE_BETWEEN", cross: "CENTER", gap: 24 });
  const l = box("V", { gap: 10 });
  r.appendChild(l);
  l.appendChild(iconRow("Fight nights in Patong, Phuket", { dark: true, f: "s", size: 13 }));
  l.appendChild(h2("Your Fight Night Starts Here", { color: K.white }));
  if (quote) l.appendChild(T(quote, { f: "m", size: 17, color: K.white }));
  r.appendChild(btn("Book Tickets Now  →", "white"));
}

function stepper(parent, current, list) {
  const steps = list || ["Date", "Tickets & guests", "Your details", "Review"];
  const r = row(parent, { gap: 12, name: "Booking progress" });
  steps.forEach(function (s, i) {
    const on = i === current;
    const done = current === -1 || i < current;
    const it = box("H", { name: "Step / " + s, fill: on ? K.g100 : K.white, stroke: on ? K.ink : K.g200, sw: on ? 2 : 1, radius: 8, pad: [10, 12], gap: 10, cross: "CENTER" });
    add(r, it, "fill");
    const n = box("H", { w: 28, h: 28, radius: 14, fill: on ? K.ink : K.g100, main: "CENTER", cross: "CENTER", name: "Number" });
    n.appendChild(T(done ? "✓" : String(i + 1), { f: "b", size: 12, color: on ? K.white : K.ink }));
    it.appendChild(n);
    it.appendChild(T(s, { f: "s", size: 14, color: on ? K.ink : K.g500 }));
  });
  return r;
}

function stepActions(parent, back, next, o) {
  o = o || {};
  rule(parent);
  const r = row(parent, { main: "SPACE_BETWEEN", cross: "CENTER" });
  if (back) r.appendChild(o.backLink ? link(back) : btn(back, "secondary"));
  else r.appendChild(box("H", { name: "Spacer" }));
  r.appendChild(btn(next, "primary"));
  return r;
}

function summaryAside(parent, o) {
  o = o || {};
  const a = box("V", { name: "Booking summary (aside)", fill: K.white, stroke: K.g200, radius: 12, clip: true, w: 440 });
  parent.appendChild(a);
  const head = box("V", { fill: K.carbon, pad: [18, 24], gap: 6, name: "Summary header" });
  add(a, head, "fill");
  head.appendChild(eyebrow(o.cart ? "Order summary" : "Booking summary", true));
  head.appendChild(T(o.cart ? "Cart total" : "Your fight night", { f: "b", size: 20, color: K.white }));
  const b = box("V", { pad: 24, gap: 14, name: "Summary body" });
  add(a, b, "fill");
  if (!o.cart) {
    add(b, img({ h: 210, label: "Fight poster (or stadium photo)" }), "fill");
    b.appendChild(T("Official fight poster pending for this date.", { size: 12, color: K.g500 }));
    b.appendChild(iconRow(SAMPLE.night.full, { icon: "Calendar", f: "b", color: K.ink }));
    b.appendChild(iconRow("9:00 PM Phuket time · Doors 8:00 PM", { icon: "Clock" }));
    b.appendChild(iconRow("Bangla Boxing Stadium", { icon: "Map pin" }));
    rule(b);
  }
  if (o.noTotal) {
    b.appendChild(T("Choose a ticket type in the next step · from ฿1,600 / person", { size: 14, color: K.g700 }));
    return a;
  }
  const li = row(b, { main: "SPACE_BETWEEN" });
  li.appendChild(T(SAMPLE.ticket + " · " + SAMPLE.qty + " guests", { size: 14 }));
  li.appendChild(T(o.cart ? SAMPLE.total : SAMPLE.qty + " × " + SAMPLE.price, { size: 14, f: "s" }));
  rule(b);
  const tot = row(b, { main: "SPACE_BETWEEN", cross: "CENTER" });
  tot.appendChild(T("Total", { f: "s", size: 14 }));
  tot.appendChild(T(SAMPLE.total + " THB", { f: "b", size: 22 }));
  if (o.cart) {
    add(b, btn("Proceed to Checkout  →", "primary"), "fill");
    add(b, iconRow("No account needed. Your booking confirmation is sent by email.", { icon: "Shield", size: 12 }), "fill");
    b.appendChild(T("Booking preview · Sample prices · No live reservation", { size: 12, color: K.g500 }));
  } else {
    b.appendChild(T("Booking preview · No live reservation", { size: 12, color: K.g500 }));
    if (o.remove) b.appendChild(link("Remove tickets", { size: 12 }));
  }
  return a;
}

function bookingBody(page) {
  const w = section(page, "Booking flow", { fill: K.g50, py: 44, gap: 24 });
  return w;
}
function mainCard(parent) {
  const c = box("V", { name: "Step card", fill: K.white, stroke: K.g200, radius: 12, pad: 32, gap: 16 });
  add(parent, c, "fill");
  return c;
}

function calendar(parent) {
  const cal = box("V", { name: "Fight calendar", stroke: K.g200, radius: 12, pad: 20, gap: 12, fill: K.white });
  add(parent, cal, "fill");
  const head = row(cal, { main: "SPACE_BETWEEN", cross: "CENTER" });
  head.appendChild(circleBtn("‹"));
  head.appendChild(T("November 2026", { f: "b", size: 18 }));
  head.appendChild(circleBtn("›"));
  const wk = row(cal, { name: "Weekdays" });
  ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].forEach(function (d) {
    const c = box("H", { h: 28, main: "CENTER", cross: "CENTER" }); add(wk, c, "fill");
    c.appendChild(T(d, { f: "s", size: 12, color: K.g500 }));
  });
  const offset = 6, days = 30; // Nov 2026 starts on Sunday, Monday-first grid
  const weeks = Math.ceil((offset + days) / 7);
  for (let w = 0; w < weeks; w++) {
    const r = row(cal, { name: "Week " + (w + 1) });
    for (let d = 0; d < 7; d++) {
      const num = w * 7 + d - offset + 1;
      const c = box("H", { h: 48, main: "CENTER", cross: "CENTER", name: "Day" });
      add(r, c, "fill");
      if (num < 1 || num > days) continue;
      if (num === 26) {
        const s = box("H", { w: 38, h: 38, radius: 19, fill: K.ink, main: "CENTER", cross: "CENTER", name: "Selected" });
        s.appendChild(T(String(num), { f: "b", size: 14, color: K.white })); c.appendChild(s);
      } else if (num > 26) {
        const s = box("H", { w: 38, h: 38, radius: 19, fill: K.g100, stroke: K.g700, main: "CENTER", cross: "CENTER", name: "Fight night" });
        s.appendChild(T(String(num), { f: "s", size: 14 })); c.appendChild(s);
      } else {
        c.appendChild(T(String(num), { size: 14, color: K.g400, name: "Unavailable" }));
      }
    }
  }
  rule(cal);
  const lg = row(cal, { gap: 20, cross: "CENTER", name: "Legend" });
  const l1 = box("H", { gap: 6, cross: "CENTER" }); l1.appendChild(iconBox(12, { round: true, color: K.g700 })); l1.appendChild(T("Fight night", { size: 12, color: K.g700 }));
  const l2 = box("H", { gap: 6, cross: "CENTER" }); l2.appendChild(iconBox(12, { round: true, fill: K.ink })); l2.appendChild(T("Selected", { size: 12, color: K.g700 }));
  lg.appendChild(l1); lg.appendChild(l2); lg.appendChild(T("Phuket time", { size: 12, color: K.g700 }));
  return cal;
}

function ticketTerms(page) {
  const w = section(page, "Ticket conditions", { fill: K.white, py: 72 });
  const r = row(w, { gap: 48 });
  const l = box("V", { gap: 12, w: 400 }); r.appendChild(l);
  l.appendChild(eyebrow("Before you book"));
  l.appendChild(h2("Ticket conditions"));
  add(r, accordion([
    { q: "What your ticket includes", a: "Each ticket covers the full card for the selected night and includes a stadium T-shirt." },
    { q: "Seating", a: "" },
    { q: "Arriving at the stadium", a: "" },
    { q: "Date changes, cancellations and refunds", a: "" },
  ]), "fill");
}

const bookingHero = function (page, title, desc) {
  photoHero(page, { eyebrow: "Bangla Boxing Stadium · Patong", title: title, desc: desc, size: 56, py: 48, imgH: 160, image: "Background photo (wide.webp)" });
};

// ---------- pages ----------
function pageHome() {
  const p = newPage("01", "Home", "/", "Quick Booking → Book Ticket (Step 2) → Checkout");
  header(p, "Home");

  // Hero
  const hw = section(p, "Hero (video + image fallback)", { fill: K.g200, py: 96 });
  const hr = row(hw, { gap: 40, cross: "CENTER" });
  const hl = col(hr, { gap: 22 });
  hl.appendChild(eyebrow("Live Muay Thai · Patong, Phuket"));
  add(hl, h1("BANGLA BOXING\nSTADIUM", { size: 84 }), "fill");
  hl.appendChild(para("Watch live Muay Thai in the heart of Patong. Pick your fight night and book your seat.", { size: 18, w: 520 }));
  const hb = box("H", { gap: 12 }); hl.appendChild(hb);
  hb.appendChild(btn("Book Your Fight Night  →", "primary"));
  hb.appendChild(btn("Fight Schedule", "outline"));
  const nc = box("V", { name: "Next fight night card", fill: K.white, stroke: K.g300, radius: 12, pad: 20, gap: 16, w: 300 });
  hr.appendChild(nc);
  nc.appendChild(iconRow("NEXT FIGHT NIGHT", { icon: "Dot", f: "b", size: 11, color: K.ink }));
  const nr = box("H", { gap: 14, cross: "CENTER" }); add(nc, nr, "fill");
  const db = box("V", { fill: K.ink, radius: 6, pad: [6, 10], cross: "CENTER", name: "Date block" });
  db.appendChild(T(SAMPLE.night.day, { f: "b", size: 26, color: K.white })); db.appendChild(T("NOV", { f: "s", size: 11, color: K.white }));
  nr.appendChild(db);
  const nt = col(nr, { gap: 4 });
  add(nt, T(SAMPLE.night.full, { f: "s", size: 14 }), "fill");
  nt.appendChild(iconRow("9:00 PM Phuket time", { size: 12 }));
  nt.appendChild(iconRow("Patong, Phuket", { size: 12 }));
  rule(nc);
  const np = row(nc, { main: "SPACE_BETWEEN", cross: "CENTER" });
  np.appendChild(T("From ฿1,600 / person", { size: 13, f: "s" }));
  np.appendChild(circleBtn("→"));
  absolute(hw.parent, chip("Background video (hero.mp4) · Image fallback (hero.webp) · Pause button"), 80, 24);

  // Quick booking
  const qw = section(p, "Quick Booking", { fill: K.g50, py: 44 });
  const qc = box("H", { name: "Quick Booking card", fill: K.white, stroke: K.g200, radius: 12, pad: 32, gap: 32 });
  add(qw, qc, "fill");
  const ql = col(qc, { gap: 20 });
  const qh = row(ql, { main: "SPACE_BETWEEN", cross: "MAX" });
  const qt = box("V", { gap: 6 }); qh.appendChild(qt);
  qt.appendChild(eyebrow("Quick Booking")); qt.appendChild(h2("Book your fight night", { size: 32 }));
  qh.appendChild(T("Ticket price  ฿1,600 / person", { size: 14, f: "s" }));
  const qf = row(ql, { gap: 12, cross: "MAX", name: "Form" });
  add(qf, labelled("Fight date", field(SAMPLE.night.label + " · 9:00 PM", { select: true })), "fill");
  add(qf, labelled("Ticket type", field("Standard · ฿1,600", { select: true })), "fill");
  const gq = labelled("Guests", quantity(SAMPLE.qty)); qf.appendChild(gq);
  qf.appendChild(btn("Continue to Booking  →", "primary"));
  const qm = row(ql, { main: "SPACE_BETWEEN" });
  qm.appendChild(T("Preview dates · All times in Phuket", { size: 12, color: K.g500 }));
  qm.appendChild(T("Estimated total  " + SAMPLE.total, { size: 13, f: "s" }));
  const qr = box("V", { gap: 8, w: 224, name: "Poster panel" }); qc.appendChild(qr);
  add(qr, img({ h: 176, dark: true, label: "Fight photo" }), "fill");
  add(qr, T("Poster coming soon for " + SAMPLE.night.label + ".", { size: 12, color: K.g500 }), "fill");
  add(qr, chip("State: when a poster exists → “View full poster ↗”"), undefined);

  // Upcoming fight nights
  const uw = section(p, "Upcoming fight nights (carousel)", { gap: 32 });
  const right = box("H", { gap: 20, cross: "CENTER" });
  right.appendChild(link("View schedule →")); right.appendChild(arrows());
  sectionHead(uw, { eyebrow: "Choose your night", title: "Upcoming fight nights", sub: "Preview dates · All times in Phuket", right: right });
  const ur = row(uw, { gap: 16, name: "Track (7 nights, 3 visible)" });
  NIGHTS.slice(0, 3).forEach(function (n, i) { add(ur, fightCard(n, i), "fill"); });

  // The Stadium
  const sw = section(p, "The Stadium", { fill: K.g50, gap: 40 });
  const sr = row(sw, { gap: 64, cross: "CENTER" });
  const si = img({ h: 440, label: "Stadium photo carousel · 01 / 03 · Fight night in Patong" });
  add(sr, si, "fill");
  absolute(si, arrows(true), si.width - 120, si.height - 68);
  si.children[si.children.length - 1].constraints = { horizontal: "MAX", vertical: "MAX" };
  const st = col(sr, { gap: 16 });
  st.appendChild(eyebrow("The Stadium"));
  st.appendChild(h2("Bangla Boxing Stadium"));
  add(st, para("Get ready for a night of heart-pounding Muay Thai action! Watch elite fighters go head-to-head in electrifying bouts, showcasing raw power, lightning speed, and unmatched skill — all in the authentic atmosphere of Bangla Boxing Stadium, right in the vibrant heart of Patong, Phuket."), "fill");
  st.appendChild(link("Explore the experience ↓"));
  const stats = row(sw, { gap: 16, name: "Stats" });
  [["EXPERTS", "65"], ["FIGHTS", "5,340"], ["YEARS", "20"]].forEach(function (s) {
    const b = box("V", { fill: K.white, stroke: K.g200, radius: 8, pad: 24, gap: 4, cross: "CENTER" });
    add(stats, b, "fill");
    b.appendChild(T(s[0], { f: "s", size: 12, ls: 11, color: K.g500 }));
    b.appendChild(T(s[1], { f: "b", size: 38 }));
  });

  // Why Bangla
  const ww = section(p, "Why Bangla", { gap: 36 });
  sectionHead(ww, { eyebrow: "Why Bangla", title: "Why Bangla Boxing Stadium?" });
  const wr = row(ww, { gap: 16 });
  [["Authentic Live Muay Thai Experience", "Watch Thai and international fighters compete in the ring."],
   ["Located in the Heart of Patong", "Find us behind Jungceylon, across from Banzaan Fresh Market."],
   ["Exciting Fight Nights", "Catch a full fight card, from the first bell to the main event."],
   ["Easy Online Ticket Booking", "Pick a fight night, choose your seat type and see the total upfront."]].forEach(function (c) {
    const a = box("V", { fill: K.g50, stroke: K.g200, radius: 12, pad: 24, gap: 12, name: "Reason card" });
    add(wr, a, "fill");
    a.appendChild(iconBox(44, { fill: K.ink }));
    add(a, T(c[0], { f: "b", size: 17, lh: 130 }), "fill");
    add(a, para(c[1], { size: 14 }), "fill");
  });

  // Experience
  const ew = section(p, "The Fight Night Experience", { fill: K.black, gap: 32 });
  sectionHead(ew, { eyebrow: "Inside the Arena", title: "The Fight Night Experience", dark: true, sub: "See the pre-fight rituals, hear the crowd rise, and feel how close you are to the action.", subW: 520, right: btn("View gallery  ↗", "outlineLight") });
  const er = row(ew, { gap: 16 });
  add(er, img({ h: 404, dark: true, label: "The action" }), "fill");
  const ec = box("V", { gap: 16, w: 470 }); er.appendChild(ec);
  add(ec, img({ h: 194, dark: true, label: "The crowd" }), "fill");
  add(ec, img({ h: 194, dark: true, label: "The stadium" }), "fill");

  // Reviews
  const rw = section(p, "Reviews & Testimonials (carousel)", { fill: K.g50, gap: 32 });
  sectionHead(rw, { eyebrow: "Reviews & Testimonials", title: "From the fight night crowd", right: arrows() });
  const rr = row(rw, { gap: 16 });
  [["Watching the fights from ringside was the highlight of our time in Phuket. You feel every round.", "01"],
   ["My first time seeing Muay Thai live. The crowd got louder with each bout and we were cheering by the end.", "02"],
   ["We walked over after dinner in Patong. The view from the stands made it easy to follow all the action.", "03"]].forEach(function (rv) {
    const c = box("V", { fill: K.white, stroke: K.g200, radius: 12, pad: 24, gap: 16, name: "Review card" });
    add(rr, c, "fill");
    const top = row(c, { main: "SPACE_BETWEEN", cross: "CENTER" });
    const stars = box("H", { gap: 2, name: "Rating" });
    for (let s = 0; s < 5; s++) { const st2 = figma.createStar(); st2.resize(15, 15); st2.fills = paint(K.ink); stars.appendChild(st2); }
    top.appendChild(stars); top.appendChild(chip("Sample review"));
    add(c, T("“" + rv[0] + "”", { size: 15, lh: 160 }), "fill");
    rule(c, K.g100);
    const who = box("H", { gap: 10, cross: "CENTER" }); c.appendChild(who);
    const av = box("H", { w: 32, h: 32, radius: 16, fill: K.g100, main: "CENTER", cross: "CENTER" });
    av.appendChild(T(rv[1], { f: "s", size: 11 })); who.appendChild(av);
    who.appendChild(T("Sample visitor " + Number(rv[1]), { f: "s", size: 13 }));
  });

  // FAQ
  const fw = section(p, "FAQ");
  const fr = row(fw, { gap: 64 });
  const fl = box("V", { gap: 16, w: 420 }); fr.appendChild(fl);
  fl.appendChild(eyebrow("Before you go"));
  add(fl, h2("Frequently asked questions"), "fill");
  fl.appendChild(btn("Ask us on WhatsApp", "primary"));
  add(fr, accordion([
    { q: "How do I book a Muay Thai ticket?", a: "Choose a date, ticket type and number of guests in Quick Booking. Continue to see your fight night and review your ticket selection." },
    { q: "What is the difference between VIP and Standard?" }, { q: "What time should I arrive?" },
    { q: "Can I book tickets for tonight?" }, { q: "Will I receive an e-ticket?" },
    { q: "Can I cancel or change my booking?" }, { q: "How do I get to the stadium?" },
  ]), "fill");

  callout(p);
  footer(p);
  finishPage(p);
}

function pageSchedule() {
  const p = newPage("02", "Fight Schedule", "/fight-schedule/", "1 product · cards show the next 6 days, rolling daily · card → /book-ticket/ with date selected");
  header(p, "Fight Schedule");
  photoHero(p, { eyebrow: "Live Muay Thai · Patong, Phuket", title: "Fight Schedule", desc: "See upcoming nights at Bangla Boxing Stadium and choose the one you want to attend.", extra: iconRow("Doors 8:00 PM · First fight 9:00 PM", { f: "m", color: K.ink }), imgH: 260, image: "Background photo (stadium-interior.webp)" });
  const w = section(p, "Upcoming fight nights", { fill: K.g50, py: 64, gap: 28 });
  sectionHead(w, { title: "Upcoming fight nights", sub: "Preview dates · All times in Phuket", right: btn("View booking calendar", "secondary") });
  for (let rI = 0; rI < 2; rI++) {
    const r = row(w, { gap: 20 });
    NIGHTS.slice(rI * 3, rI * 3 + 3).forEach(function (n, i) { add(r, fightCard(n, rI * 3 + i, { schedule: true, imgH: 230 }), "fill"); });
  }
  footer(p);
  finishPage(p);
}

// Product page content (copy from the current /product/bangla-boxing-stadium-tickets/ page)
const PRODUCT_CONTENT = [
  ["What Your Muay Thai Ticket Includes", "Muay Thai tickets at Bangla Boxing Stadium cover the full fight card for that night, and a free stadium T-shirt comes with every seat. Two seating options are available. Stadium seating gives you raised amphitheater views around the ring at 1,600 THB, while Ringside puts you at the edge of the canvas at 2,000 THB. Both seats cost the same whether you book online through this page or pay at the gate, so reserving ahead simply secures your seat."],
  ["What to Expect on Fight Night", "Doors open at 8:00 PM and the first bout starts at 9:00 PM. A typical card runs eight bouts and finishes around midnight. Muay Thai runs every night of the week, and mixed martial arts bouts join the card on Wednesday and Saturday."],
  ["Inside the Stadium", "The stadium is an open-air, two-level arena seating around 900 spectators across the Stadium and Ringside sections. Natural ventilation and ceiling fans keep the air moving, so dress for a warm Phuket evening rather than an air-conditioned theatre."],
  ["How to Book Muay Thai Tickets and What Happens When You Arrive", "Choose your fight date and Muay Thai ticket type on this page, then complete checkout. Payments are handled by PayPal and Omise/Opn, and your confirmation arrives by email. Bring that confirmation with you, printed or on your phone, and present it at the box office when you arrive."],
  ["Getting to the Stadium", "Bangla Boxing Stadium sits at 155/16 Phang Muang Sai Kor Road in Patong, directly behind Jungceylon Shopping Center and across from Banzaan Fresh Market. Most Patong hotels are a 10 to 20 minute walk away, and Bangla Road is a few minutes on foot."],
  ["Good to Know Before You Go", "The stadium has hosted fight nights in Patong since 22 April 2004…"],
];

function productContent(page) {
  const w = section(page, "Product content (description)", { fill: K.white, py: 72 });
  const r = row(w, { gap: 48 });
  const l = box("V", { gap: 12, w: 400 }); r.appendChild(l);
  l.appendChild(eyebrow("Before you book"));
  add(l, h2("About your ticket"), "fill");
  l.appendChild(chip("Copy from current product page · trimmed"));
  const c = col(r, { gap: 28 });
  PRODUCT_CONTENT.forEach(function (b) {
    const s = box("V", { gap: 10, name: "Block / " + b[0] });
    add(c, s, "fill");
    add(s, T(b[0], { f: "b", size: 22, lh: 125 }), "fill");
    add(s, para(b[1], { size: 15 }), "fill");
  });
  const rv = box("V", { gap: 12, name: "Customer Reviews (WooCommerce)", fill: K.g50, radius: 12, pad: 24 });
  add(c, rv, "fill");
  rv.appendChild(T("Customer Reviews", { f: "b", size: 22 }));
  rv.appendChild(chip("WooCommerce product reviews · Sample"));
}

const PRODUCT_STEPS = ["Fight date", "Ticket type & guests"];

function productPage(num, title, route, note, step, fill) {
  const p = newPage(num, title, route, note);
  header(p);
  bookingHero(p, "Book Bangla Boxing Stadium Tickets", "Choose your fight date, seat type and number of tickets. Stadium from ฿1,600 · Ringside from ฿2,000 per person.");
  const w = bookingBody(p);
  stepper(w, step, PRODUCT_STEPS);
  const r = row(w, { gap: 24 });
  const c = mainCard(r);
  fill(c);
  summaryAside(r, { noTotal: step === 0 });
  productContent(p);
  footer(p);
  finishPage(p);
}

function pageBookStep1() {
  productPage("03", "Book Tickets · Step 1 Fight date", "/book-ticket/", "WooCommerce single product · no date selected · from Home main button or “View booking calendar”", 0, function (c) {
    c.appendChild(eyebrow("Step 1 of 2"));
    c.appendChild(h2("Choose a fight night", { size: 32 }));
    c.appendChild(para("Choose a highlighted date on the calendar.", { size: 14 }));
    calendar(c);
    stepActions(c, "←  Fight Schedule", "Next: Ticket Type  →");
  });
}

function pageBookStep2() {
  productPage("04", "Book Tickets · Step 2 Ticket type", "/book-ticket/?date=2026-11-26", "Date pre-selected when opened from a fight night card", 1, function (c) {
    c.appendChild(eyebrow("Step 2 of 2"));
    c.appendChild(h2("Tickets and guests", { size: 32 }));
    const sel = box("H", { fill: K.g50, radius: 8, pad: [12, 16], main: "SPACE_BETWEEN", cross: "CENTER", name: "Selected date" });
    add(c, sel, "fill");
    sel.appendChild(iconRow("Fight date: " + SAMPLE.night.full + " · 9:00 PM", { icon: "Calendar", f: "s", color: K.ink }));
    sel.appendChild(link("Change date"));
    c.appendChild(T("Choose your seating section", { f: "s", size: 14 }));
    const seats = row(c, { gap: 12 });
    [["Standard", "Stadium seating", "฿1,600", true], ["VIP", "Ringside seating", "฿2,000", false]].forEach(function (s) {
      const card = box("V", { name: "Seat option / " + s[0] + (s[3] ? " (selected)" : ""), fill: s[3] ? K.g50 : K.white, stroke: s[3] ? K.ink : K.g200, sw: s[3] ? 2 : 1, radius: 12, clip: true });
      add(seats, card, "fill");
      add(card, img({ h: 170, radius: 0, label: s[0] === "VIP" ? "Ringside view photo" : "Raised stand view photo" }), "fill");
      const b = box("H", { pad: 16, gap: 12 }); add(card, b, "fill");
      b.appendChild(box("H", { w: 18, h: 18, radius: 9, stroke: K.ink, sw: s[3] ? 5 : 1.5, name: "Radio" }));
      const t = box("V", { gap: 2 }); b.appendChild(t);
      t.appendChild(T(s[0], { f: "b", size: 17 }));
      t.appendChild(T(s[1], { size: 12, color: K.g500 }));
      t.appendChild(T(s[2] + " / person", { f: "s", size: 14 }));
    });
    const g = box("H", { fill: K.g50, radius: 8, pad: 16, main: "SPACE_BETWEEN", cross: "CENTER", name: "Guests" });
    add(c, g, "fill");
    const gt = box("V", { gap: 4 }); g.appendChild(gt);
    gt.appendChild(T("Guests", { f: "s", size: 14 })); gt.appendChild(T("One ticket per guest", { size: 12, color: K.g500 }));
    g.appendChild(quantity(SAMPLE.qty));
    stepActions(c, "←  Back", "Add to Cart  →");
    add(c, chip("Add to Cart → /cart/"), undefined);
  });
}

function pageCart() {
  const p = newPage("05", "Cart", "/cart/", "WooCommerce cart · from header cart icon or Add to Cart · empty state: “Your cart is empty”");
  header(p);
  bookingHero(p, "Your Ticket Cart", "Review your fight date, seat type and ticket quantity before continuing to checkout.");
  const w = bookingBody(p);
  const r = row(w, { gap: 24 });
  const c = mainCard(r);
  const h = row(c, { main: "SPACE_BETWEEN", cross: "MAX" });
  h.appendChild(h2("Your tickets", { size: 32 }));
  h.appendChild(T(SAMPLE.qty + " tickets", { size: 14, color: K.g500 }));
  const art = box("H", { stroke: K.g200, radius: 12, pad: 16, gap: 16, name: "Cart item" });
  add(c, art, "fill");
  art.appendChild(img({ w: 136, h: 180, dark: true, label: "Poster coming soon" }));
  const d = col(art, { gap: 8 });
  const dh = row(d, { main: "SPACE_BETWEEN" });
  const dl = box("V", { gap: 6 }); dh.appendChild(dl);
  dl.appendChild(T("Bangla Boxing Stadium Tickets", { f: "b", size: 17 }));
  dl.appendChild(iconRow("Fight date: " + SAMPLE.night.full, { icon: "Calendar" }));
  dl.appendChild(iconRow("Ticket type: Standard (Stadium seating)", { icon: "Ticket" }));
  dl.appendChild(iconRow("9:00 PM Phuket time · Doors 8:00 PM", { icon: "Clock" }));
  dh.appendChild(iconBox(20, { name: "Trash (remove)" }));
  rule(d);
  const tl = row(d, { main: "SPACE_BETWEEN", cross: "CENTER" });
  tl.appendChild(quantity(SAMPLE.qty));
  tl.appendChild(T(SAMPLE.total + " THB", { f: "b", size: 17 }));
  rule(c);
  const act = row(c, { main: "SPACE_BETWEEN", cross: "CENTER" });
  act.appendChild(btn("←  Continue shopping", "secondary"));
  act.appendChild(link("Add another fight night"));
  summaryAside(r, { cart: true });
  footer(p);
  finishPage(p);
}

// WooCommerce checkout = one page: contact + billing + payment + place order
function orderSummary(parent) {
  const a = box("V", { name: "Order summary", fill: K.white, stroke: K.g200, radius: 12, clip: true, w: 440 });
  parent.appendChild(a);
  const head = box("V", { fill: K.carbon, pad: [18, 24], gap: 6, name: "Summary header" });
  add(a, head, "fill");
  head.appendChild(T("Your Order", { f: "b", size: 20, color: K.white }));
  const b = box("V", { pad: 24, gap: 14, name: "Summary body" });
  add(a, b, "fill");
  const it = row(b, { gap: 12 });
  it.appendChild(img({ w: 64, h: 84, dark: true, radius: 6 }));
  const t = col(it, { gap: 4 });
  add(t, T("Bangla Boxing Stadium Tickets", { f: "s", size: 14 }), "fill");
  t.appendChild(T("Fight Date: THU 26 NOV 2026", { size: 12, color: K.g700 }));
  t.appendChild(T("Ticket Type: STADIUM", { size: 12, color: K.g700 }));
  t.appendChild(T("Qty: " + SAMPLE.qty, { size: 12, color: K.g700 }));
  it.appendChild(T(SAMPLE.total, { f: "s", size: 14 }));
  rule(b);
  const sub = row(b, { main: "SPACE_BETWEEN" });
  sub.appendChild(T("Subtotal", { size: 14 })); sub.appendChild(T(SAMPLE.total, { size: 14 }));
  rule(b);
  const tot = row(b, { main: "SPACE_BETWEEN", cross: "CENTER" });
  tot.appendChild(T("Total", { f: "s", size: 14 }));
  tot.appendChild(T(SAMPLE.total + " THB", { f: "b", size: 22 }));
  b.appendChild(link("Edit cart", { size: 12 }));
  return a;
}

function formGroup(parent, title) {
  const g = box("V", { gap: 14, name: title });
  add(parent, g, "fill");
  g.appendChild(T(title, { f: "b", size: 20 }));
  return g;
}

function pageCheckout() {
  const p = newPage("06", "Checkout", "/checkout/", "WooCommerce classic checkout (single page) · fields & payment methods from current site · Place order → /purchase/");
  header(p);
  bookingHero(p, "Ticket Checkout", "Enter your contact details and choose a payment method to complete your ticket booking.");
  const w = bookingBody(p);
  const cp = box("H", { fill: K.white, stroke: K.g200, radius: 8, pad: [14, 16], gap: 8, cross: "CENTER", name: "Coupon notice" });
  add(w, cp, "fill");
  cp.appendChild(T("Have a coupon?", { size: 14 }));
  cp.appendChild(link("Click here to enter your code"));
  const r = row(w, { gap: 24 });
  const c = mainCard(r);
  c.itemSpacing = 28;
  const g1 = formGroup(c, "Billing Details");
  const n = row(g1, { gap: 12 });
  add(n, labelled("First Name *", field("")), "fill");
  add(n, labelled("Last Name *", field("")), "fill");
  add(g1, labelled("Country / Region *", field("Thailand", { select: true })), "fill");
  add(g1, labelled("Street address *", field("House number and street name", { placeholder: true })), "fill");
  add(g1, field("Apartment, suite, unit, etc. (optional)", { placeholder: true }), "fill");
  const ct = row(g1, { gap: 12 });
  add(ct, labelled("Town / City *", field("")), "fill");
  add(ct, labelled("State / County *", field("Phuket", { select: true })), "fill");
  add(ct, labelled("Postcode / ZIP *", field("")), "fill");
  const pe = row(g1, { gap: 12 });
  add(pe, labelled("Phone (optional)", field("")), "fill");
  add(pe, labelled("Email Address *", field("")), "fill");
  g1.appendChild(chip("Fields as on the current site (decided)"));
  add(c, labelled("Order notes (optional)", field("Notes about your order", { h: 96, top: true, placeholder: true })), "fill");
  const g3 = formGroup(c, "Payment");
  [["Debit & Credit Cards (PayPal)", false], ["PayPal", false], ["Cash on delivery", false], ["Credit / Debit Card (Omise/Opn)", true], ["PromptPay (Omise/Opn)", false]].forEach(function (m) {
    const o = box("V", { fill: m[1] ? K.g50 : K.white, stroke: m[1] ? K.ink : K.g300, sw: m[1] ? 2 : 1, radius: 8, pad: 16, gap: 14, name: "Payment / " + m[0] });
    add(g3, o, "fill");
    const hd = box("H", { gap: 10, cross: "CENTER" }); o.appendChild(hd);
    hd.appendChild(box("H", { w: 16, h: 16, radius: 8, stroke: K.ink, sw: m[1] ? 5 : 1.5, name: "Radio" }));
    hd.appendChild(T(m[0], { f: "s", size: 15 }));
    if (m[1]) {
      add(o, labelled("Card number", field("1234 1234 1234 1234", { placeholder: true }), { small: true }), "fill");
      const cr = row(o, { gap: 12 });
      add(cr, labelled("Name on card", field(""), { small: true }), "fill");
      add(cr, labelled("Expiry", field("MM / YY", { placeholder: true }), { small: true }), "fill");
      add(cr, labelled("CVC", field("123", { placeholder: true }), { small: true }), "fill");
    }
  });
  g3.appendChild(chip("Methods listed as on the current site · confirm which stay (e.g. Cash on delivery)"));
  add(c, para("Your personal data will be used to process your order, support your experience throughout this website, and for other purposes described in our privacy policy.", { size: 13, color: K.g500 }), "fill");
  stepActions(c, "←  Return to Cart", "Place order");
  orderSummary(r);
  footer(p);
  finishPage(p);
}


function purchasePage(num, title, note, failed) {
  const p = newPage(num, title, "/purchase/", note);
  header(p);
  bookingHero(p, "Your Booking Status", "Check the status of your ticket booking and find your booking reference.");
  const w = bookingBody(p);
  const r = row(w, { gap: 24 });
  const c = mainCard(r);
  if (failed) {
    c.appendChild(iconBox(28, { name: "Alert" }));
    c.appendChild(h2("Payment not completed", { size: 32 }));
    add(c, para("Unfortunately your order cannot be processed as the originating bank/merchant has declined your transaction. Please attempt your purchase again.", { size: 15 }), "fill");
    const a = box("H", { gap: 12 }); c.appendChild(a);
    a.appendChild(btn("Pay", "primary"));
    a.appendChild(btn("Return to Cart", "secondary"));
    c.appendChild(chip("WooCommerce failed-order message"));
  } else {
    c.appendChild(iconBox(28, { name: "Check" }));
    c.appendChild(h2("Thank you. Your order has been received.", { size: 32 }));
    const ov = row(c, { gap: 0, name: "Order overview" });
    [["Order number", "#10234"], ["Date", "26 November 2026"], ["Email", "guest@example.com"], ["Total", SAMPLE.total + " THB"], ["Payment method", "Credit / Debit card"]].forEach(function (o, i) {
      const cell = box("V", { gap: 4, pad: [0, 16, 0, i ? 16 : 0] });
      if (i) { cell.strokes = paint(K.g200); cell.strokeLeftWeight = 1; cell.strokeTopWeight = 0; cell.strokeRightWeight = 0; cell.strokeBottomWeight = 0; }
      add(ov, cell, "fill");
      cell.appendChild(T(o[0], { size: 12, color: K.g500 }));
      cell.appendChild(T(o[1], { f: "b", size: 14 }));
    });
    c.appendChild(chip("Sample order data"));
    c.appendChild(T("Order details", { f: "b", size: 20 }));
    const tb = box("V", { stroke: K.g200, radius: 12, pad: [0, 20], name: "Order details table" });
    add(c, tb, "fill");
    [["Product", "Total", true], ["Bangla Boxing Stadium Tickets × " + SAMPLE.qty + "\nFight date: " + SAMPLE.night.full + "\nTicket type: Standard", SAMPLE.total], ["Subtotal", SAMPLE.total], ["Payment method", "Credit / Debit card"], ["Total", SAMPLE.total + " THB", true]].forEach(function (rw, i) {
      if (i) rule(tb);
      const rr = row(tb, { pad: [14, 0], main: "SPACE_BETWEEN" });
      rr.appendChild(T(rw[0], { f: rw[2] ? "b" : "r", size: 14, lh: 150 }));
      rr.appendChild(T(rw[1], { f: rw[2] ? "b" : "s", size: 14 }));
    });
    const nx = box("V", { fill: K.g50, radius: 12, pad: 20, gap: 8, name: "Before you go" });
    add(c, nx, "fill");
    nx.appendChild(T("Before you go", { f: "b", size: 16 }));
    add(nx, para("Bring your confirmation, printed or on your phone, and present it at the box office. Doors open at 8:00 PM and the first bout starts at 9:00 PM.", { size: 14 }), "fill");
  }
  const side = box("V", { name: "Help", fill: K.white, stroke: K.g200, radius: 12, pad: 24, gap: 12, w: 440 });
  r.appendChild(side);
  side.appendChild(T("Need help with your booking?", { f: "b", size: 18 }));
  add(side, para("Contact the stadium by phone or WhatsApp with your order number.", { size: 14 }), "fill");
  side.appendChild(iconRow(STADIUM.phone, { icon: "Phone" }));
  side.appendChild(iconRow("WhatsApp", { icon: "Chat" }));
  side.appendChild(btn("View Fight Schedule  →", "secondary"));
  footer(p);
  finishPage(p);
}

function pagePurchase() { purchasePage("07", "Purchase · Order received", "WooCommerce order-received endpoint · order number + details", false); }
function pagePurchaseFailed() { purchasePage("08", "Purchase · Payment failed", "WooCommerce failed order state · Pay again", true); }

function pageBlog() {
  const p = newPage("09", "Blog", "/blog/");
  header(p, "Blog");
  const a0 = ARTICLES[0];
  const feat = box("V", { name: "Featured article card", fill: K.white, stroke: K.g300, radius: 12, clip: true });
  add(feat, img({ h: 300, radius: 0, label: "Featured article image" }), "fill");
  const fb = box("H", { pad: 24, gap: 16, main: "SPACE_BETWEEN" }); add(feat, fb, "fill");
  const ft = col(fb, { gap: 8 });
  ft.appendChild(T("Featured guide · " + a0.cat, { f: "s", size: 12, color: K.g700 }));
  add(ft, T(a0.title, { f: "b", size: 26, lh: 120 }), "fill");
  ft.appendChild(T(a0.date + " · 3 min read", { size: 12, color: K.g500 }));
  fb.appendChild(T("↗", { f: "s", size: 20 }));
  contentHero(p, { eyebrow: "Bangla Boxing Blog", title: "Muay Thai in Phuket", size: 76, desc: "Fight night guides from Bangla Boxing Stadium in Patong. Get to know the sport, choose your seats and plan your visit.", button: btn("Fight Schedule  →", "primary"), right: feat });
  const w = section(p, "Fight night guides", { fill: K.g50, gap: 32 });
  sectionHead(w, { title: "Fight night guides" });
  for (let rI = 0; rI < 2; rI++) {
    const r = row(w, { gap: 20 });
    ARTICLES.slice(1 + rI * 3, 4 + rI * 3).forEach(function (a) { add(r, articleCard(a), "fill"); });
  }
  w.appendChild(link("Browse the original blog archive ↗"));
  footer(p);
  finishPage(p);
}

function pageArticle() {
  const p = newPage("10", "Blog Article", "/blog/{slug}/", "e.g. /blog/wai-kru/ · 35 URLs on the current site");
  header(p, "Blog");
  const a = ARTICLES[0];
  const hw = section(p, "Article header", { fill: K.g100, py: 72 });
  const hr = row(hw, { gap: 48, cross: "CENTER" });
  const hl = col(hr, { gap: 14 });
  hl.appendChild(link("←  Back to Blog", { under: false, color: K.g700 }));
  hl.appendChild(T(a.cat, { f: "s", size: 14, color: K.g700 }));
  add(hl, h1(a.title, { size: 52 }), "fill");
  add(hl, para(a.desc, { size: 17 }), "fill");
  hl.appendChild(T(a.date + " · 3 min read", { size: 12, color: K.g500 }));
  hr.appendChild(img({ w: 540, h: 400, label: "Article image" }));
  const bw = section(p, "Article body", { py: 72 });
  const br = row(bw, { gap: 56 });
  const toc = box("V", { name: "On this page (sticky)", fill: K.g50, stroke: K.g200, radius: 12, pad: 24, gap: 12, w: 340 });
  br.appendChild(toc);
  toc.appendChild(T("On this page", { f: "b", size: 14 }));
  ["What the Wai Kru means", "The headband and armbands", "The ringside music"].forEach(function (s) { toc.appendChild(T(s, { f: "m", size: 14, color: K.g700 })); });
  const body = col(br, { gap: 28 });
  [["What the Wai Kru means", "Before the gloves come up, the fighters take time to honour their teachers and the people who helped them reach the ring. Wai Kru is the act of paying respect to the teacher."],
   ["The headband and armbands", "During the ritual, look for the mongkol, a ceremonial headband. A member of the corner team removes it before the bout starts."],
   ["The ringside music", "The music is called Sarama. Listen for the reed melody and the percussion that follows the ceremony into the rounds. Its tempo shifts with the pace of the fight."]].forEach(function (s) {
    const sec = box("V", { gap: 12, pad: [0, 0, 28, 0], name: "Article section" });
    sec.strokes = paint(K.g200); sec.strokeTopWeight = 0; sec.strokeBottomWeight = 1; sec.strokeLeftWeight = 0; sec.strokeRightWeight = 0;
    add(body, sec, "fill");
    sec.appendChild(h2(s[0], { size: 28 }));
    add(sec, para(s[1], { size: 16 }), "fill");
  });
  body.appendChild(link("Read the original article ↗"));
  const cta = box("H", { fill: K.g50, radius: 12, pad: 24, main: "SPACE_BETWEEN", cross: "CENTER", name: "Article CTA" });
  add(body, cta, "fill");
  cta.appendChild(T("See live Muay Thai in Patong", { f: "s", size: 17 }));
  cta.appendChild(btn("Book Tickets  →", "primary"));
  const rw = section(p, "Related guides", { fill: K.g50, gap: 32 });
  sectionHead(rw, { title: "Related guides" });
  const rr = box("H", { gap: 20, w: 900, name: "Related" }); rw.appendChild(rr);
  [ARTICLES[2], ARTICLES[1]].forEach(function (x) { add(rr, articleCard(x), "fill"); });
  footer(p);
  finishPage(p);
}

function pageGallery() {
  const p = newPage("11", "Gallery", "/gallery/", "Click opens lightbox dialog (photo ← → / video player)");
  header(p, "Gallery");
  contentHero(p, { eyebrow: "Inside Bangla", title: "Fight night, up close.", desc: "The action in the ring. The energy in the stands. Explore a night of live Muay Thai in Patong, Phuket.", button: btn("Fight Schedule", "primary"), image: "Hero image (wide.webp)" });
  const w = section(p, "Gallery", { gap: 24 });
  const tabs = box("H", { fill: K.g50, radius: 12, pad: 6, gap: 4, name: "Media type tabs" });
  const t1 = box("H", { fill: K.white, radius: 8, pad: [10, 16], gap: 8, cross: "CENTER" }); t1.appendChild(iconBox(16)); t1.appendChild(T("Photos", { f: "s", size: 14 }));
  const t2 = box("H", { radius: 8, pad: [10, 16], gap: 8, cross: "CENTER" }); t2.appendChild(iconBox(16)); t2.appendChild(T("Videos", { f: "s", size: 14, color: K.g500 }));
  tabs.appendChild(t1); tabs.appendChild(t2);
  sectionHead(w, { eyebrow: "From the ring to the stands", title: "The fight night gallery", right: tabs });
  rule(w);
  const chips = row(w, { gap: 8, name: "Category filters" });
  ["All", "The stadium", "In the ring", "The crowd", "Muay Thai traditions"].forEach(function (cname, i) {
    const cp = box("H", { radius: 22, pad: [12, 16], fill: i === 0 ? K.ink : K.white, stroke: i === 0 ? null : K.g200 });
    cp.appendChild(T(cname, { f: "m", size: 14, color: i === 0 ? K.white : K.g700 }));
    chips.appendChild(cp);
  });
  w.appendChild(T("Showing 9 of 11 photos", { size: 12, color: K.g500 }));
  const m = row(w, { gap: 20, name: "Masonry (3 columns)" });
  [[320, 220, 280], [240, 340, 240], [280, 260, 280]].forEach(function (hs) {
    const c = col(m, { gap: 20 });
    hs.forEach(function (h) { add(c, img({ h: h, label: "Photo" }), "fill"); });
  });
  const more = row(w, { main: "CENTER" });
  more.appendChild(btn("+  View More", "secondary"));
  callout(p);
  footer(p);
  finishPage(p);
}

function pageAbout() {
  const p = newPage("12", "About", "/about/");
  header(p, "About");
  contentHero(p, { eyebrow: "About the Stadium", title: "Bangla Boxing Stadium", desc: "Live Muay Thai in the heart of Patong, Phuket. Bangla has hosted fight nights for local and international fans since 2004.", button: btn("Book Tickets  →", "primary"), image: "Stadium interior photo" });
  const s1 = section(p, "Our Story");
  const r1 = row(s1, { gap: 64, cross: "CENTER" });
  const l1 = col(r1, { gap: 16 });
  l1.appendChild(eyebrow("Our Story"));
  l1.appendChild(h2("From Bangla Road to today"));
  add(l1, para("Bangla Boxing Stadium opened on 22 April 2004 on Bangla Road. As the audience grew, it moved to a larger arena on Phang Muang Sai Kor Road, behind Jungceylon."), "fill");
  add(l1, para("Between 2016 and 2018, the venue worked with the Yokkao Next Generation series. Today, Thai and international fighters compete on the same cards, and spectators can watch from the raised stands or beside the ring."), "fill");
  l1.appendChild(link("Find the stadium →"));
  add(r1, img({ h: 440, label: "Stadium exterior photo" }), "fill");
  const s2 = section(p, "The Fight Night Experience", { fill: K.g50, gap: 40 });
  const r2 = row(s2, { gap: 64, cross: "CENTER" });
  add(r2, img({ h: 440, label: "Wai Kru photo" }), "fill");
  const l2 = col(r2, { gap: 16 });
  l2.appendChild(eyebrow("The Fight Night Experience"));
  l2.appendChild(h2("Muay Thai from your seat"));
  add(l2, para("The evening starts with Wai Kru Ram Muay. Fighters pay respect to their teachers while Sarama musicians play ringside. An English-speaking commentator helps visitors follow the action as the card builds toward the headline bouts."), "fill");
  add(l2, para("The open-air arena has two levels. Watch the whole ring from the Stadium section or choose Ringside to get closer to the exchanges and hear the corners between rounds."), "fill");
  l2.appendChild(link("Read the first-time guide ↗"));
  const st = row(s2, { gap: 1, name: "Facts" });
  [["Fight nights", "Seven nights a week"], ["First bout", "9:00 PM Phuket time"], ["Venue", "Patong, Phuket"]].forEach(function (f) {
    const b = box("V", { fill: K.white, stroke: K.g200, pad: 24, gap: 8 });
    add(st, b, "fill");
    b.appendChild(iconRow(f[0], { color: K.g500 }));
    b.appendChild(T(f[1], { f: "b", size: 18 }));
  });
  callout(p, "“Next fight, new triumph.”");
  footer(p);
  finishPage(p);
}

function pageContact() {
  const p = newPage("13", "Contact", "/contact/", "Form prepares a mailto draft (no backend)");
  header(p, "Contact Us");
  contentHero(p, { eyebrow: "Contact & Location", title: "Contact Us", desc: "Find Bangla Boxing Stadium in Patong, Phuket, or get in touch with our team about tickets and your visit.", button: btn("Get Directions  ↗", "primary"), image: "Stadium entrance photo" });
  const s1 = section(p, "Send us a message", { fill: K.g50, py: 72 });
  const r1 = row(s1, { gap: 48 });
  const l1 = box("V", { gap: 14, w: 400 }); r1.appendChild(l1);
  l1.appendChild(eyebrow("Contact the stadium"));
  l1.appendChild(h2("Send us a message"));
  add(l1, para("Ask about your fight night, seats or getting here. The form prepares a message you can send from your email app.", { size: 14 }), "fill");
  const form = box("V", { fill: K.white, stroke: K.g200, radius: 12, pad: 28, gap: 16, name: "Contact form" });
  add(r1, form, "fill");
  const fr = row(form, { gap: 16 });
  add(fr, labelled("Name", field("")), "fill");
  add(fr, labelled("Email", field("")), "fill");
  add(form, labelled("Phone Number (optional)", field("")), "fill");
  add(form, labelled("Message", field("", { h: 140, top: true })), "fill");
  form.appendChild(btn("Prepare Email", "primary"));
  const s2 = section(p, "Find the stadium", { gap: 32 });
  sectionHead(s2, { title: "Find the stadium" });
  const r2 = row(s2, { gap: 24 });
  const list = box("V", { stroke: K.g200, radius: 12, clip: true, w: 540, name: "Contact methods" });
  r2.appendChild(list);
  [["Stadium address", STADIUM.address], ["Phone", STADIUM.phone], ["Email", STADIUM.email], ["WhatsApp", "Chat with the stadium"]].forEach(function (cm, i) {
    if (i > 0) rule(list);
    const it = row(list, { pad: [20, 24], gap: 16, cross: "CENTER" });
    it.appendChild(iconBox(40, { fill: K.g100 }));
    const t = col(it, { gap: 2 });
    t.appendChild(T(cm[0], { f: "s", size: 12, color: K.g500 }));
    add(t, T(cm[1], { f: "s", size: 14 }), "fill");
    it.appendChild(T("↗", { f: "s", size: 15 }));
  });
  add(r2, img({ h: 380, label: "Google Maps embed" }), "fill");
  const s3 = section(p, "Getting to Bangla", { fill: K.g50, gap: 32 });
  sectionHead(s3, { title: "Getting to Bangla" });
  const r3 = row(s3, { gap: 16 });
  [["Nearby landmarks", "The entrance is behind Jungceylon Shopping Center and across from Banzaan Fresh Market."],
   ["On foot or by taxi", "Walk from central Patong, or ask your taxi or tuk-tuk driver for Bangla Boxing Stadium on Phang Muang Sai Kor Road."],
   ["When to arrive", "Doors open at 8:00 PM. Arrive before the first bout at 9:00 PM to find your seat."]].forEach(function (tip) {
    const b = box("V", { fill: K.white, stroke: K.g200, radius: 12, pad: 24, gap: 10 });
    add(r3, b, "fill");
    b.appendChild(iconBox(22));
    b.appendChild(T(tip[0], { f: "b", size: 16 }));
    add(b, para(tip[1], { size: 14 }), "fill");
  });
  s3.appendChild(btn("Get Directions", "primary"));
  footer(p);
  finishPage(p);
}

// ---------- policy pages (text only, copy from banglaboxingstadium.com) ----------
const POLICIES = [
  {
    num: "14", title: "Privacy Policy", route: "/privacy-policy/", source: "banglaboxingstadium.com/privacy-policy/",
    blocks: [
      ["p", "Your privacy is very important to us. Accordingly, we have developed this Policy in order for you to understand how we collect, use, communicate and disclose and make use of personal information. The following outlines our privacy policy."],
      ["li", "Before or at the time of collecting personal information, we will identify the purposes for which information is being collected."],
      ["li", "We will collect and use personal information solely with the objective of fulfilling those purposes specified by us and for other compatible purposes, unless we obtain the consent of the individual concerned or as required by law."],
      ["li", "We will only retain personal information as long as necessary for the fulfillment of those purposes."],
      ["li", "We will collect personal information by lawful and fair means and, where appropriate, with the knowledge or consent of the individual concerned."],
      ["li", "Personal data should be relevant to the purposes for which it is to be used, and, to the extent necessary for those purposes, should be accurate, complete, and up-to-date."],
      ["li", "We will protect personal information by reasonable security safeguards against loss or theft, as well as unauthorized access, disclosure, copying, use, or modification."],
      ["li", "We will make readily available to customers information about our policies and practices relating to the management of personal information."],
      ["p", "We are committed to conducting our business in accordance with these principles in order to ensure that the confidentiality of personal information is protected and maintained."],
      ["p", "Questions? Contact us: banglaboxingstadium.phuket@gmail.com"],
    ],
  },
  {
    num: "15", title: "Cancellation Policy", route: "/cancellation-policy/", source: "banglaboxingstadium.com/cancellation-policy/ · Footer: Cancellation / Refund Policy",
    blocks: [
      ["p", "Once ticket(s) are sold, all transactions are considered final, and no refunds, exchanges, or cancellations will be granted, except for the cancellation of the event or a failure to deliver valid tickets."],
      ["p", "This policy is crucial due to our status as a live marketplace for Event Tickets. Ticket holders are responsible for any property loss, destruction, or theft, as well as any potential risk of injury. Therefore, they will release the promoters, performers, sponsors, ticket outlets, venues, and employees from any liability that may arise thereafter."],
      ["p", "If, for any reason, Bangla Boxing Stadium fails to provide the buyer with the tickets they purchased for an event, our sole obligation and liability will be to refund any payment made under the terms of this Agreement. It is important to note that we reserve the right to cancel and refund any order at any time, should we deem it necessary. Our commitment is to provide the best service possible to our customers, and we will always strive to ensure that any issues are resolved in a timely and satisfactory manner."],
      ["p", "Please note that these policies are subject to change and that buyers should review the refund policy at the time of purchase."],
    ],
  },
  {
    num: "16", title: "Payment Providers", route: "/payment-providers/", source: "banglaboxingstadium.com/payment-providers/ · Footer: Payment Information",
    blocks: [
      ["p", "When using PayPal or Omise/Opn to send payments, your sensitive financial information, such as credit card or bank account numbers, are not shared with the recipient."],
      ["p", "All personal data provided to these payment processors is stored on their secure servers, and we take appropriate measures to ensure that appropriate safeguards are in place to protect your information."],
      ["p", "For more information about PayPal and Omise/Opn data protections, please visit their respective websites."],
    ],
  },
];

function pagePolicy(d) {
  const p = newPage(d.num, d.title, d.route, "Copy from " + d.source);
  header(p);
  const w = section(p, "Policy content", { py: 96 });
  const c = box("V", { name: "Text column", gap: 20, w: 800 });
  w.appendChild(c);
  c.appendChild(T("Home  >  " + d.title, { size: 13, color: K.g500, name: "Breadcrumb" }));
  add(c, h1(d.title, { size: 56 }), "fill");
  rule(c);
  let list = null;
  d.blocks.forEach(function (b) {
    if (b[0] === "li") {
      if (!list) { list = box("V", { name: "List", gap: 12, pad: [0, 0, 0, 4] }); add(c, list, "fill"); }
      const li = box("H", { name: "List item", gap: 12 });
      add(list, li, "fill");
      li.appendChild(T("•", { f: "b", size: 17 }));
      add(li, para(b[1], { size: 17 }), "fill");
    } else {
      list = null;
      add(c, para(b[1], { size: 17, color: K.g700 }), "fill");
    }
  });
  footer(p);
  finishPage(p);
}

// ---------- run ----------
async function loadFonts() {
  const avail = await figma.listAvailableFontsAsync();
  const fams = {};
  avail.forEach(function (f) { (fams[f.fontName.family] = fams[f.fontName.family] || new Set()).add(f.fontName.style); });
  // Noto Sans Thai matches the reference file and renders ฿; Inter is the fallback.
  const family = fams["Noto Sans Thai"] ? "Noto Sans Thai" : "Inter";
  const styles = fams[family];
  function pick(cands) { for (const c of cands) if (styles.has(c)) return { family: family, style: c }; return { family: family, style: "Regular" }; }
  F = {
    r: pick(["Regular"]),
    m: pick(["Medium", "Regular"]),
    s: pick(["SemiBold", "Semi Bold", "Bold"]),
    b: pick(["Bold"]),
    x: pick(["ExtraBold", "Extra Bold", "Black", "Bold"]),
  };
  await figma.loadFontAsync({ family: "Inter", style: "Regular" });
  for (const k of Object.keys(F)) await figma.loadFontAsync(F[k]);
  return family;
}

async function run() {
  const page = figma.currentPage;
  const family = await loadFonts();

  // remove previous run
  page.children.filter(function (n) { return n.getPluginData(TAG) === "1"; }).forEach(function (n) { n.remove(); });

  let maxX = 0;
  page.children.forEach(function (n) { maxX = Math.max(maxX, n.x + n.width); });
  const x0 = page.children.length ? Math.round(maxX + 400) : 0;
  cursor = { x: x0, x0: x0, y: 0, rowH: 0 };

  // components
  comps.header = tag(buildHeader());
  comps.footer = tag(buildFooter());
  comps.header.x = x0; comps.header.y = -1400;
  comps.footer.x = x0 + 1440 + 240; comps.footer.y = -1400;
  const cl = tag(T("Components · Header / Footer", { f: "b", size: 32 })); cl.x = x0; cl.y = -1520;

  const rowA = [["Home", pageHome], ["Fight Schedule", pageSchedule], ["Book Step 1", pageBookStep1], ["Book Step 2", pageBookStep2], ["Cart", pageCart], ["Checkout", pageCheckout], ["Purchase", pagePurchase], ["Purchase failed", pagePurchaseFailed]];
  const rowB = [["Blog", pageBlog], ["Article", pageArticle], ["Gallery", pageGallery], ["About", pageAbout], ["Contact", pageContact]];
  for (const pr of rowA) { try { pr[1](); } catch (e) { errors.push(pr[0] + ": " + (e && e.message ? e.message : e)); } }
  newRow();
  for (const pr of rowB) { try { pr[1](); } catch (e) { errors.push(pr[0] + ": " + (e && e.message ? e.message : e)); } }
  newRow();
  for (const d of POLICIES) { try { pagePolicy(d); } catch (e) { errors.push(d.title + ": " + (e && e.message ? e.message : e)); } }

  if (errors.length) {
    const et = tag(T("Wireframe build errors:\n" + errors.join("\n"), { f: "b", size: 20, color: "D00000", w: 1440 }));
    et.x = x0; et.y = -1900;
  }
  const all = page.children.filter(function (n) { return n.getPluginData(TAG) === "1" && n.type === "FRAME"; });
  figma.viewport.scrollAndZoomIntoView(all.length ? all : page.children);
  figma.closePlugin(errors.length ? "Built with " + errors.length + " error(s) — see red note above the frames" : "Bangla wireframes built (16 pages, font: " + family + ")");
}

run().catch(function (e) { figma.closePlugin("Error: " + (e && e.message ? e.message : e)); });
