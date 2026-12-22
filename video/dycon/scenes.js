/* DyCon (NeurIPS 2026). Numbers come from the paper page: FIG. 01 and the Table 5 series in FIG. 03. */
(function () {
  "use strict";
  const { COLORS, css, head, body, text, card, node, bar, lines, traveler, stage, title, close } = window.KIT;
  const BLUE = "#2563eb";
  const ORANGE = "#d9770b";
  const FALL = "M0,30 C60,20 90,50 140,45 S230,60 280,95 S380,150 440,150 S540,175 600,170";

  title({
    name: "DyCon",
    sub: "Dynamic Context Modeling for<br>Longitudinal Mental Health Monitoring<br>under Distribution Shift",
    by: "Seungwan Jin, Taehyung Noh, Junghyun Kim, Uichin Lee, Kyungsik Han<br>KAIST, Hanyang University &nbsp;·&nbsp; NeurIPS 2026",
    art(sc) {
      const svg = sc.svg();
      const ring = (cx, r, color, width) => sc.shape(svg, "circle", { cx, cy: 480, r, fill: "none", stroke: color, "stroke-width": width });
      ring(1500, 250, BLUE, 30);
      ring(1500, 130, ORANGE, 30);
      const dot = (r, color, turns) => {
        const c = sc.shape(svg, "circle", { r: 34, fill: color, stroke: "#faf9f5", "stroke-width": 10 });
        sc.custom((t) => {
          const a = -Math.PI / 2 + (t / 5.5) * Math.PI * 2 * turns;
          c.setAttribute("cx", 1500 + r * Math.cos(a));
          c.setAttribute("cy", 480 + r * Math.sin(a));
        });
      };
      dot(250, BLUE, 0.5);
      dot(130, ORANGE, 1.5);
    },
  });

  VIDEO.scene("people", 16, (sc) => {
    sc.kicker("The problem");
    sc.caption("Two people. The same drop in mobility.", 0.2, 6);
    sc.caption("Rest for one. Withdrawal for the other.", 6, 11);
    sc.caption("The same signal means different things across people.", 11);
    [["Person A", "Rest", 140, "habit", ORANGE, 6.4], ["Person B", "Depressive withdrawal", 990, "intent", BLUE, 7.4]].forEach(([who, meaning, x, cls, color, at], i) => {
      const box = card(sc, "", [x, 310, 790, 370], `${head(who)}<div style="font-size:28px;color:var(--muted);margin-top:4px">Daily mobility, from a phone</div>`, 0.7 + i * 0.4);
      const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
      svg.setAttribute("style", "position:absolute;left:36px;top:140px;overflow:visible");
      svg.setAttribute("width", "720");
      svg.setAttribute("height", "200");
      box.appendChild(svg);
      const path = sc.shape(svg, "path", { d: FALL, class: "edge", pathLength: 1, "stroke-dasharray": 1, transform: "scale(1.18 1)" });
      path.style.stroke = color;
      path.style.strokeWidth = "7";
      sc.key(path, { draw: [[1.5, 0], [4, 1]] });
      sc.show(sc.el(`card ${cls} center`, { x, y: 720, w: 790, h: 130, style: css(46, 600) }, meaning), at);
    });
    text(sc, 140, 900, 1200, "Illustration of an example in the paper.", css(28, 400, COLORS.muted), 1);
  });

  VIDEO.scene("drift", 11.5, (sc) => {
    sc.kicker("The problem");
    sc.caption("And what is normal for one person drifts over time.", 0.2);
    const svg = sc.svg();
    const base = "M200,720 C500,720 620,700 820,610 S1200,430 1720,420";
    const band = sc.shape(svg, "path", { d: base, fill: "none", stroke: "#e6edfd", "stroke-width": 150, "stroke-linecap": "round", pathLength: 1, "stroke-dasharray": 1 });
    sc.key(band, { draw: [[1, 0], [5.5, 1]] });
    const track = sc.shape(svg, "path", { d: base, fill: "none", stroke: "none" });
    const len = track.getTotalLength();
    const wiggle = Array.from({ length: 90 }, (_, i) => {
      const p = track.getPointAtLength((i / 89) * len);
      return `${p.x},${p.y + 38 * Math.sin(i * 1.3) + 24 * Math.sin(i * 0.57 + 1)}`;
    }).join(" L");
    const line = sc.shape(svg, "path", { d: `M${wiggle}`, class: "edge", pathLength: 1, "stroke-dasharray": 1 });
    line.style.stroke = BLUE;
    line.style.strokeWidth = "5";
    sc.key(line, { draw: [[1.2, 0], [6, 1]] });
    text(sc, 200, 830, 500, "Early weeks", css(34, 500), 1.6);
    text(sc, 1500, 540, 300, "Later weeks", css(34, 500), 5.4);
    text(sc, 140, 930, 1400, "Illustration. The band is this person’s own baseline.", css(28, 400, COLORS.muted), 2.4);
  });

  VIDEO.scene("sparse", 13, (sc) => {
    sc.kicker("The problem");
    sc.caption("The usual fix: retrain the model for each person.", 0.2, 5.6);
    sc.caption("But self-reports are too sparse for that.", 5.6);
    Array.from({ length: 70 }, (_, i) => i).forEach((i) => {
      const x = 148 + (i % 14) * 118;
      const y = 330 + Math.floor(i / 14) * 108;
      const dot = sc.el("", { x, y, w: 70, h: 70, style: { borderRadius: "18px", background: "#e6e3d8" } });
      sc.key(dot, { o: [[0.6 + i * 0.02, 0], [1.1 + i * 0.02, 1]] });
      if (i % 7 !== 6) return;
      const fill = sc.el("", { x, y, w: 70, h: 70, style: { borderRadius: "18px", background: BLUE } });
      sc.key(fill, { o: [[5.9 + i * 0.02, 0], [6.4 + i * 0.02, 1]], s: [[5.9 + i * 0.02, 0.5], [6.5 + i * 0.02, 1]] });
    });
    text(sc, 140, 900, 1600, "Ten weeks of sensing, one square per day. Blue: the few days with a self-report. Illustration.", css(30, 400, COLORS.muted), 6.4);
  });

  VIDEO.scene("method", 38, (sc) => {
    sc.kicker("How DyCon works");
    sc.caption("Keep a personal context in text. Never touch the weights.", 0.2, 6);
    sc.caption("Generate a first reading of this session’s signals.", 6, 11);
    sc.caption("Predict, before seeing the person’s own answer.", 11, 16);
    sc.caption("If the prediction is off, refine the context and retry.", 16, 24);
    sc.caption("Once it fits, merge it into a long-term context.", 24, 31);
    sc.caption("The next session starts from what was learned.", 31);
    const st = stage(sc, [[0, 960, 600, 1], [16.2, 960, 600, 1], [17.6, 1120, 690, 1.4], [23.2, 1120, 690, 1.4], [24.6, 960, 600, 1]]);
    const svg = st.svg();
    const y = 480;
    node(st, "", [140, y, 250, 130], "Sensor data", "phone, wearable", 0.9);
    node(st, "", [470, y, 270, 130], "Generate", "first context", 6.3);
    node(st, "", [820, y, 270, 130], "Predict", "state, rationale", 11.3);
    node(st, "", [1170, y, 270, 130], "Compare", "with self-report", 14);
    node(st, "habit", [985, 760, 280, 120], "Refine", "the context", 17);
    node(st, "intent", [1520, y, 260, 130], "Update", "long-term context", 24.6);
    st.arrow(svg, "M398,545 H462", [464, 545, 0], 6.3);
    st.arrow(svg, "M748,545 H812", [814, 545, 0], 11.3);
    st.arrow(svg, "M1098,545 H1162", [1164, 545, 0], 14);
    const back = "M1330,618 V820 H1275";
    const again = "M977,820 H920 V620";
    st.arrow(svg, back, [1271, 820, 180], 17.2, undefined, ORANGE);
    st.arrow(svg, again, [920, 616, -90], 18, undefined, ORANGE);
    [0, 1].forEach((n) => {
      traveler(st, svg, back, 19 + n * 2.1, 19.9 + n * 2.1, ORANGE);
      traveler(st, svg, again, 19.9 + n * 2.1, 20.9 + n * 2.1, ORANGE);
    });
    st.arrow(svg, "M1448,545 H1512", [1514, 545, 0], 24.8);
    const outer = "M1650,472 V370 H955 V470";
    st.arrow(svg, outer, [955, 474, 90], 26, undefined, BLUE);
    text(st, 1060, 305, 560, "carried to the next session", css(32, 500, "var(--intent-ink)"), 26.6);
    [0, 1, 2].forEach((n) => traveler(st, svg, outer, 31.4 + n * 2, 33.2 + n * 2, BLUE));
  });

  VIDEO.scene("ablation", 16, (sc) => {
    sc.kicker("Results");
    sc.caption("Without refinement, accuracy stays near chance.", 0.2, 6.4);
    sc.caption("With it, accuracy climbs after the first session.", 6.4);
    text(sc, 140, 236, 1600, "GLOBEM, anxiety, balanced accuracy by session", css(32, 400, COLORS.muted), 0.6);
    lines(sc, {
      x: 230, y: 350, w: 1080, h: 520, min: 0.4, max: 0.85, ticks: [0.4, 0.5, 0.6, 0.7, 0.8], at: 0.8,
      xs: Array.from({ length: 10 }, (_, i) => `S${i + 1}`),
      series: [
        { values: [0.475, 0.467, 0.511, 0.538, 0.516, 0.501, 0.493, 0.486, 0.508, 0.522], color: "#b5b1a3", label: "No context", dy: -20 },
        { values: [0.464, 0.5, 0.506, 0.5, 0.504, 0.511, 0.503, 0.501, 0.508, 0.5], color: "#8b887c", dash: "16 12", label: "Without refinement", dy: 24 },
        { values: [0.5, 0.67, 0.761, 0.764, 0.792, 0.781, 0.776, 0.741, 0.761, 0.799], color: BLUE, width: 9, label: "DyCon", bold: true, at: 6.8 },
      ],
    });
  });

  VIDEO.scene("jumps", 12.5, (sc) => {
    sc.kicker("Results");
    sc.caption("When a person changes sharply, DyCon holds up best.", 0.2);
    text(sc, 140, 236, 1600, "Balanced accuracy when the anxiety score jumps by 3 or more points", css(32, 400, COLORS.muted), 0.7);
    [["Carry last score forward", 0.071], ["Label-only memory", 0.116], ["Recent 3 examples", 0.274], ["DyCon", 0.407]].forEach(([label, value], i) => {
      const ours = i === 3;
      bar(sc, { y: 350 + i * 135, h: 92, label, value, max: 0.407, left: 620, width: 980, color: ours ? BLUE : COLORS.bar, at: ours ? 3.4 : 1.2 + i * 0.3, bold: ours });
    });
    text(sc, 140, 910, 1640, "GLOBEM, sessions 2–10, 219 transitions. p < 0.001 against every baseline.", css(30, 400, COLORS.muted), 4.6);
  });

  VIDEO.scene("limits", 12, (sc) => {
    sc.kicker("Limits");
    sc.caption("Built to support monitoring, not diagnosis.", 0.2);
    [["Offline only", "All results are retrospective. Studies with patients and clinicians come next."],
      ["Not clinically validated", "The contexts are hypotheses written by a model. They need human review."],
      ["Privacy", "A running personal context needs privacy-preserving infrastructure."]].forEach(([name, detail], i) => {
      card(sc, "", [140 + i * 560, 330, 520, 310], `${head(name, "", 42)}<div style="height:14px"></div>${body(detail, 34)}`, 1 + i * 0.9);
    });
  });

  close({
    line: `The model stays fixed.<br>The <span class="intent-t">context</span> learns the person.`,
    paper: "DyCon: Dynamic Context Modeling for Longitudinal Mental Health Monitoring<br>under Distribution Shift. NeurIPS 2026.",
    url: "taehyungnoh.com/neurips26-dycon",
  });
})();
