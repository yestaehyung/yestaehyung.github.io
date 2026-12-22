/*
 * Deterministic video engine. Every visual is a pure function of time:
 * renderAt(t) positions all nodes for second t, so frames can be rendered
 * in any order and in parallel. No CSS transitions, no wall clock.
 */
(function () {
  "use strict";
  const DEFAULTS = { x: 0, y: 0, s: 1, sx: 1, o: 1, draw: 1 };
  const FADE = 0.45;
  const SVG_NS = "http://www.w3.org/2000/svg";
  const scenes = [];

  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const ease = (p) => (p < 0.5 ? 4 * p ** 3 : 1 - (-2 * p + 2) ** 3 / 2);
  const lerp = (a, b, p) => a + (b - a) * p;
  const ramp = (t, a, b) => ease(clamp((t - a) / (b - a)));

  // Piecewise value: points = [[time, value], ...], eased between points.
  function track(points, t) {
    const next = points.findIndex(([time]) => t < time);
    if (next === 0) return points[0][1];
    if (next === -1) return points[points.length - 1][1];
    const [t0, v0] = points[next - 1];
    const [t1, v1] = points[next];
    return lerp(v0, v1, ramp(t, t0, t1));
  }

  function apply(node, tracks, t) {
    const at = (k) => (tracks[k] ? track(tracks[k], t) : DEFAULTS[k]);
    if (tracks.draw) {
      node.style.strokeDashoffset = String(1 - at("draw"));
      node.style.visibility = at("draw") <= 0.001 ? "hidden" : "visible";
    }
    node.style.opacity = String(at("o"));
    if (tracks.x || tracks.y || tracks.s || tracks.sx) {
      node.style.transform = `translate(${at("x")}px, ${at("y")}px) scale(${at("s") * at("sx")}, ${at("s")})`;
    }
  }

  function createScene(root, dur) {
    const updates = [];
    const api = {
      root,
      dur,
      el(cls, box = {}, html = "", parent = root) {
        const node = document.createElement("div");
        node.className = `abs ${cls}`;
        ["left", "top", "width", "height"].forEach((k, i) => {
          const v = [box.x, box.y, box.w, box.h][i];
          if (v !== undefined) node.style[k] = `${v}px`;
        });
        Object.assign(node.style, box.style || {});
        node.innerHTML = html;
        parent.appendChild(node);
        return node;
      },
      svg() {
        const node = document.createElementNS(SVG_NS, "svg");
        node.setAttribute("class", "abs");
        node.setAttribute("viewBox", "0 0 1920 1080");
        root.appendChild(node);
        return node;
      },
      shape(svg, tag, attrs, text) {
        const node = document.createElementNS(SVG_NS, tag);
        Object.entries(attrs).forEach(([k, v]) => node.setAttribute(k, v));
        if (text !== undefined) node.textContent = text;
        svg.appendChild(node);
        return node;
      },
      key(node, tracks) {
        updates.push((t) => apply(node, tracks, t));
        return node;
      },
      // Fade and rise in at `a`; fade out so it is gone by `b`.
      show(node, a, b, rise = 18) {
        const o = [[a, 0], [a + 0.6, 1]];
        const out = b === undefined ? [] : [[b - FADE, 1], [b, 0]];
        return api.key(node, { o: [...o, ...out], y: [[a, rise], [a + 0.7, 0]] });
      },
      caption(text, a, b) {
        return api.show(api.el("caption", {}, text), a, b, 14);
      },
      kicker(text) {
        return api.show(api.el("kicker", {}, text), 0, undefined, 0);
      },
      // Line that draws itself, with an arrowhead that lands at the end.
      arrow(svg, d, tip, a, b, color = "#5e5d59") {
        const line = api.shape(svg, "path", { d, class: "edge", pathLength: 1, "stroke-dasharray": 1 });
        line.style.stroke = color;
        api.key(line, { draw: [[a, 0], [a + 0.7, 1]], o: b ? [[b - FADE, 1], [b, 0]] : [[0, 1]] });
        const [x, y, deg] = tip;
        const holder = api.shape(svg, "g", { transform: `translate(${x} ${y}) rotate(${deg})` });
        const head = api.shape(holder, "path", { d: "M-15,-10 L0,0 L-15,10", class: "edge" });
        head.style.stroke = color;
        api.key(head, { o: [[a + 0.55, 0], [a + 0.75, 1], ...(b ? [[b - FADE, 1], [b, 0]] : [])] });
      },
      highlight(spans, a) {
        spans.forEach((node, i) => api.key(node, { sx: [[a + i * 0.35, 0], [a + 0.6 + i * 0.35, 1]] }));
      },
      count(node, a, value, digits) {
        updates.push((t) => {
          node.textContent = (value * ramp(t, a, a + 1.1)).toFixed(digits);
        });
      },
      custom(fn) {
        updates.push(fn);
      },
      update(t) {
        updates.forEach((fn) => fn(t));
      },
    };
    return api;
  }

  function scene(name, dur, build) {
    const start = scenes.reduce((sum, s) => sum + s.dur, 0);
    const root = document.createElement("section");
    root.className = "scene";
    root.dataset.name = name;
    document.body.appendChild(root);
    const api = createScene(root, dur);
    build(api);
    scenes.push({ name, dur, start, root, api });
  }

  function renderAt(t) {
    const total = window.VIDEO.duration();
    const last = scenes[scenes.length - 1];
    scenes.forEach((s) => {
      const local = t - s.start;
      const active = local >= 0 && (local < s.dur || s === last);
      s.root.style.display = active ? "block" : "none";
      if (!active) return;
      s.root.style.opacity = s === last ? "1" : String(1 - ramp(local, s.dur - FADE, s.dur));
      s.api.update(local);
    });
    document.getElementById("progress").style.transform = `scaleX(${clamp(t / total)})`;
  }

  window.VIDEO = {
    scene,
    renderAt,
    track,
    ramp,
    duration: () => scenes.reduce((sum, s) => sum + s.dur, 0),
    timeline: () => scenes.map(({ name, start, dur }) => ({ name, start, dur })),
    async ready() {
      await Promise.all([400, 500, 600, 700].map((w) => document.fonts.load(`${w} 40px "Google Sans Flex"`)));
      await document.fonts.ready;
      if (!document.fonts.check('500 40px "Google Sans Flex"')) throw new Error("Video font failed to load");
    },
  };
})();
