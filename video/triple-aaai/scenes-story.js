/* Opening: title, the running example, the gap, and dual-process theory. */
(function () {
  "use strict";
  const hl = (word, cls = "") => `<span class="hl ${cls}"><i></i><b>${word}</b></span>`;

  VIDEO.scene("title", 5.5, (sc) => {
    const svg = sc.svg();
    const circle = (parent, fill) => sc.shape(parent, "circle", { cy: 500, r: 210, fill });
    const habit = circle(svg, "#e08a24");
    const intent = circle(svg, "#3b72ee");
    const clip = sc.shape(svg, "clipPath", { id: "lens" });
    const clipCircle = circle(clip, "#000");
    const lens = circle(svg, "#141413");
    lens.setAttribute("clip-path", "url(#lens)");
    sc.custom((t) => {
      const gap = VIDEO.track([[0, 135], [2.4, 85]], t);
      [habit, clipCircle].forEach((c) => c.setAttribute("cx", 1515 - gap));
      [intent, lens].forEach((c) => c.setAttribute("cx", 1515 + gap));
    });
    // Already visible on frame 0, so the first frame also works as a still.
    sc.el("", { x: 140, y: 270, style: { fontSize: "190px", fontWeight: 600, letterSpacing: "-0.015em", lineHeight: 1 } }, "TRIPLE");
    sc.el("", { x: 146, y: 500, w: 980, style: { fontSize: "50px", lineHeight: 1.25, fontWeight: 500, letterSpacing: "-0.015em" } },
      "Theory-Driven Integration of Planned and Habitual Behaviors for LLM-based Personalization");
    sc.el("", { x: 146, y: 740, w: 1100, style: { fontSize: "34px", color: "var(--muted)", lineHeight: 1.5 } },
      "Taehyung Noh, Seungwan Jin, Haein Yeo, Kyungsik Han<br>Hanyang University &nbsp;·&nbsp; AAAI 2026, Oral");
  });

  VIDEO.scene("hook", 18.5, (sc) => {
    sc.kicker("An example");
    sc.caption("One researcher, three past paper titles.", 0.2, 5);
    sc.caption("A pattern shows up: exploring, understanding, extracting.", 5, 9.8);
    sc.caption("Then the same researcher picks a plainer, formal title.", 9.8, 14.8);
    sc.caption("Why did the habit give way?", 14.8);
    const titles = [
      `Inadvertent leaks: ${hl("exploration")} via agent-based dynamic network simulation`,
      `${hl("Understanding")} DDoS cyber-attacks using social media analytics`,
      `Girls Rule, Boys Drool: ${hl("Extracting")} Semantic and Affective Stereotypes from Twitter`,
    ];
    const text = { fontSize: "37px", fontWeight: 500, padding: "0 40px" };
    const group = sc.el("", { x: 0, y: 0, w: 1920, h: 700 });
    sc.key(group, { o: [[14.8, 1], [15.4, 0.4]] });
    titles.forEach((title, i) => {
      sc.show(sc.el("card vmid", { x: 140, y: 310 + i * 130, w: 1640, h: 106, style: text }, `<span>${title}</span>`, group), 0.9 + i * 0.6);
    });
    sc.highlight([...group.querySelectorAll(".hl i")], 5.6);
    const chosen = sc.el("card intent vmid", { x: 140, y: 760, w: 1640, h: 126, style: { ...text, fontSize: "42px" } },
      "<span>On Predicting Geolocation of Tweets using Convolutional Neural Networks</span>");
    sc.show(chosen, 10.4);
  });

  VIDEO.scene("gap", 14.5, (sc) => {
    sc.kicker("The gap");
    sc.caption("LLM-written user profiles describe what people do.", 0.2, 7.2);
    sc.caption("None is built on a theory of why they do it.", 7.2);
    const methods = [
      ["PAG", "A summary of the user’s history", "M0,10 H250 M0,40 H290 M0,70 H210"],
      ["ONCE", "A list of inferred interests", "M0,10 H8 M34,10 H230 M0,40 H8 M34,40 H270 M0,70 H8 M34,70 H190"],
      ["GPG", "A description of the user’s style", "M0,40 C40,-20 70,100 110,40 S180,-20 220,40 S270,80 290,40"],
      ["PURE", "Structured likes and dislikes", "M0,20 H32 M16,4 V36 M64,20 H250 M0,66 H32 M64,66 H210"],
    ];
    methods.forEach(([name, body, glyph], i) => {
      const x = 140 + i * 418;
      const card = sc.el("card", { x, y: 330, w: 386, h: 470, style: { padding: "38px 40px" } },
        `<svg width="300" height="84" style="overflow:visible"><path d="${glyph}" fill="none" stroke="#a9a69a" stroke-width="7" stroke-linecap="round"/></svg>
         <div style="font-size:48px;font-weight:600;margin-top:34px">${name}</div>
         <div style="font-size:34px;line-height:1.3;margin-top:12px;color:var(--muted)">${body}</div>`);
      sc.show(card, 0.9 + i * 0.45);
      const basis = sc.el("small", { x: 40, y: 390, w: 306, style: { fontSize: "30px" } }, `Basis: <span style="color:var(--ink);font-weight:600">empirical</span>`, card);
      sc.show(basis, 7.8 + i * 0.3);
    });
  });

  VIDEO.scene("theory", 17, (sc) => {
    sc.kicker("The theory");
    sc.caption("Dual-process theory separates two drivers of behavior.", 0.2, 6.8);
    sc.caption("Context decides which one leads.", 6.8, 12);
    sc.caption("TRIPLE has an LLM write a profile for each.", 12);
    const panel = (x, cls, name, body, at) => {
      const node = sc.el(`card ${cls}`, { x, y: 290, w: 790, h: 226, style: { padding: "34px 44px" } },
        `<div class="${cls}-t" style="font-size:48px;font-weight:600">${name}</div>
         <div style="font-size:34px;line-height:1.35;margin-top:10px">${body}</div>`);
      sc.show(node, at);
    };
    panel(140, "habit", "Habit", "Automatic. Learned by repeating actions in stable contexts.", 0.9);
    panel(990, "intent", "Intention", "Deliberate. Shaped by attitude, social norms, and perceived control.", 2.6);
    addBalance(sc, {
      cx: 960, cy: 630, half: 400, show: 4.4,
      tilt: (t) => VIDEO.track([[0, 0], [7.4, 0], [8.7, -9], [9.6, -9], [10.9, 9], [12, 9], [13.2, 0]], t),
    });
  });
})();
