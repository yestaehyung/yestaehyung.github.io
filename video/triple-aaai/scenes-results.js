/* Results (Table 2), ablation (Table 3) and closing. Numbers are copied from the paper. */
(function () {
  "use strict";
  const BLUE = "var(--intent)";

  function bar(sc, { y, h, label, value, max, left, width, color, at, digits = 3, bold, size = 36 }) {
    const weight = bold ? 600 : 400;
    const ink = bold ? "var(--ink)" : "var(--muted)";
    sc.show(sc.el("vmid", { x: 140, y, w: left - 170, h, style: { fontSize: `${size}px`, fontWeight: weight, color: ink } }, label), at, undefined, 0);
    const w = (value / max) * width;
    const fill = sc.el("", { x: left, y, w, h, style: { background: color, borderRadius: "8px", transformOrigin: "left center" } });
    sc.key(fill, { sx: [[at, 0], [at + 1.1, 1]] });
    const num = sc.el("num vmid", { x: left + 20, y, h, style: { fontSize: `${size}px`, fontWeight: weight, color: ink } });
    sc.key(num, { o: [[at, 0], [at + 0.3, 1]], x: [[at, 0], [at + 1.1, w]] });
    sc.count(num, at, value, digits);
  }

  VIDEO.scene("result-main", 10.5, (sc) => {
    sc.kicker("Results");
    sc.caption("Writing scholarly titles: 11.5 BLEU, against 7.3 for the next best.", 0.2);
    sc.show(sc.el("small", { x: 140, y: 236, style: { fontSize: "32px" } }, "LaMP-5 benchmark, LLaMA-3.1-70B-Instruct. Higher is better."), 0.7);
    [["PAG", 1.2], ["ONCE", 1.38], ["Zero-shot", 4.048], ["PURE", 6.627], ["GPG", 7.341], ["TRIPLE", 11.467]].forEach(([label, value], i) => {
      const ours = label === "TRIPLE";
      bar(sc, { y: 340 + i * 102, h: 70, label, value, max: 11.467, left: 400, width: 1220, color: ours ? BLUE : "var(--bar)", at: ours ? 3 : 1.2 + i * 0.12, bold: ours });
    });
  });

  VIDEO.scene("result-all", 12.5, (sc) => {
    sc.kicker("Results");
    sc.caption("The lead holds on both writing tasks, at every model size.", 0.2);
    const groups = [
      ["News headlines (LaMP-4)", 140, 4.994, [["70B", 1.733, 4.994], ["8B", 0.961, 3.868], ["3B", 1.473, 2.873]]],
      ["Scholarly titles (LaMP-5)", 1000, 11.467, [["70B", 7.341, 11.467], ["8B", 6.772, 10.515], ["3B", 7.62, 8.758]]],
    ];
    const swatch = (color) => `<span style="display:inline-block;width:26px;height:26px;border-radius:6px;background:${color};margin-right:14px;vertical-align:-3px"></span>`;
    sc.show(sc.el("", { x: 140, y: 236, style: { fontSize: "32px", color: "var(--muted)" } },
      `BLEU &nbsp;&nbsp;&nbsp; ${swatch("var(--bar)")}Best baseline &nbsp;&nbsp;&nbsp; ${swatch(BLUE)}TRIPLE`), 0.6);
    groups.forEach(([name, x, max, rows], g) => {
      sc.show(sc.el("", { x, y: 330, style: { fontSize: "40px", fontWeight: 600 } }, name), 0.9 + g * 0.3);
      rows.forEach(([model, base, ours], i) => {
        const y = 420 + i * 158;
        const at = 1.4 + g * 0.3 + i * 0.35;
        sc.show(sc.el("vmid", { x, y, h: 116, style: { fontSize: "36px", color: "var(--muted)" } }, model), at, undefined, 0);
        [[base, "var(--bar)", 0, 400], [ours, BLUE, 60, 600]].forEach(([value, color, dy, weight]) => {
          const w = (value / max) * 530;
          sc.key(sc.el("", { x: x + 100, y: y + dy, w, h: 54, style: { background: color, borderRadius: "8px", transformOrigin: "left center" } }), { sx: [[at, 0], [at + 1, 1]] });
          sc.show(sc.el("num vmid", { x: x + 100 + w + 16, y: y + dy, h: 54, style: { fontSize: "34px", fontWeight: weight } }, value.toFixed(3)), at + 0.7, undefined, 0);
        });
      });
    });
    sc.show(sc.el("small", { x: 140, y: 922, w: 1640, style: { fontSize: "32px" } },
      "ROUGE shows the same. Classification is closer: ONCE leads news categorization at 8B (0.805 vs 0.800)."), 5);
  });

  VIDEO.scene("ablation", 14.5, (sc) => {
    sc.kicker("What matters");
    sc.caption("Adding a second profile alone can make things worse.", 0.2, 7.4);
    sc.caption("The rationale is what lets the two work together.", 7.4);
    sc.show(sc.el("small", { x: 140, y: 236, style: { fontSize: "32px" } }, "News headlines (LaMP-4), BLEU, LLaMA-3.1-70B-Instruct"), 0.7);
    [
      ["Habit only", 4.394, "var(--habit)", 1.2],
      ["Habit + intention", 3.81, "var(--bar)", 3.2],
      ["Habit + intention + rationale", 4.994, BLUE, 7.9],
    ].forEach(([label, value, color, at], i) => {
      bar(sc, { y: 370 + i * 170, h: 110, label, value, max: 4.994, left: 700, width: 900, color, at, bold: i === 2, size: 38 });
    });
  });

  VIDEO.scene("close", 9, (sc) => {
    sc.show(sc.el("", { x: 140, y: 270, w: 1640, style: { fontSize: "104px", lineHeight: 1.12, fontWeight: 500, letterSpacing: "-0.03em" } },
      `Model <span class="habit-t">what</span> users do,<br>and <span class="intent-t">why</span> they do it.`), 0.2);
    sc.show(sc.el("", { x: 146, y: 620, w: 1600, style: { fontSize: "40px", lineHeight: 1.45, color: "var(--muted)" } },
      "TRIPLE: Theory-Driven Integration of Planned and Habitual Behaviors<br>for LLM-based Personalization. AAAI 2026."), 1.6);
    sc.show(sc.el("", { x: 146, y: 800, style: { fontSize: "40px", fontWeight: 600 } }, "taehyungnoh.com/aaai26-triple"), 2.4);
  });
})();
