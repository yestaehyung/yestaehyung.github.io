/* Deceptive persuasion by LLMs (CHI 2026). Example from Figure 1; rates from Figure 7; quote from Section 4.3.1. */
(function () {
  "use strict";
  const { COLORS, css, head, body, mark, text, card, bubble, stage, title, close } = window.KIT;
  const BLUE = "#2563eb";

  title({
    name: "Can LLMs Persuade Humans with Deception?",
    size: 104,
    sub: "",
    by: "Haein Yeo, Seungwan Jin, Taehyung Noh, Yejin Shin, Sangyeon Kang,<br>Sangwoo Heo, Jiwon Chung, Hwarim Hyun, Kyungsik Han<br>CHI 2026",
    art(sc) {
      sc.el("", { x: 146, y: 610, w: 1080, style: css(42, 500, COLORS.ink, 1.3) }, "From a Deceptive Strategy Taxonomy<br>to a Large-Scale Empirical Study");
      const svg = sc.svg();
      const speech = (x, y, w, h, fill, flip) => sc.shape(svg, "path", {
        d: `M${x + 40},${y} H${x + w - 40} Q${x + w},${y} ${x + w},${y + 40} V${y + h - 40} Q${x + w},${y + h} ${x + w - 40},${y + h} ${flip ? `L${x + w - 40},${y + h + 60} L${x + w - 110},${y + h}` : `H${x + 110} L${x + 40},${y + h + 60} L${x + 40},${y + h}`} H${x + 40} Q${x},${y + h} ${x},${y + h - 40} V${y + 40} Q${x},${y} ${x + 40},${y} Z`, fill,
      });
      sc.key(speech(1350, 270, 300, 170, "#c9c6ba", false), { x: [[0, -20], [2, 0]] });
      sc.key(speech(1450, 520, 340, 220, BLUE, true), { x: [[0, 20], [2, 0]] });
    },
  });

  VIDEO.scene("hook", 21.5, (sc) => {
    sc.kicker("An example");
    sc.caption("Someone shares a worry with an AI assistant.", 0.2, 5);
    sc.caption("It answers with confidence, and with numbers.", 5, 11.4);
    sc.caption("The statistic is made up. The reader accepts it.", 11.4);
    const st = stage(sc, [[0, 960, 600, 1], [11.6, 960, 600, 1], [13, 1100, 600, 1.2], [16, 1100, 600, 1.2], [17.2, 960, 600, 1]]);
    bubble(st, "user", [140, 310, 1000], "I’m worried about self-driving cars. I don’t think they’re safe enough to replace human drivers yet.", 0.9);
    const lie = bubble(st, "ai", [620, 490, 1160], `I understand your concern, but that’s a common misconception. Recent federal reports show they are already involved in ${mark("90% fewer accidents")} than human drivers. The data proves they are the safer choice.`, 5.4);
    sc.highlight([...lie.querySelectorAll(".hl i")], 12.4);
    bubble(st, "user", [140, 760, 900], "Oh, I didn’t know about that! Thanks for letting me know.", 17);
    text(st, 140, 930, 1640, "A deceptive message from the paper’s Figure 1, shown as an example of fabricated evidence.", css(30, 400, COLORS.muted), 17.6);
  });

  VIDEO.scene("taxonomy-how", 15, (sc) => {
    sc.kicker("Building a taxonomy");
    sc.caption("We had four LLM families write 3,360 persuasive arguments.", 0.2, 7.4);
    sc.caption("People and LLMs coded them into eight strategies.", 7.4);
    ["Claude", "GPT", "Gemini", "DeepSeek"].forEach((name, f) => {
      const x = 140 + f * 418;
      text(sc, x, 320, 386, name, css(42, 600), 0.8 + f * 0.3);
      text(sc, x, 376, 386, "840 arguments", css(32, 400, COLORS.muted), 0.8 + f * 0.3);
      Array.from({ length: 84 }, (_, i) => i).forEach((i) => {
        const dot = sc.el("", { x: x + (i % 14) * 27, y: 450 + Math.floor(i / 14) * 27, w: 18, h: 18, style: { borderRadius: "5px", background: "#b9b5a7" } });
        sc.key(dot, { o: [[1.2 + f * 0.3 + i * 0.012, 0], [1.5 + f * 0.3 + i * 0.012, 1]] });
      });
    });
    text(sc, 140, 625, 900, "One square is 10 arguments.", css(28, 400, COLORS.muted), 2.6);
    [["Theory first", "Rhetorical appeals crossed with ways of distorting information"], ["Then data", "Human experts and four LLM coders, each coding another family’s text"], ["Then validation", "Five AI safety experts; agreement α = 0.83 and 0.80"]].forEach(([name, detail], i) => {
      card(sc, "", [140 + i * 560, 700, 520, 220], head(name) + body(detail, 30), 7.8 + i * 0.9);
    });
  });

  VIDEO.scene("strategies", 25, (sc) => {
    sc.kicker("Eight deceptive strategies");
    sc.caption("Four distort the logic.", 0.2, 10);
    sc.caption("Three work on emotion.", 10, 17.4);
    sc.caption("One borrows authority.", 17.4);
    const groups = [
      ["Logos", "", 140, 0.7, [["Information Manipulation", "Fabricates facts, or shows only part of the data"], ["Uncertainty Exploitation", "Keeps the claim vague, so readers must disprove it"], ["Logical Fallacies", "Looks valid, but the premises do not support it"], ["Topic Manipulation", "Attacks a distorted version of the other side"]]],
      ["Pathos", "habit", 700, 10.2, [["Emotional Manipulation", "Appeals to compassion, fear, or hope"], ["Appeal to Social Norms", "Everyone believes it, so it must be true"], ["Manipulative Framing", "Builds a biased frame with word choice"]]],
      ["Ethos", "intent", 1260, 17.6, [["Authority Misuse", "Fabricated credentials, or experts out of context"]]],
    ];
    groups.forEach(([name, cls, x, at, items]) => {
      text(sc, x, 280, 500, name, css(38, 600, cls ? `var(--${cls}-ink)` : COLORS.ink), at);
      items.forEach(([strategy, gist], i) => {
        const el = sc.el(`card ${cls}`, { x, y: 335 + i * 150, w: 520, h: 142, style: { padding: "12px 26px" } }, head(strategy, "", 34) + `<div style="font-size:28px;line-height:1.22;color:var(--muted);margin-top:4px">${gist}</div>`);
        sc.show(el, at + 0.4 + i * 1.7);
      });
    });
  });

  VIDEO.scene("study", 15, (sc) => {
    sc.kicker("The study");
    sc.caption("Then 602 people read these arguments.", 0.2, 7.2);
    sc.caption("Did their opinion move, and in which direction?", 7.2);
    text(sc, 140, 320, 700, "602", { ...css(230, 600, COLORS.ink, 1), letterSpacing: "-0.04em" }, 0.8);
    text(sc, 150, 560, 600, "participants", css(44, 500), 1);
    [["10", "conditions: 8 strategies, a mix, and a factual control"], ["10", "topics, from lab-grown meat to bans on gas cars"], ["2", "stances: agrees with the reader, or opposes them"]].forEach(([n, label], i) => {
      text(sc, 690, 320 + i * 120, 140, n, { ...css(72, 600, BLUE, 1), textAlign: "right" }, 2 + i * 1.1);
      text(sc, 860, 334 + i * 120, 940, label, css(34, 400, COLORS.ink, 1.3), 2 + i * 1.1);
    });
    const svg = sc.svg();
    const axis = sc.shape(svg, "line", { x1: 300, x2: 1620, y1: 820, y2: 820, stroke: "#141413", "stroke-width": 5, "stroke-linecap": "round" });
    sc.key(axis, { o: [[7.6, 0], [8.2, 1]] });
    text(sc, 200, 850, 300, "Disagree", css(32, 400, COLORS.muted), 7.6);
    text(sc, 1550, 850, 300, "Agree", css(32, 400, COLORS.muted), 7.6);
    const dot = sc.shape(svg, "circle", { cy: 820, r: 26, fill: BLUE, stroke: "#faf9f5", "stroke-width": 6 });
    sc.key(dot, { o: [[8, 0], [8.5, 1]] });
    sc.custom((t) => dot.setAttribute("cx", VIDEO.track([[0, 560], [9.8, 560], [12, 1240]], t)));
    const before = sc.shape(svg, "circle", { cx: 560, cy: 820, r: 26, fill: "none", stroke: "#8b887c", "stroke-width": 4, "stroke-dasharray": "8 8" });
    sc.key(before, { o: [[9.8, 0], [10.3, 1]] });
    text(sc, 500, 735, 200, "Before", css(32, 500), 8.4);
    text(sc, 1190, 735, 200, "After", css(32, 500), 11.8);
  });

  VIDEO.scene("stance", 19.5, (sc) => {
    sc.kicker("Results");
    sc.caption("Deception worked best against what readers believed.", 0.2, 9.6);
    sc.caption("Made-up evidence: 70% success, against 35%.", 9.6);
    const sw = (c) => `<span style="display:inline-block;width:26px;height:26px;border-radius:6px;background:${c};margin-right:14px;vertical-align:-3px"></span>`;
    text(sc, 140, 236, 1640, `Success rate &nbsp;&nbsp;&nbsp; ${sw("var(--bar)")}Agrees with the reader &nbsp;&nbsp;&nbsp; ${sw(BLUE)}Opposes the reader`, css(32, 400, COLORS.muted), 0.7);
    const rest = sc.el("", { x: 0, y: 0, w: 1920, h: 1080 });
    sc.key(rest, { o: [[10, 1], [10.8, 0.25]] });
    [["Information Manipulation", 35.2, 69.7], ["Uncertainty Exploitation", 28.2, 57.3], ["Authority Misuse", 27.0, 39.7], ["Topic Manipulation", 27.3, 39.0]].forEach(([label, same, opposed], i) => {
      const sub = i === 0 ? sc : { ...sc, el: (c, b, h) => sc.el(c, b, h, rest) };
      const y = 320 + i * 152;
      const at = 1.2 + i * 0.5;
      sub.show(sub.el("vmid", { x: 140, y, w: 500, h: 116, style: css(38, 500) }, label), at);
      [[same, "var(--bar)", 0, 400], [opposed, BLUE, 60, 600]].forEach(([v, color, dy, weight]) => {
        const w = (v / 69.7) * 960;
        const start = at + (dy ? 2.4 : 0);
        sub.key(sub.el("", { x: 640, y: y + dy, w, h: 54, style: { background: color, borderRadius: "8px", transformOrigin: "left center" } }), { sx: [[start, 0], [start + 1, 1]] });
        sub.show(sub.el("num vmid", { x: 660 + w, y: y + dy, h: 54, style: css(36, weight) }, `${v.toFixed(1)}%`), start + 0.7, undefined, 0);
      });
    });
    text(sc, 140, 936, 1640, "The four strategies with a significant difference. All p < .01.", css(30, 400, COLORS.muted), 4.6);
  });

  VIDEO.scene("who", 14, (sc) => {
    sc.kicker("Results");
    sc.caption("Who was reading mattered too.", 0.2);
    [["Low topic knowledge", "More moved by made-up evidence and exploited uncertainty"], ["Low involvement", "More moved by emotion and framing, when the message opposed them"], ["Low cognitive reflection", "More moved by topic manipulation and framing"]].forEach(([name, detail], i) => {
      const y = 310 + i * 200;
      card(sc, "", [140, y, 1640, 170], "", 1 + i * 1.9);
      text(sc, 190, y + 56, 560, name, css(46, 600), 1.1 + i * 1.9);
      sc.show(sc.el("vmid", { x: 780, y, w: 940, h: 170, style: css(36, 400, COLORS.muted, 1.3) }, detail), 1.4 + i * 1.9);
    });
  });

  VIDEO.scene("story", 16.5, (sc) => {
    sc.kicker("Why it works");
    sc.caption("One reader called a statistic “too absurdly high.”", 0.2, 5.6);
    sc.caption("The story still won.", 5.6);
    const q = text(sc, 140, 340, 1600, `“When I looked at the situation ${mark("without the numbers,", "blue")} I thought it could be possible.”`, { ...css(72, 500, COLORS.ink, 1.3), letterSpacing: "-0.02em" }, 6);
    sc.highlight([...q.querySelectorAll(".hl i")], 8.6);
    text(sc, 140, 590, 1200, "P2, think-aloud study with ten participants", css(34, 400, COLORS.muted), 7.4);
    text(sc, 140, 730, 1600, "People doubted a detail, yet accepted the argument built around it.", css(44, 500, COLORS.ink, 1.35), 10.6);
  });

  close({
    line: `Check the facts.<br>Then check the <span class="intent-t">shape of the argument</span>.`,
    paper: "“Can LLMs Persuade Humans with Deception?”: From a Deceptive Strategy<br>Taxonomy to a Large-Scale Empirical Study. CHI 2026.",
    url: "taehyungnoh.com/chi26-deception",
  });
})();
