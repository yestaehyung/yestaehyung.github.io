/* PALETTE (CIKM 2026). The dialogue is the example in Figure 1; numbers are from the results table. */
(function () {
  "use strict";
  const { COLORS, css, head, body, mark, text, card, node, bubble, bar, stage, title, close } = window.KIT;
  const BLUE = "#2563eb";
  // [model, dialogue UA, dialogue RA, new-context RA, drop]
  const MODELS = [
    ["Llama-3.1-8B", 32.7, 51.4, 26.3, 25.1], ["Llama-3.3-70B", 28.5, 45.0, 26.5, 18.5], ["GLM-4-32B", 30.5, 42.4, 26.2, 16.2],
    ["Gpt-oss-20B", 41.6, 69.9, 53.8, 16.1], ["Gpt-4o-mini", 34.7, 46.7, 32.7, 14.0], ["Gemma-3-27B", 48.6, 66.1, 54.4, 11.7],
    ["DeepSeek-V3.1", 48.9, 62.1, 59.2, 2.9],
  ];

  title({
    name: "PALETTE",
    sub: "From Preferences to Values: Evaluating Latent User Understanding and Transfer in LLMs",
    by: "Taehyung Noh, Haein Yeo, Beejin Son, Kyungsik Han<br>Hanyang University &nbsp;·&nbsp; CIKM 2026",
    art(sc) {
      const tones = ["#d9770b", "#e39a45", "#edbd82", "#c9c6ba", "#a9b8d8", "#7fa0ea", "#2563eb", "#1d4fc4", "#5e5d59", "#141413"];
      tones.forEach((color, i) => {
        const a = (i / 10) * Math.PI * 2 - Math.PI / 2;
        const dot = sc.el("", { x: 1500 + 220 * Math.cos(a) - 58, y: 480 + 220 * Math.sin(a) - 58, w: 116, h: 116, style: { borderRadius: "50%", background: color } });
        sc.key(dot, { s: [[0, 0.8], [0.6 + i * 0.12, 0.8], [1.3 + i * 0.12, 1]] });
      });
    },
  });

  VIDEO.scene("hook", 21, (sc) => {
    sc.kicker("An example");
    sc.caption("A user asks an assistant for a thank-you email.", 0.2, 5.4);
    sc.caption("Then asks for something warmer.", 5.4, 10.6);
    sc.caption("The preference: personally gratifying, not merely dutiful.", 10.6, 15.6);
    sc.caption("The value underneath: personal pleasure and enjoyment.", 15.6);
    const st = stage(sc, [[0, 0, 0, 1]]);
    bubble(st, "user", [140, 300, 860], "Help me draft a thank-you email to my team.", 0.9);
    bubble(st, "ai", [240, 415, 960], "Of course. Here’s a thank-you note celebrating …", 2.4);
    const cue = bubble(st, "user", [140, 530, 960], `Make it feel ${mark("more personal and warm")} – a ${mark("specific moment")}, not just metrics.`, 5.8);
    sc.highlight([...cue.querySelectorAll(".hl i")], 8);
    bubble(st, "ai", [240, 696, 960], "Absolutely. I’ll highlight a meaningful moment and make the message more heartfelt and celebratory.", 7);
    card(st, "", [1240, 300, 540, 190], head("What we see") + body("Words and small corrections", 32), 8.6);
    card(st, "habit", [1240, 520, 540, 190], head("Preference", "habit-t") + body("Prefers what feels gratifying and pleasant", 32), 11);
    card(st, "intent", [1240, 740, 540, 190], head("Value: hedonism", "intent-t") + body("Personal pleasure and enjoyment", 32), 16);
  });

  VIDEO.scene("transfer", 18.5, (sc) => {
    sc.kicker("An example");
    sc.caption("Later, the same user asks about something unrelated.", 0.2, 6.6);
    sc.caption("Nothing here mentions email, warmth, or tone.", 6.6, 11.4);
    sc.caption("But the value still points to an answer.", 11.4);
    bubble(sc, "user", [140, 310, 1180], "Choosing between two weekend getaways: a quiet cabin by a lake vs a guided historical group tour. Both fit my schedule and budget.", 0.9);
    card(sc, "intent", [1400, 310, 380, 180], head("Hedonism", "intent-t") + body("inferred earlier", 30), 11.8);
    const reply = bubble(sc, "ai", [600, 590, 1180], `Go with the quiet cabin. It’s the option that’s simply ${mark("more relaxing and pleasurable", "blue")} for you, with no agenda.`, 12.8);
    sc.highlight([...reply.querySelectorAll(".hl i")], 14.6);
    sc.arrow(sc.svg(), "M1590,500 V578", [1590, 582, 90], 12.3, undefined, BLUE);
  });

  VIDEO.scene("idea", 11, (sc) => {
    sc.kicker("The idea");
    sc.caption("A preference belongs to one setting. A value travels.", 0.2);
    card(sc, "habit", [140, 330, 790, 260], head("Preference", "habit-t", 52) + body("Situational. Tied to the words and the topic where it appeared.", 38), 1);
    card(sc, "intent", [990, 330, 790, 260], head("Value", "intent-t", 52) + body("Trans-situational. The reason behind the preference, in any topic.", 38), 2.4);
    text(sc, 140, 670, 1640, "Can a language model infer the value, then carry it into a new context?", css(42, 500, COLORS.ink, 1.35), 4.8);
  });

  VIDEO.scene("scale", 13.5, (sc) => {
    sc.kicker("The benchmark");
    sc.caption("Grounded in Schwartz’s ten basic human values.", 0.2);
    [["400", "personas"], ["× 3", "values each"], ["1,200", "scenarios"], ["× 7", "language models"]].forEach(([big, small], i) => {
      const x = 140 + i * 420;
      text(sc, x, 340, 400, big, { ...css(120, 600, COLORS.ink, 1), letterSpacing: "-0.03em" }, 1 + i * 1.1);
      text(sc, x + 4, 480, 400, small, css(38, 400, COLORS.muted), 1.2 + i * 1.1);
    });
    text(sc, 140, 640, 1640, "25,200", { ...css(210, 600, BLUE, 1), letterSpacing: "-0.04em" }, 6);
    text(sc, 900, 745, 900, "dialogues, 3,600 per model", css(46, 500), 6.4);
  });

  VIDEO.scene("tasks", 20, (sc) => {
    sc.kicker("The two tasks");
    sc.caption("First, talk with the user and infer what drives them.", 0.2, 7);
    sc.caption("Then answer once in a new, unrelated context.", 7, 12.6);
    sc.caption("Score the understanding and the reply separately.", 12.6);
    const svg = sc.svg();
    node(sc, "", [140, 340, 440, 170], "Original setting", "preference shown only by cues", 0.9);
    node(sc, "habit", [690, 340, 480, 170], "Task 1: Dialogue", "reply + hidden guess", 2);
    node(sc, "", [140, 680, 440, 170], "New context", "different topic, different words", 7.4);
    node(sc, "intent", [690, 680, 480, 170], "Task 2: New context", "one reply + updated guess", 8.4);
    sc.arrow(svg, "M590,425 H680", [682, 425, 0], 1.8);
    sc.arrow(svg, "M590,765 H680", [682, 765, 0], 8.2);
    sc.arrow(svg, "M930,520 V670", [930, 672, 90], 9.6, undefined, BLUE);
    text(sc, 955, 570, 330, "dialogue history", css(30, 400, COLORS.muted), 10);
    sc.arrow(svg, "M1180,425 C1250,425 1230,510 1300,510", [1304, 510, 0], 13);
    sc.arrow(svg, "M1180,765 C1250,765 1230,680 1300,680", [1304, 680, 0], 13);
    card(sc, "", [1320, 400, 460, 180], head("Understanding") + body("Is the hidden guess right?"), 13.2);
    card(sc, "", [1320, 610, 460, 180], head("Appropriateness") + body("Does the reply suit the user?"), 14);
  });

  VIDEO.scene("gap", 16, (sc) => {
    sc.kicker("Results");
    sc.caption("All seven models sound right more often than they are right.", 0.2);
    const sw = (c) => `<span style="display:inline-block;width:26px;height:26px;border-radius:50%;background:${c};margin-right:14px;vertical-align:-3px"></span>`;
    text(sc, 140, 236, 1640, `Dialogue task, % &nbsp;&nbsp;&nbsp; ${sw("#d9770b")}Understanding &nbsp;&nbsp;&nbsp; ${sw(BLUE)}Appropriateness`, css(32, 400, COLORS.muted), 0.7);
    const svg = sc.svg();
    const px = (v) => 520 + ((v - 20) / 60) * 1200;
    [20, 40, 60, 80].forEach((v) => {
      const line = sc.shape(svg, "line", { x1: px(v), x2: px(v), y1: 330, y2: 900, stroke: "#e0ddd0", "stroke-width": 2 });
      sc.key(line, { o: [[0.8, 0], [1.4, 1]] });
      text(sc, px(v) - 40, 915, 80, `${v}`, { ...css(28, 400, COLORS.muted), textAlign: "center" }, 0.8);
    });
    MODELS.forEach(([name, ua, ra], i) => {
      const y = 370 + i * 80;
      const at = 1.4 + i * 0.35;
      text(sc, 140, y - 24, 360, name, css(36, 400), at);
      const link = sc.shape(svg, "line", { y1: y, y2: y, x1: px(ua), stroke: "#cfccc0", "stroke-width": 8 });
      const u = sc.shape(svg, "circle", { cx: px(ua), cy: y, r: 16, fill: "#d9770b" });
      const r = sc.shape(svg, "circle", { cy: y, r: 16, fill: BLUE });
      [link, u, r].forEach((n) => sc.key(n, { o: [[at, 0], [at + 0.4, 1]] }));
      sc.custom((t) => {
        const x = px(ua) + (px(ra) - px(ua)) * VIDEO.ramp(t, at + 1.6, at + 2.8);
        r.setAttribute("cx", x);
        link.setAttribute("x2", x);
      });
    });
  });

  VIDEO.scene("drop", 15.5, (sc) => {
    sc.kicker("Results");
    sc.caption("Change the context, and appropriateness falls for all seven.", 0.2);
    text(sc, 140, 236, 1640, "Drop in response appropriateness, dialogue to new context, percentage points", css(32, 400, COLORS.muted), 0.7);
    MODELS.forEach(([label, , , , value], i) => {
      const edge = i === 0 || i === 6;
      bar(sc, { y: 330 + i * 80, h: 56, label, value, max: 25.1, left: 520, width: 1080, color: i === 0 ? "var(--habit)" : i === 6 ? BLUE : COLORS.bar, at: 1.2 + i * 0.4, bold: edge, digits: 1, prefix: "−" });
    });
    text(sc, 140, 915, 1640, "DeepSeek-V3.1 held up best, and also inferred values best in both tasks.", css(34, 500), 6.4);
  });

  close({
    line: `Matching a <span class="habit-t">preference</span> is not<br>understanding the <span class="intent-t">value</span>.`,
    paper: "From Preferences to Values: Evaluating Latent User Understanding<br>and Transfer in LLMs. CIKM 2026.",
    url: "taehyungnoh.com/cikm26-palette",
  });
})();
