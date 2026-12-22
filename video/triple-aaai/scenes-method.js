/* How TRIPLE works: two profiles, the rationale that joins them, and prediction. */
(function () {
  "use strict";
  const HABIT = "#d9770b";
  const INTENT = "#2563eb";

  VIDEO.scene("habitual", 14.5, (sc) => {
    sc.kicker("1. Habitual profile");
    sc.caption("Read the recent window all at once to find habits.", 0.2, 8.2);
    sc.caption("As the window moves on, outdated patterns drop out.", 8.2);
    const slide = [[8.8, 0], [10.4, 205]];
    const lines = `<div style="height:8px;border-radius:4px;background:var(--bar);margin-top:12px"></div>`;
    Array.from({ length: 8 }, (_, i) => i).forEach((i) => {
      const card = sc.el("card", { x: 140 + i * 205, y: 340, w: 175, h: 150, style: { padding: "24px 24px" } },
        `<div style="font-size:32px;font-weight:600">h<sub style="font-size:.65em">${i + 1}</sub></div>${lines}${lines}`);
      const active = i < 6 ? 1 : 0.35;
      const shifted = i === 0 ? 0.25 : i < 7 ? 1 : 0.35;
      sc.key(card, { o: [[0.5 + i * 0.08, 0], [1.1 + i * 0.08, active], [8.8, active], [10.2, shifted]] });
    });
    const win = sc.el("", { x: 122, y: 322, w: 1236, h: 186, style: { border: `5px solid ${HABIT}`, borderRadius: "28px" } });
    sc.key(win, { o: [[1.9, 0], [2.5, 1]], x: slide });
    const note = sc.el("habit-t label", { x: 128, y: 276 }, "Window: the k most recent behaviors");
    sc.key(note, { o: [[1.9, 0], [2.5, 1]], x: slide });
    const svg = sc.svg();
    const funnel = sc.shape(svg, "g", {});
    sc.key(funnel, { x: slide });
    Array.from({ length: 6 }, (_, i) => 227 + i * 205).forEach((x) => {
      const path = sc.shape(funnel, "path", { d: `M${x},514 C${x},585 740,555 740,634`, class: "edge", pathLength: 1, "stroke-dasharray": 1 });
      path.style.stroke = HABIT;
      sc.key(path, { draw: [[3, 0], [4, 1]] });
    });
    const profile = sc.el("card habit", { x: 140, y: 640, w: 1640, h: 236, style: { padding: "36px 48px" } },
      `<div class="label habit-t">Generated for our researcher</div>
       <div style="font-size:40px;line-height:1.4;margin-top:14px">“The author’s habitual title patterns include using action verbs like ‘Exploring’, ‘Understanding’, and ‘Extracting’ to describe the research process …”</div>`);
    sc.show(profile, 4);
  });

  function profileCard(sc, { x, cls, heading, rows, a, b, rowAt }) {
    const card = sc.el(`card ${cls}`, { x, y: 450, w: 740, h: 500, style: { padding: "30px 40px" } }, `<div class="label intent-t">${heading}</div>`);
    sc.show(card, a, b);
    ["Attitude", "Subjective norm", "Perceived control"].forEach((name, i) => {
      rows.forEach(({ text, from, to }) => {
        const row = sc.el("", { x: 40, y: 88 + i * 134, w: 660 }, `<div style="font-size:28px;color:var(--muted)">${name}</div>
          <div style="font-size:33px;line-height:1.25;font-weight:500;margin-top:2px">${text[i]}</div>`, card);
        sc.show(row, from + i * rowAt, to, 8);
      });
    });
  }

  VIDEO.scene("intentional", 22, (sc) => {
    sc.kicker("2. Intentional profile");
    sc.caption("For each behavior, infer the reasons behind it.", 0.2, 5.6);
    sc.caption("Then merge them into a long-term profile.", 5.6, 10.6);
    sc.caption("A playful title brings unusual reasons.", 10.6, 16);
    sc.caption("The long-term profile bends, but keeps its norms.", 16);
    const title = (text, a, b) => sc.show(sc.el("card vmid", { x: 140, y: 290, w: 1640, h: 110, style: { padding: "0 40px", fontSize: "38px", fontWeight: 500 } }, text), a, b);
    title("Understanding DDoS cyber-attacks using social media analytics", 0.7, 10.6);
    title("Girls Rule, Boys Drool: Extracting Semantic and Affective Stereotypes from Twitter", 10.8);
    profileCard(sc, {
      x: 140, cls: "", heading: "This behavior", a: 1.3, rowAt: 0.5,
      rows: [
        { from: 1.8, to: 10.6, text: ["Likes using analytics to understand complex phenomena", "Keeps a formal, objective tone", "Confident in this topic"] },
        { from: 11.4, text: ["Drawn, for now, to a provocative, attention-grabbing hook", "Briefly deviates from academic norms", "Confident in using informal language"] },
      ],
    });
    profileCard(sc, {
      x: 1040, cls: "intent", heading: "Long-term profile", a: 6, rowAt: 0.4,
      rows: [
        { from: 6.6, to: 16.6, text: ["Values titles that show innovative methods", "Strongly adheres to formal conventions", "Confident in this area"] },
        { from: 16.7, text: ["Primarily values accuracy, with an occasional creative hook", "Generally formal, with rare exceptions", "Confident in formal and stylized titles"] },
      ],
    });
    const svg = sc.svg();
    sc.arrow(svg, "M900,700 H1018", [1020, 700, 0], 5.8, 10.6, INTENT);
    sc.arrow(svg, "M900,700 H1018", [1020, 700, 0], 16.1, undefined, INTENT);
  });

  VIDEO.scene("rationale", 24.5, (sc) => {
    const TURN = 14.4;
    sc.kicker("3. Behavioral rationale");
    sc.caption("Explain each behavior by weighing the two profiles.", 0.2, TURN);
    sc.caption("So, why did the habit give way?", TURN);
    const steps = [
      ["Predict from habit", "What would this person do on autopilot?"],
      ["Review against intention", "Where do the two profiles agree or conflict?"],
      ["Check consistency", "From a full match to a complete mismatch?"],
      ["Explain the behavior", "Which intention, if any, overrode the habit?"],
    ];
    const stage = sc.el("", { x: 0, y: 0, w: 1920, h: 1080 });
    sc.key(stage, { o: [[TURN - 0.45, 1], [TURN, 0]] });
    steps.forEach(([name, body], i) => {
      const at = 1 + i * 2.9;
      const y = 300 + i * 160;
      const row = sc.el("", { x: 140, y, w: 860 }, `<div class="center" style="position:absolute;width:64px;height:64px;border-radius:50%;background:var(--ink);color:var(--bg);font-size:32px;font-weight:600">${i + 1}</div>
        <div style="margin-left:96px"><div style="font-size:42px;font-weight:600;line-height:64px">${name}</div><div style="font-size:32px;line-height:1.3;color:var(--muted)">${body}</div></div>`, stage);
      sc.show(row, at);
    });
    const holder = sc.el("", { x: 0, y: 0, w: 1920, h: 1080 }, "", stage);
    addBalance({ ...sc, svg: () => holder.appendChild(sc.svg()) }, {
      cx: 1420, cy: 440, half: 240, show: 0.8,
      tilt: (t) => VIDEO.track([[0, 0], [1.6, 0], [2.6, -11], [4.4, -11], [5.8, 3], [7.2, -3], [8.6, 0], [10, 0], [11.4, 11]], t),
    });

    sc.show(sc.el("card intent vmid", { x: 140, y: 310, w: 1640, h: 126, style: { fontSize: "42px", fontWeight: 500, padding: "0 40px" } },
      "On Predicting Geolocation of Tweets using Convolutional Neural Networks"), TURN + 0.5);
    const quote = sc.el("", { x: 140, y: 520, w: 1560, style: { fontSize: "58px", lineHeight: 1.38, fontWeight: 500, letterSpacing: "-0.015em" } },
      `“The TPB factors <span class="hl blue"><i></i><b>overrode the habitual response</b></span> to create a title that meets established academic standards and expectations.”`);
    sc.show(quote, TURN + 1.6);
    sc.highlight([...quote.querySelectorAll(".hl i")], TURN + 3.4);
    sc.show(sc.el("small", { x: 140, y: 820, w: 1640, style: { fontSize: "32px" } },
      "From TRIPLE’s rationale. TPB: Theory of Planned Behavior (attitude, subjective norm, perceived control)."), TURN + 2.6);
  });

  VIDEO.scene("prediction", 14.5, (sc) => {
    sc.kicker("4. Personalized prediction");
    sc.caption("A new query arrives. TRIPLE adds what it knows.", 0.2, 7.6);
    sc.caption("The LLM predicts and explains, with no fine-tuning.", 7.6);
    const box = (cls, x, y, w, h, html, at) => sc.show(sc.el(`card ${cls}`, { x, y, w, h, style: { padding: "28px 36px" } }, html), at);
    const head = (text, cls = "") => `<div class="${cls}" style="font-size:38px;font-weight:600">${text}</div>`;
    const body = (text) => `<div style="font-size:30px;line-height:1.35;color:var(--muted);margin-top:6px">${text}</div>`;
    box("", 140, 300, 740, 160, head("New query") + body("“Generate a title for the following abstract”"), 0.9);
    box("habit", 140, 500, 355, 160, head("Habitual", "habit-t") + body("profile"), 2.4);
    box("intent", 525, 500, 355, 160, head("Intentional", "intent-t") + body("profile"), 2.8);
    box("", 140, 700, 740, 200, head("Most similar past behavior") + body("Retrieved with its rationale, as an example of how this user weighed habit and intention"), 4.4);
    const llm = sc.el("center", { x: 1040, y: 520, w: 220, h: 160, style: { background: "var(--ink)", color: "var(--bg)", borderRadius: "24px", fontSize: "50px", fontWeight: 600 } }, "LLM");
    sc.show(llm, 6);
    const svg = sc.svg();
    sc.arrow(svg, "M890,380 C980,380 950,570 1026,570", [1030, 570, 0], 6.4);
    sc.arrow(svg, "M890,600 H1026", [1030, 600, 0], 6.4);
    sc.arrow(svg, "M890,800 C980,800 950,630 1026,630", [1030, 630, 0], 6.4);
    sc.arrow(svg, "M1270,580 C1340,580 1310,455 1386,455", [1390, 455, 0], 8);
    sc.arrow(svg, "M1270,620 C1340,620 1310,745 1386,745", [1390, 745, 0], 8);
    box("", 1400, 380, 380, 150, head("Prediction") + body("The predicted title"), 8.6);
    box("", 1400, 670, 380, 150, head("Rationale") + body("The reason behind it"), 9.1);
  });
})();
