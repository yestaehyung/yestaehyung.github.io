/* TRIPLE (CIKM 2025). Reviews and profile summaries are the page's case study (user #9157); chart values are read from the paper's figures. */
(function () {
  "use strict";
  const { COLORS, css, head, body, mark, text, card, node, bar, lines, traveler, stage, title, close } = window.KIT;
  const BLUE = "#2563eb";
  const ORANGE = "#d9770b";

  title({
    name: "TRIPLE",
    size: 190,
    sub: "Externalizing Social-Cognitive Structures for User Modeling: Toward Theory-Driven Profiling with LLMs",
    by: "Taehyung Noh, Seungwan Jin, Haein Yeo, Kyungsik Han<br>Hanyang University &nbsp;·&nbsp; CIKM 2025",
    art(sc) {
      [["#d9770b", 1500, 350], ["#2563eb", 1385, 550], ["#141413", 1615, 550]].forEach(([color, x, y], i) => {
        const dot = sc.el("", { x: x - 105, y: y - 105, w: 210, h: 210, style: { borderRadius: "50%", background: color } });
        sc.key(dot, { x: [[0, [0, -30, 30][i]], [2.2, 0]], y: [[0, [-34, 20, 20][i]], [2.2, 0]] });
      });
    },
  });

  VIDEO.scene("hook", 19, (sc) => {
    sc.kicker("An example");
    sc.caption("One shopper, three reviews.", 0.2, 5);
    sc.caption("Some things stay the same. Some change.", 5, 13);
    sc.caption("How should a profile keep up?", 13);
    [["Review 1", `“${mark("Very comfortable")}, and warm. Excellent sale, and a fast shipment and receipt.”`],
      ["Review 2", `“${mark("Had to return two pair", "blue")}, because the manufactures shoe last is 1 to 1/2 size smaller than any other foot wear I have …”`],
      ["Review 3", `“These are a ${mark("very comfortable")} boot … the Boot sold as water proof ${mark("LEAKS HORRIBLY", "blue")} …”`]].forEach(([label, quote], i) => {
      const el = card(sc, "", [140, 300 + i * 212, 1640, 196], `<div style="font-size:28px;color:var(--muted)">${label}</div><div style="font-size:36px;line-height:1.35;margin-top:6px">${quote}</div>`, 0.8 + i * 1.2);
      sc.highlight([...el.querySelectorAll(".hl i")], 6 + i * 1.8);
    });
  });

  VIDEO.scene("theory", 15.5, (sc) => {
    sc.kicker("The theory");
    sc.caption("Most profiles list keywords, styles, and stated likes.", 0.2, 5);
    sc.caption("TRIPLE describes what drives a person’s intentions.", 5);
    const old = sc.el("", { x: 0, y: 0, w: 1920, h: 1080 });
    sc.key(old, { o: [[4.55, 1], [5, 0]] });
    ["comfortable", "boots", "fast shipping", "short sentences", "outdoor", "good deals"].forEach((word, i) => {
      const chip = sc.el("card center", { x: 140 + (i % 3) * 560, y: 360 + Math.floor(i / 3) * 190, w: 520, h: 140, style: css(44, 400, COLORS.muted) }, word, old);
      sc.show(chip, 0.8 + i * 0.25);
    });
    [["Attitude", "Is this behavior good or bad, for me?", "habit"], ["Subjective norm", "What do others expect me to do?", "intent"], ["Perceived control", "How easy or hard is it to do?", ""]].forEach(([name, q, cls], i) => {
      card(sc, cls, [140 + i * 560, 340, 520, 300], `${head(name, cls ? `${cls}-t` : "", 46)}<div style="height:10px"></div>${body(q, 38)}`, 5.5 + i * 1.1);
    });
    text(sc, 140, 710, 1640, "Three components of the Theory of Planned Behavior, written in plain language by an LLM.", css(38, 500, COLORS.ink, 1.35), 9.4);
  });

  VIDEO.scene("loop", 29, (sc) => {
    sc.kicker("How TRIPLE works");
    sc.caption("Write a first profile from the user’s past text.", 0.2, 5.6);
    sc.caption("Use it to predict what the user did.", 5.6, 10.4);
    sc.caption("Compare with the truth, and correct the profile.", 10.4, 19.4);
    sc.caption("After five rounds, keep the best version.", 19.4, 24.4);
    sc.caption("No additional training.", 24.4);
    const st = stage(sc, [[0, 960, 600, 1], [11, 960, 600, 1], [12.4, 1240, 610, 1.3], [18.6, 1240, 610, 1.3], [20, 960, 600, 1]]);
    const svg = st.svg();
    node(st, "", [140, 360, 300, 150], "User data", "reviews so far", 0.9);
    node(st, "habit", [700, 360, 340, 150], "Profile", "three TPB components", 2);
    node(st, "", [1440, 360, 340, 150], "Predict", "rating and reason", 6);
    node(st, "", [1440, 700, 340, 150], "Compare", "with the real rating", 10.8);
    node(st, "intent", [700, 700, 340, 150], "Refine", "correct the cause", 13);
    st.arrow(svg, "M448,435 H692", [694, 435, 0], 1.6);
    const legs = ["M1048,435 H1432", "M1610,518 V692", "M1432,775 H1048", "M870,692 V518"];
    const tips = [[1434, 435, 0], [1610, 694, 90], [1046, 775, 180], [870, 514, -90]];
    [5.8, 10.6, 12.8, 14.2].forEach((at, i) => st.arrow(svg, legs[i], tips[i], at, undefined, i > 1 ? BLUE : undefined));
    [0, 1].forEach((n) => legs.forEach((d, i) => traveler(st, svg, d, 15.2 + n * 2.2 + i * 0.55, 15.75 + n * 2.2 + i * 0.55, i > 1 ? BLUE : ORANGE)));
    text(st, 1140, 570, 200, "× 5", { ...css(56, 600), textAlign: "center" }, 15);
    node(st, "habit", [140, 700, 300, 150], "Best profile", "lowest error", 20);
    st.arrow(svg, "M692,775 H448", [446, 775, 180], 19.8);
  });

  VIDEO.scene("update", 13.5, (sc) => {
    sc.kicker("How TRIPLE works");
    sc.caption("New data arrives. Start from the best profile, not from zero.", 0.2);
    const svg = sc.svg();
    [0, 1, 2].forEach((i) => {
      const x = 140 + i * 590;
      const at = 0.9 + i * 2.6;
      card(sc, "", [x, 330, 440, 130], head(`Data, step ${i}`, "", 38) + body("new behavior", 28), at);
      sc.arrow(svg, `M${x + 220},468 V552`, [x + 220, 556, 90], at + 0.4);
      node(sc, "intent", [x, 565, 440, 130], "Refine × 5", "", at + 0.7);
      sc.arrow(svg, `M${x + 220},703 V782`, [x + 220, 786, 90], at + 1.1);
      node(sc, "habit", [x, 795, 440, 120], "Best profile", "", at + 1.4);
      if (i < 2) sc.arrow(svg, `M${x + 448},855 C${x + 530},855 ${x + 500},630 ${x + 580},630`, [x + 584, 630, 0], at + 2, undefined, ORANGE);
    });
  });

  VIDEO.scene("result-refine", 14, (sc) => {
    sc.kicker("Results");
    sc.caption("Every round of refinement brings the error down.", 0.2);
    text(sc, 140, 236, 1640, "Rating prediction (LaMP-3), RMSE by refinement round. Lower is better.", css(32, 400, COLORS.muted), 0.7);
    lines(sc, {
      x: 230, y: 340, w: 1090, h: 520, min: 0, max: 0.8, ticks: [0, 0.2, 0.4, 0.6, 0.8], at: 0.8, xs: ["Start", "1", "2", "3", "4", "5"], dur: 4,
      series: [
        { values: [0.704, 0.561, 0.511, 0.486, 0.475, 0.461], color: "#b5b1a3", label: "Llama-3.2-3B", dots: true, dy: -8 },
        { values: [0.665, 0.525, 0.479, 0.454, 0.43, 0.417], color: "#8b887c", label: "Llama-3.1-8B", dots: true, dy: 8 },
        { values: [0.647, 0.435, 0.37, 0.338, 0.32, 0.286], color: ORANGE, label: "Gemma-3-27B", dots: true, dy: -8 },
        { values: [0.65, 0.41, 0.338, 0.305, 0.274, 0.255], color: BLUE, width: 8, label: "Qwen-2.5-32B", bold: true, dots: true, dy: 10 },
      ],
    });
    text(sc, 140, 940, 1640, "Across the LLMs tested, TRIPLE beat existing profiling methods in every setting.", css(34, 500), 6);
  });

  VIDEO.scene("result-update", 14, (sc) => {
    sc.kicker("Results");
    sc.caption("Building on the last profile beats starting over.", 0.2);
    text(sc, 140, 236, 1640, "Rating prediction (LaMP-3), RMSE by update session, Llama-3.2-3B. Lower is better.", css(32, 400, COLORS.muted), 0.7);
    lines(sc, {
      x: 230, y: 340, w: 1000, h: 520, min: 0.6, max: 0.85, ticks: [0.6, 0.65, 0.7, 0.75, 0.8, 0.85], digits: 2, at: 0.8, xs: ["0", "1", "2", "3", "4"], dur: 3,
      series: [
        { values: [0.785, 0.806, 0.792, 0.793, 0.771], color: "#b5b1a3", label: "Regenerate from scratch", dots: true, dy: -14 },
        { values: [0.785, 0.82, 0.807, 0.768, 0.757], color: "#8b887c", dash: "16 12", label: "Sliding window", dots: true, dy: 18 },
        { values: [0.785, 0.771, 0.709, 0.661, 0.665], color: BLUE, width: 9, label: "TRIPLE update", bold: true, dots: true, at: 4.4 },
      ],
    });
  });

  VIDEO.scene("case", 24, (sc) => {
    sc.kicker("Back to our shopper");
    sc.caption("After the first review, everything looks easy.", 0.2, 6);
    sc.caption("Two returns later, buying feels less certain.", 6, 12.6);
    sc.caption("A leaking boot adds a duty to warn others.", 12.6, 19);
    sc.caption("Love of comfort stays. Confidence in buying falls.", 19);
    const quotes = [["“Very comfortable, and warm.”", 0.8, 6], ["“Had to return two pair …”", 6.2, 12.6], ["“LEAKS HORRIBLY Leaving feet soaked from wet grass!”", 12.8, undefined]];
    quotes.forEach(([q, a, b]) => sc.show(sc.el("card vmid", { x: 140, y: 300, w: 1640, h: 120, style: { padding: "0 40px", ...css(44, 500) } }, q), a, b));
    const cols = [
      ["Attitude", "habit", [["Clearly positive about comfort and warmth", 1.8, 7.4], ["Cautiously optimistic, unhappy with the fit", 7.5, 14], ["Mixed: values comfort, weighs the leak heavily", 14.1]]],
      ["Subjective norm", "intent", [["Feels responsible for warning other buyers", 14.9]]],
      ["Perceived control", "", [["High: buying was fast and easy", 3, 8.6], ["Lower: a good fit is not guaranteed", 8.7, 15.2], ["Reduced: the product failed at its main job", 15.3]]],
    ];
    cols.forEach(([name, cls, states], i) => {
      const box = card(sc, cls, [140 + i * 560, 470, 520, 300], head(name, cls ? `${cls}-t` : "", 40), i === 1 ? 14 : 1.2 + i * 0.4);
      states.forEach(([label, a, b]) => sc.show(sc.el("", { x: 36, y: 110, w: 448, style: css(42, 500, COLORS.ink, 1.3) }, label, box), a, b, 10));
    });
    text(sc, 140, 820, 1640, "Summarized from the profiles TRIPLE generated for user #9157.", css(30, 400, COLORS.muted), 3);
  });

  close({
    line: `A profile that explains the user,<br>and <span class="intent-t">corrects itself</span>.`,
    paper: "Externalizing Social-Cognitive Structures for User Modeling:<br>Toward Theory-Driven Profiling with LLMs. CIKM 2025.",
    url: "taehyungnoh.com/cikm25-triple",
  });
})();
