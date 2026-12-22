/* My Own Style (CHI LBW 2023). Photos are the paper's own recommendation example; numbers are from the paper page. */
(function () {
  "use strict";
  const { COLORS, css, head, body, text, card, stage, title, close } = window.KIT;
  const BLUE = "#2563eb";
  const ORANGE = "#d9770b";
  const IMG = "../../public/chi23-mos/static/images/rec";
  const photo = (sc, name, x, y, w, h, parent) =>
    sc.el("", { x, y, w, h, style: { borderRadius: "14px", backgroundImage: `url(${IMG}/${name}.jpg)`, backgroundSize: "cover", backgroundPosition: "center top" } }, "", parent);
  const SETS = [["a", "Algorithm 1", "Image features", "Most similar"], ["b", "Algorithm 2", "Fashion elements", "In between"], ["c", "Algorithm 3", "Random", "Most diverse"]];

  title({
    name: "My Own Style",
    size: 150,
    sub: "User Perception and Experience Differences in Recommendation Results by Domain Expertise: The Case of Fashion Domains",
    by: "Taehyung Noh, Haein Yeo, Myungjin Kim, Kyungsik Han<br>Hanyang University &nbsp;·&nbsp; CHI 2023, Late-Breaking Work",
    art(sc) {
      [["c9", 1330, 330], ["b3", 1450, 270], ["a2", 1570, 330]].forEach(([name, x, y], i) => {
        const el = photo(sc, name, x, y, 250, 373);
        el.style.border = "8px solid #faf9f5";
        sc.key(el, { x: [[0, (1 - i) * 60], [2.2, 0]] });
      });
    },
  });

  VIDEO.scene("question", 13.5, (sc) => {
    sc.kicker("The question");
    sc.caption("Recommenders usually give everyone the same mix.", 0.2, 6.2);
    sc.caption("Should an expert and a newcomer see the same results?", 6.2);
    [["The expert", "Knows the details. Can tell two similar cuts apart.", 140, "intent", 1], ["The newcomer", "Still exploring. May not know what to search for.", 990, "habit", 2.2]].forEach(([name, detail, x, cls, at]) => {
      card(sc, cls, [x, 320, 790, 260], `${head(name, `${cls}-t`, 52)}<div style="height:8px"></div>${body(detail, 38)}`, at);
    });
    const row = sc.el("", { x: 0, y: 0, w: 1920, h: 1080 });
    [["a1", "b4", "c5", "a4", "b7"], ["a1", "b4", "c5", "a4", "b7"]].forEach((names, side) => {
      names.forEach((name, i) => sc.show(photo(sc, name, 140 + side * 850 + i * 161, 640, 146, 218, row), 3.4 + i * 0.12));
    });
    text(sc, 140, 890, 1640, "Illustration", css(28, 400, COLORS.muted), 3.8);
  });

  VIDEO.scene("system", 25, (sc) => {
    sc.kicker("The system");
    sc.caption("Pick one outfit in My Own Style.", 0.2, 4.6);
    sc.caption("Three algorithms answer, side by side.", 4.6, 10.6);
    sc.caption("Image features find close matches.", 10.6, 15);
    sc.caption("Fashion elements balance similar and different.", 15, 19.4);
    sc.caption("Random picks bring the most variety.", 19.4);
    const group = SETS.map(([key, name, how, what], g) => {
      const x = 660 + g * 390;
      const at = 5 + g * 0.7;
      const layer = sc.el("", { x: 0, y: 0, w: 1920, h: 1080 });
      const focus = 10.8 + g * 4.4;
      const before = g === 0 ? [[10.6, 1]] : [[10.6, 1], [11.2, 0.25], [focus, 0.25], [focus + 0.6, 1]];
      const after = g === 2 ? [] : [[focus + 4.2, 1], [focus + 4.8, 0.25]];
      sc.key(layer, { o: [...before, ...after] });
      sc.show(sc.el("", { x, y: 275, w: 350, style: css(36, 600) }, name, layer), at);
      Array.from({ length: 6 }, (_, i) => i).forEach((i) => {
        sc.show(photo(sc, `${key}${i + 1}`, x + (i % 2) * 178, 335 + Math.floor(i / 2) * 178, 166, 166, layer), at + 0.3 + i * 0.1);
      });
      sc.show(sc.el("", { x, y: 880, w: 360, style: css(34, 500) }, `${how}<br><span style="color:var(--muted);font-weight:400">${what}</span>`, layer), focus);
      return layer;
    });
    const pick = photo(sc, "selected", 140, 335, 440, 522);
    sc.key(pick, { o: [[0.6, 0], [1.2, 1]], s: [[0.6, 1.04], [2.4, 1]] });
    text(sc, 140, 275, 440, "Selected outfit", css(36, 600), 1);
    void group;
  });

  VIDEO.scene("data", 9.5, (sc) => {
    sc.kicker("The system");
    sc.caption("It draws on almost 700,000 fashion images.", 0.2);
    text(sc, 140, 300, 1640, "699,613", { ...css(220, 600, COLORS.ink, 1), letterSpacing: "-0.04em" }, 0.8);
    const total = 699613;
    let x = 140;
    [["Runway, 2010–2022", 401825, BLUE], ["Street photographs", 249255, ORANGE], ["Public fashion", 48533, "#8b887c"]].forEach(([label, n, color], i) => {
      const w = (n / total) * 1640;
      const seg = sc.el("", { x, y: 620, w: w - 8, h: 100, style: { background: color, borderRadius: "10px", transformOrigin: "left center" } });
      sc.key(seg, { sx: [[2 + i * 0.7, 0], [2.8 + i * 0.7, 1]] });
      const last = i === 2;
      text(sc, last ? 1360 : x, 745, 420, `<b style="font-weight:600">${n.toLocaleString("en-US")}</b><br><span style="color:var(--muted)">${label}</span>`, { ...css(34, 400, COLORS.ink, 1.35), textAlign: last ? "right" : "left" }, 2.4 + i * 0.7);
      x += w;
    });
  });

  VIDEO.scene("study", 19, (sc) => {
    sc.kicker("The study");
    sc.caption("166 visitors at a design festival tried it.", 0.2, 6);
    sc.caption("Their own ratings split them into two groups.", 6, 12);
    sc.caption("Each picked the most similar, most diverse, and favorite set.", 12);
    const move = 6.6;
    Array.from({ length: 166 }, (_, i) => i).forEach((i) => {
      const high = i < 100;
      const from = [148 + (i % 34) * 48, 350 + Math.floor(i / 34) * 48];
      const n = high ? i : i - 100;
      const cols = high ? 17 : 11;
      const to = [(high ? 148 : 1100) + (n % cols) * 46, 400 + Math.floor(n / cols) * 46];
      const t = move + (i % 12) * 0.05;
      const dot = (color) => sc.el("", { x: 0, y: 0, w: 32, h: 32, style: { borderRadius: "50%", background: color } });
      const pos = { x: [[t, from[0]], [t + 1.4, to[0]]], y: [[t, from[1]], [t + 1.4, to[1]]] };
      sc.key(dot("#b9b5a7"), { ...pos, o: [[0.7 + i * 0.008, 0], [1.1 + i * 0.008, 1]] });
      sc.key(dot(high ? BLUE : ORANGE), { ...pos, o: [[t + 0.6, 0], [t + 1.4, 1]] });
    });
    text(sc, 140, 640, 1640, "35 fashion experts, 59 designers, 72 members of the public", css(40, 500), 2, 6.4);
    text(sc, 148, 320, 700, "High fashion knowledge: 100", css(40, 600, "var(--intent-ink)"), 8);
    text(sc, 1100, 320, 700, "Low fashion knowledge: 66", css(40, 600, "var(--habit-ink)"), 8.3);
    [["Which is most similar?", 12.4], ["Which is most diverse?", 13.4], ["Which do you prefer?", 14.4]].forEach(([q, at], i) => {
      sc.show(sc.el("card center", { x: 140 + i * 560, y: 760, w: 520, h: 130, style: css(40, 500) }, q), at);
    });
  });

  VIDEO.scene("result-similar", 13.5, (sc) => {
    sc.kicker("Results");
    sc.caption("Experts recognize similarity better.", 0.2, 7.4);
    sc.caption("Diversity is easy for everyone to spot.", 7.4);
    text(sc, 140, 236, 1640, "Share who correctly picked Algorithm 1 as the most similar set", css(32, 400, COLORS.muted), 0.7);
    [["High knowledge", 78, BLUE, 1.2], ["Low knowledge", 64, ORANGE, 2]].forEach(([label, value, color, at], i) => {
      window.KIT.bar(sc, { y: 340 + i * 190, h: 140, label, value, max: 100, left: 520, width: 1260, color, at, bold: true, digits: 0, suffix: "%", size: 42 });
    });
    text(sc, 140, 780, 1640, "For the most diverse set, the two groups did not differ significantly.", css(42, 500), 7.9);
  });

  VIDEO.scene("result-prefer", 16, (sc) => {
    sc.kicker("Results");
    sc.caption("Experts mostly prefer similar results.", 0.2, 6.2);
    sc.caption("Newcomers lean, slightly, toward diverse ones.", 6.2);
    text(sc, 140, 236, 1640, "Favorite set", css(32, 400, COLORS.muted), 0.7);
    [["High knowledge", 71, 1.2], ["Low knowledge", 48, 6.6]].forEach(([label, similar, at], i) => {
      const y = 330 + i * 270;
      const w = 1640 * (similar / 100);
      text(sc, 140, y, 800, label, css(42, 600), at);
      const block = (x, bw, color, words, start, ink = "#fff") => {
        const el = sc.el("", { x, y: y + 66, w: bw, h: 130, style: { background: color, borderRadius: "12px", transformOrigin: "left center" } });
        sc.key(el, { sx: [[start, 0], [start + 1, 1]] });
        sc.show(sc.el("vmid", { x: x + 36, y: y + 66, w: bw - 40, h: 130, style: css(44, 600, ink) }, words), start + 0.7, undefined, 0);
      };
      block(140, w - 6, BLUE, `${similar}% similar`, at + 0.3);
      block(140 + w + 6, 1640 - w - 6, ORANGE, `${100 - similar}% diverse`, at + 1.1);
    });
    text(sc, 140, 890, 1640, "Similar: Algorithm 1. Diverse: Algorithm 2 or 3.", css(30, 400, COLORS.muted), 2.6);
  });

  VIDEO.scene("design", 14, (sc) => {
    sc.kicker("What it means");
    sc.caption("Tune the mix of similar and diverse to the person.", 0.2);
    [["For experts", "Precision and visual coherence", "intent", BLUE, 330, 0.28, 1], ["For newcomers", "Variety and room to explore", "habit", ORANGE, 630, 0.68, 3.4]].forEach(([name, detail, cls, color, y, to, at]) => {
      text(sc, 140, y, 700, name, css(48, 600, `var(--${cls}-ink)`), at);
      text(sc, 140, y + 66, 700, detail, css(36, 400, COLORS.muted), at + 0.2);
      const rail = sc.el("", { x: 860, y: y + 56, w: 920, h: 14, style: { background: "#e0ddd0", borderRadius: "7px" } });
      sc.show(rail, at + 0.4, undefined, 0);
      const knob = sc.el("", { x: 860 - 32, y: y + 31, w: 64, h: 64, style: { background: color, borderRadius: "50%", border: "8px solid #faf9f5" } });
      sc.key(knob, { o: [[at + 0.4, 0], [at + 1, 1]], x: [[at + 1.2, 460], [at + 2.8, 920 * to]] });
      text(sc, 860, y + 112, 300, "Similar", css(32, 400, COLORS.muted), at + 0.5);
      sc.show(sc.el("", { x: 1480, y: y + 112, w: 300, style: { ...css(32, 400, COLORS.muted), textAlign: "right" } }, "Diverse"), at + 0.5);
    });
    text(sc, 140, 900, 1640, "A design suggestion from the study. Slider positions are illustrative.", css(28, 400, COLORS.muted), 5);
  });

  close({
    line: `One mix does not fit all.<br>Match it to <span class="intent-t">what people know</span>.`,
    paper: "A Study on User Perception and Experience Differences in Recommendation<br>Results by Domain Expertise: The Case of Fashion Domains. CHI EA 2023.",
    url: "taehyungnoh.com/chi23-mos",
  });
})();
