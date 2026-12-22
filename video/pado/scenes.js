/* PADO (COLING 2025). The running case is Figure 5; scores are average F1 on Essays from Table 2. */
(function () {
  "use strict";
  const { COLORS, css, head, body, mark, text, card, node, bar, stage, title, close } = window.KIT;
  const BLUE = "#2563eb";
  const ORANGE = "#d9770b";

  title({
    name: "PADO",
    size: 190,
    sub: "Personality-induced multi-Agents for Detecting OCEAN in human-generated texts",
    by: "Haein Yeo, Taehyung Noh, Seungwan Jin, Kyungsik Han<br>Hanyang University &nbsp;·&nbsp; COLING 2025",
    art(sc) {
      const svg = sc.svg();
      const left = sc.shape(svg, "path", { d: "M1480,250 A230,230 0 0 0 1480,710 Z", fill: ORANGE });
      const right = sc.shape(svg, "path", { d: "M1520,250 A230,230 0 0 1 1520,710 Z", fill: BLUE });
      sc.key(left, { x: [[0, -40], [2.2, 0]] });
      sc.key(right, { x: [[0, 40], [2.2, 0]] });
    },
  });

  VIDEO.scene("hook", 19, (sc) => {
    sc.kicker("An example");
    sc.caption("Someone writes about eating late at night, and feeling guilty.", 0.2, 6);
    sc.caption("One model reads the surface: low self-control.", 6, 12);
    sc.caption("But the writer is highly conscientious.", 12);
    [["Eats on impulse, late at night", 0.9], ["Feels guilt and regret", 1.7], ["Asks why, and looks for ways to change", 2.5]].forEach(([line, at], i) => {
      sc.show(sc.el("card vmid", { x: 140, y: 310 + i * 130, w: 860, h: 106, style: { padding: "0 40px", ...css(40, 500) } }, line), at);
    });
    text(sc, 140, 715, 860, "Paraphrased from the case study in the paper.", css(28, 400, COLORS.muted), 3);
    const svg = sc.svg();
    sc.arrow(svg, "M1010,428 H1130", [1134, 428, 0], 6.3);
    card(sc, "", [1150, 320, 630, 216], head("Chain-of-thought, one model", "", 36) + body("Low conscientiousness", 44), 6.7);
    sc.show(sc.el("center", { x: 1690, y: 290, w: 110, h: 60, style: { ...css(32, 600, "#fff"), background: "#5e5d59", borderRadius: "30px" } }, "miss"), 9);
    sc.arrow(svg, "M1010,665 H1130", [1134, 665, 0], 12.3, undefined, BLUE);
    card(sc, "intent", [1150, 570, 630, 216], head("The true label", "intent-t", 36) + body("High conscientiousness", 44), 12.7);
  });

  VIDEO.scene("problem", 12.5, (sc) => {
    sc.kicker("The problem");
    sc.caption("Personality is relative, and models repeat their biases.", 0.2);
    [["Latent", "Traits are never stated. They show as tendencies, relative to other people."], ["Context-bound", "The same words can point to different traits."], ["Self-confirming", "Agents prompted alike reach the same verdict, and repeat the same bias."]].forEach(([name, detail], i) => {
      card(sc, "", [140 + i * 560, 330, 520, 340], `${head(name, "", 46)}<div style="height:12px"></div>${body(detail, 38)}`, 1 + i * 1.2);
    });
  });

  VIDEO.scene("induce", 16, (sc) => {
    sc.kicker("1. Personality induction");
    sc.caption("For each Big Five trait, create two opposite readers.", 0.2, 8.4);
    sc.caption("Disagreement is built in on purpose.", 8.4);
    ["Openness", "Conscientiousness", "Extraversion", "Agreeableness", "Neuroticism"].forEach((trait, i) => {
      const y = 300 + i * 126;
      const at = 0.9 + i * 0.6;
      const row = sc.el("", { x: 0, y: 0, w: 1920, h: 1080 });
      sc.key(row, { o: [[9, 1], [9.8, i === 1 ? 1 : 0.3]] });
      sc.show(sc.el("center", { x: 700, y, w: 520, h: 100, style: css(44, 600) }, trait, row), at);
      sc.key(sc.el("card habit center", { x: 140, y, w: 480, h: 100, style: css(36, 600, "var(--habit-ink)") }, "Low-leaning agent", row), { o: [[at + 2.4, 0], [at + 3, 1]], x: [[at + 2.4, 140], [at + 3.2, 0]] });
      sc.key(sc.el("card intent center", { x: 1300, y, w: 480, h: 100, style: css(36, 600, "var(--intent-ink)") }, "High-leaning agent", row), { o: [[at + 2.4, 0], [at + 3, 1]], x: [[at + 2.4, -140], [at + 3.2, 0]] });
    });
  });

  VIDEO.scene("explain", 22, (sc) => {
    sc.kicker("2. Psycholinguistic explanation");
    sc.caption("Both read the same text, along the same three axes.", 0.2, 7.6);
    sc.caption("The same guilt, seen two ways.", 7.6, 14.4);
    sc.caption("Each writes an argument, not a label.", 14.4);
    const st = stage(sc, [[0, 960, 600, 1], [8, 960, 600, 1], [9.4, 960, 640, 1.12], [13.6, 960, 640, 1.12], [14.8, 960, 600, 1]]);
    const cols = [
      ["Low-leaning reader", "habit", 140, ["Guilt that comes from a lack of self-control", "Aware of lacking willpower around food", "Self-image reflects a lack of responsibility"]],
      ["High-leaning reader", "intent", 1000, ["Guilt that shows high self-awareness", "Questions the behavior and looks to improve", "Striving to meet the expectations of others"]],
    ];
    cols.forEach(([name, cls, x, lines], c) => {
      card(st, cls, [x, 300, 780, 100], "", 0.8 + c * 0.3);
      text(st, x + 36, 322, 700, name, css(44, 600, `var(--${cls}-ink)`), 0.9 + c * 0.3);
      ["Emotion", "Cognition", "Sociality"].forEach((axis, i) => {
        const el = card(st, "", [x, 430 + i * 160, 780, 142], `<div style="font-size:28px;color:var(--muted)">${axis}</div>`, 2.4 + i * 0.7);
        sc.show(sc.el("", { x: 36, y: 66, w: 720, style: css(35, 500, COLORS.ink, 1.25) }, lines[i], el), 5 + i * 1.1 + c * 0.4, undefined, 8);
      });
    });
    text(st, 140, 920, 1640, "Condensed from the explanations in Figure 5.", css(28, 400, COLORS.muted), 5.4);
  });

  VIDEO.scene("judge", 19, (sc) => {
    sc.kicker("3. Comparative assessment");
    sc.caption("A third agent compares the two arguments.", 0.2, 6.6);
    sc.caption("Which reading fits the text better?", 6.6, 12.4);
    sc.caption("The verdict: high conscientiousness. Correct.", 12.4);
    const svg = sc.svg();
    node(sc, "habit", [140, 320, 420, 150], "Low-leaning reading", "lack of self-control", 0.8);
    node(sc, "intent", [1360, 320, 420, 150], "High-leaning reading", "aware, wants to improve", 1.1);
    const judge = sc.el("center", { x: 780, y: 320, w: 360, h: 150, style: { background: "var(--ink)", color: "var(--bg)", borderRadius: "24px", ...css(48, 600, "var(--bg)") } }, "Judge");
    sc.show(judge, 2.2);
    sc.arrow(svg, "M570,395 H768", [772, 395, 0], 2.6, undefined, ORANGE);
    sc.arrow(svg, "M1350,395 H1152", [1148, 395, 180], 2.6, undefined, BLUE);
    const q = text(sc, 240, 560, 1440, `The author is “not only aware of their actions and their consequences, but also ${mark("actively question their behavior", "blue")} and seek ways to improve …”`, { ...css(48, 500, COLORS.ink, 1.4), textAlign: "center" }, 7);
    sc.highlight([...q.querySelectorAll(".hl i")], 9);
    sc.show(sc.el("card intent center", { x: 560, y: 800, w: 800, h: 120, style: css(46, 600, "var(--intent-ink)") }, "High conscientiousness"), 12.8);
  });

  VIDEO.scene("result-main", 14, (sc) => {
    sc.kicker("Results");
    sc.caption("Comparing two readers beats asking one, on average.", 0.2);
    text(sc, 140, 236, 1640, "Average F1 over five traits, Essays benchmark, GPT-4o", css(32, 400, COLORS.muted), 0.7);
    [["One-shot", 0.51], ["Zero-shot", 0.53], ["Chain-of-thought", 0.54], ["PADO", 0.66]].forEach(([label, value], i) => {
      const ours = i === 3;
      bar(sc, { y: 340 + i * 132, h: 92, label, value, max: 0.66, left: 520, width: 1100, color: ours ? BLUE : COLORS.bar, at: ours ? 3.2 : 1.2 + i * 0.3, bold: ours, digits: 2 });
    });
    text(sc, 140, 900, 1640, "Largest gain: conscientiousness, 0.45 to 0.70. On neuroticism, one-shot stays ahead (0.66 vs 0.61).", css(32, 400, COLORS.muted), 5);
  });

  VIDEO.scene("result-all", 15, (sc) => {
    sc.kicker("Results");
    sc.caption("The gain holds on every model, large or small.", 0.2);
    const sw = (c) => `<span style="display:inline-block;width:26px;height:26px;border-radius:6px;background:${c};margin-right:14px;vertical-align:-3px"></span>`;
    text(sc, 140, 236, 1640, `Average F1, Essays &nbsp;&nbsp;&nbsp; ${sw("var(--bar)")}Best standard prompt &nbsp;&nbsp;&nbsp; ${sw(BLUE)}PADO`, css(32, 400, COLORS.muted), 0.7);
    [["GPT-4o", 0.54, 0.66], ["GPT-3.5", 0.48, 0.69], ["Solar-10.7B", 0.41, 0.66], ["LLaMA3-8B", 0.49, 0.66]].forEach(([label, base, ours], i) => {
      const y = 320 + i * 148;
      const at = 1.2 + i * 0.45;
      sc.show(sc.el("vmid", { x: 140, y, w: 350, h: 116, style: css(40, 500) }, label), at);
      [[base, "var(--bar)", 0, 400], [ours, BLUE, 60, 600]].forEach(([v, color, dy, weight]) => {
        const w = (v / 0.69) * 1100;
        const start = at + (dy ? 2.2 : 0);
        sc.key(sc.el("", { x: 500, y: y + dy, w, h: 54, style: { background: color, borderRadius: "8px", transformOrigin: "left center" } }), { sx: [[start, 0], [start + 1, 1]] });
        sc.show(sc.el("num vmid", { x: 520 + w, y: y + dy, h: 54, style: css(36, weight) }, v.toFixed(2)), start + 0.7, undefined, 0);
      });
    });
    text(sc, 140, 925, 1640, "Prompting only, with no training. Fine-tuned BERT and RoBERTa reach 0.57.", css(34, 500), 6.4);
  });

  close({
    line: `Let two opposite readers argue.<br>Then <span class="intent-t">decide</span>.`,
    paper: "PADO: Personality-induced multi-Agents for Detecting OCEAN<br>in human-generated texts. COLING 2025.",
    url: "taehyungnoh.com/coling25-pado",
  });
})();
