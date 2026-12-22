/* Reusable pieces built on engine.js: text, cards, chat bubbles, charts, zoom, title and closing scenes. */
(function () {
  "use strict";
  const { ramp } = window.VIDEO;
  const COLORS = { ink: "var(--ink)", muted: "var(--muted)", bar: "var(--bar)", habit: "var(--habit)", intent: "var(--intent)" };

  const css = (size, weight = 400, color = COLORS.ink, lineHeight = 1.3) => ({ fontSize: `${size}px`, fontWeight: weight, color, lineHeight });
  const head = (text, cls = "", size = 38) => `<div class="${cls}" style="font-size:${size}px;font-weight:600;line-height:1.2">${text}</div>`;
  const body = (text, size = 30) => `<div style="font-size:${size}px;line-height:1.35;color:var(--muted);margin-top:8px">${text}</div>`;
  const mark = (text, cls = "") => `<span class="hl ${cls}"><i></i><b>${text}</b></span>`;

  function text(sc, x, y, w, html, style, at, out) {
    const node = sc.el("", { x, y, w, style }, html);
    if (at !== undefined) sc.show(node, at, out);
    return node;
  }

  function card(sc, cls, [x, y, w, h], html, at, out) {
    const node = sc.el(`card ${cls}`, { x, y, w, h, style: { padding: "28px 36px" } }, html);
    if (at !== undefined) sc.show(node, at, out);
    return node;
  }

  function node(sc, cls, [x, y, w, h], title, sub, at, out) {
    const html = `<div>${head(title, "", 36)}${sub ? `<div style="font-size:28px;color:var(--muted);margin-top:4px;line-height:1.2">${sub}</div>` : ""}</div>`;
    const el = sc.el(`card center ${cls}`, { x, y, w, h, style: { padding: "0 12px" } }, html);
    if (at !== undefined) sc.show(el, at, out);
    return el;
  }

  // Chat bubble. side "user" sits left in white, "ai" sits right in blue.
  function bubble(sc, side, [x, y, w], html, at, out) {
    const user = side === "user";
    const style = { ...css(36, 400, COLORS.ink, 1.36), padding: "26px 34px", borderRadius: user ? "28px 28px 28px 6px" : "28px 28px 6px 28px" };
    const el = sc.el(`card ${user ? "" : "intent"}`, { x, y, w, style }, html);
    if (at !== undefined) sc.show(el, at, out);
    return el;
  }

  function bar(sc, o) {
    const { x = 140, y, h, label, value, max, left, width, color, at, digits = 3, bold, size = 36, suffix = "", prefix = "" } = o;
    const style = css(size, bold ? 600 : 400, bold ? COLORS.ink : COLORS.muted, 1.2);
    sc.show(sc.el("vmid", { x, y, w: left - x - 30, h, style }, label), at, undefined, 0);
    const w = (value / max) * width;
    const fill = sc.el("", { x: left, y, w, h, style: { background: color, borderRadius: "8px", transformOrigin: "left center" } });
    sc.key(fill, { sx: [[at, 0], [at + 1.1, 1]] });
    const num = sc.el("num vmid", { x: left + 20, y, h, style: { ...style, whiteSpace: "nowrap" } });
    sc.key(num, { o: [[at, 0], [at + 0.3, 1]], x: [[at, 0], [at + 1.1, w]] });
    sc.custom((t) => {
      num.textContent = `${prefix}${(value * ramp(t, at, at + 1.1)).toFixed(digits)}${suffix}`;
    });
  }

  // Line chart. series: [{ values, color, width, dash, label, at }]
  function lines(sc, { x, y, w, h, min, max, ticks, xs, digits = 1, at, series, dur = 2.2 }) {
    const svg = sc.svg();
    const frame = sc.shape(svg, "g", {});
    sc.key(frame, { o: [[at, 0], [at + 0.6, 1]] });
    const py = (v) => y + h - ((v - min) / (max - min)) * h;
    const px = (i) => x + (i / (xs.length - 1)) * w;
    ticks.forEach((v) => {
      sc.shape(frame, "line", { x1: x, x2: x + w, y1: py(v), y2: py(v), stroke: "#e0ddd0", "stroke-width": 2 });
      sc.shape(frame, "text", { x: x - 20, y: py(v) + 10, "text-anchor": "end", "font-size": 28, fill: "#5e5d59" }, v.toFixed(digits));
    });
    xs.forEach((label, i) => sc.shape(frame, "text", { x: px(i), y: y + h + 46, "text-anchor": "middle", "font-size": 28, fill: "#5e5d59" }, label));
    series.forEach((s, n) => {
      const start = s.at ?? at + 0.6;
      const clip = sc.shape(svg, "clipPath", { id: `clip-${sc.root.dataset.name}-${n}` });
      const rect = sc.shape(clip, "rect", { x: x - 12, y: y - 40, width: 0, height: h + 80 });
      sc.custom((t) => rect.setAttribute("width", String((w + 24) * ramp(t, start, start + dur))));
      const g = sc.shape(svg, "g", { "clip-path": `url(#clip-${sc.root.dataset.name}-${n})` });
      const points = s.values.map((v, i) => `${px(i)},${py(v)}`).join(" ");
      sc.shape(g, "polyline", { points, fill: "none", stroke: s.color, "stroke-width": s.width || 5, "stroke-linejoin": "round", "stroke-linecap": "round", ...(s.dash ? { "stroke-dasharray": s.dash } : {}) });
      if (s.dots) s.values.forEach((v, i) => sc.shape(g, "circle", { cx: px(i), cy: py(v), r: 9, fill: s.color }));
      if (s.label) {
        text(sc, x + w + 28, py(s.values[s.values.length - 1]) - 24 + (s.dy || 0), 420, s.label, css(32, s.bold ? 600 : 400, s.bold ? COLORS.ink : COLORS.muted, 1.4), start + dur - 0.3);
      }
    });
    return { px, py };
  }

  // Dot that travels along an SVG path between two times, for showing flow.
  function traveler(sc, svg, d, a, b, color) {
    const path = sc.shape(svg, "path", { d, fill: "none", stroke: "none" });
    const dot = sc.shape(svg, "circle", { r: 13, fill: color });
    const length = path.getTotalLength();
    sc.custom((t) => {
      const p = path.getPointAtLength(length * ramp(t, a, b));
      dot.setAttribute("cx", p.x);
      dot.setAttribute("cy", p.y);
      dot.style.opacity = t > a && t < b ? "1" : "0";
    });
  }

  // Zoomable area under the caption. frames: [[time, focusX, focusY, scale], ...]
  function stage(sc, frames) {
    const mask = "linear-gradient(transparent 225px, #000 262px)";
    const outer = sc.el("", { x: 0, y: 0, w: 1920, h: 1080, style: { overflow: "hidden", maskImage: mask, webkitMaskImage: mask } });
    const inner = sc.el("", { x: 0, y: 0, w: 1920, h: 1080, style: { transformOrigin: "0 0" } }, "", outer);
    const at = (pick) => frames.map((f) => [f[0], pick(f)]);
    const offset = (focus, center, s) => (s === 1 ? 0 : center - focus * s);
    sc.key(inner, { x: at(([, fx, , s]) => offset(fx, 960, s)), y: at(([, , fy, s]) => offset(fy, 630, s)), s: at((f) => f[3]) });
    return {
      ...sc,
      el: (cls, box, html, parent = inner) => sc.el(cls, box, html, parent),
      svg: () => inner.appendChild(sc.svg()),
    };
  }

  function title({ name, size = 170, sub, by, art }) {
    window.VIDEO.scene("title", 5.5, (sc) => {
      sc.el("", { x: 140, y: 250, w: 1200, style: { ...css(size, 600, COLORS.ink, 1), letterSpacing: "-0.015em" } }, name);
      sc.el("", { x: 146, y: 250 + size + 50, w: 1020, style: { ...css(48, 500, COLORS.ink, 1.25), letterSpacing: "-0.015em" } }, sub);
      sc.el("", { x: 146, y: 770, w: 1080, style: css(32, 400, COLORS.muted, 1.5) }, by);
      art(sc);
    });
  }

  function close({ line, paper, url, dur = 9 }) {
    window.VIDEO.scene("close", dur, (sc) => {
      text(sc, 140, 270, 1640, line, { ...css(100, 500, COLORS.ink, 1.14), letterSpacing: "-0.03em" }, 0.2);
      text(sc, 146, 640, 1560, paper, css(38, 400, COLORS.muted, 1.45), 1.6);
      text(sc, 146, 830, 1560, url, css(40, 600), 2.4);
    });
  }

  window.KIT = { COLORS, css, head, body, mark, text, card, node, bubble, bar, lines, traveler, stage, title, close };
})();
