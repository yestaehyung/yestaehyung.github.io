/* Fashion-FINE (ECCV 2024). Photos are crops of Figures 3 and 4; numbers are from Tables 2, 3 and 5. */
(function () {
  "use strict";
  const { COLORS, css, head, body, mark, text, card, node, stage, title, close } = window.KIT;
  const BLUE = "#2563eb";
  const ORANGE = "#d9770b";
  const IMG = "../../public/eccv24-fashion-fine/static/images";
  const photo = (sc, name, x, y, w, h, parent) =>
    sc.el("", { x, y, w, h, style: { borderRadius: "12px", background: `#fff url(${IMG}/${name}.jpg) center top / cover`, border: "2px solid #e6e3d8" } }, "", parent);
  const outline = (sc, x, y, w, h, at, parent) => {
    const ring = sc.el("", { x: x - 8, y: y - 8, w: w + 16, h: h + 16, style: { borderRadius: "18px", border: `8px solid ${BLUE}` } }, "", parent);
    sc.key(ring, { o: [[at, 0], [at + 0.5, 1]], s: [[at, 1.06], [at + 0.5, 1]] });
  };
  const sw = (c) => `<span style="display:inline-block;width:26px;height:26px;border-radius:6px;background:${c};margin-right:14px;vertical-align:-3px"></span>`;

  // Ten ranked results. hits: ranks to outline at time hitAt.
  function ranking(sc, row, y, h, at, hits, hitAt) {
    const w = Math.round(h * 0.361);
    const gap = (1640 - w * 10) / 9;
    Array.from({ length: 10 }, (_, i) => i).forEach((i) => {
      const x = 140 + i * (w + gap);
      sc.show(photo(sc, `jacket/${row}${i + 1}`, x, y, w, h), at + i * 0.1);
      if (hits.includes(i + 1)) outline(sc, x, y, w, h, hitAt + i * 0.12);
    });
    return (rank) => 140 + (rank - 1) * (w + gap) + w / 2;
  }

  title({
    name: "Fashion-FINE",
    size: 160,
    sub: "Integration of Global and Local Representations for Fine-grained Cross-modal Alignment",
    by: "Seungwan Jin, Hoyoung Choi, Taehyung Noh, Kyungsik Han<br>Hanyang University &nbsp;·&nbsp; ECCV 2024",
    art(sc) {
      const lit = { 5: BLUE, 6: BLUE, 10: ORANGE, 13: BLUE };
      Array.from({ length: 16 }, (_, i) => i).forEach((i) => {
        const box = { x: 1290 + (i % 4) * 116, y: 260 + Math.floor(i / 4) * 116, w: 102, h: 102 };
        sc.el("", { ...box, style: { borderRadius: "20px", background: "#dcd9cd" } });
        if (!lit[i]) return;
        sc.key(sc.el("", { ...box, style: { borderRadius: "20px", background: lit[i] } }), { o: [[0.8 + i * 0.12, 0], [1.6 + i * 0.12, 1]] });
      });
    },
  });

  VIDEO.scene("hook", 21, (sc) => {
    sc.kicker("An example");
    sc.caption("A shopper describes one specific jacket.", 0.2, 6);
    sc.caption("The top results match the plaid, the collar, the cuffs.", 6, 13);
    sc.caption("The right jacket shows up in 10th place.", 13);
    const q = card(sc, "", [140, 270, 1640, 210], `<div style="font-size:36px;line-height:1.42">“Long sleeve ${mark("plaid jacket")} in black and grey. ${mark("Spread collar")}. Epaulet shoulders. Button closure at front. Seam pockets at sides. ${mark("Single-button barrel cuffs")}. Adjustable belt at waist. Signature white diagonal stripes printed at back.”</div>`, 0.8);
    sc.highlight([...q.querySelectorAll(".hl i")], 8);
    const cx = ranking(sc, "base", 520, 390, 4, [10], 13.6);
    sc.show(sc.el("", { x: cx(1) - 90, y: 928, w: 180, style: { ...css(32, 500), textAlign: "center" } }, "1st"), 4.4);
    sc.show(sc.el("", { x: cx(10) - 90, y: 928, w: 180, style: { ...css(32, 600, "var(--intent-ink)"), textAlign: "center" } }, "10th"), 13.8);
    text(sc, 300, 932, 1240, "Text-to-image search by the baseline model", css(28, 400, COLORS.muted), 5);
  });

  VIDEO.scene("problem", 20, (sc) => {
    sc.kicker("The problem");
    sc.caption("Models compare one summary of each image and text.", 0.2, 7);
    sc.caption("Small details fade in that summary.", 7, 12);
    sc.caption("And training is flooded with easy mismatches.", 12);
    const a = sc.el("", { x: 0, y: 0, w: 1920, h: 1080 });
    sc.key(a, { o: [[11.4, 1], [12, 0]] });
    const s = { ...sc, el: (c, b, h, p = a) => sc.el(c, b, h, p) };
    sc.show(photo(sc, "jacket/full3", 250, 300, 200, 554, a), 0.8);
    const svg = sc.svg();
    a.appendChild(svg);
    sc.arrow(svg, "M480,577 H690", [694, 577, 0], 1.8);
    node(s, "intent", [710, 502, 430, 150], "One global vector", "the whole image", 2.2);
    [["plaid jacket", 1, 420], ["black and grey", 1, 510], ["diagonal stripes at back", 0.25, 600], ["epaulet shoulders", 0.25, 690]].forEach(([word, o, y], i) => {
      const el = s.el("card vmid", { x: 1260, y: y - 50, w: 520, h: 78, style: { padding: "0 32px", ...css(38, 500) } }, word);
      sc.key(el, { o: [[3 + i * 0.4, 0], [3.5 + i * 0.4, 1], [7.4, 1], [8.4, o]] });
    });
    text(s, 1260, 760, 520, "Illustration", css(28, 400, COLORS.muted), 4);
    const dots = sc.svg();
    Array.from({ length: 160 }, (_, i) => i).forEach((i) => {
      const hard = [46, 73, 118].includes(i);
      const c = sc.shape(dots, "circle", { cx: 170 + (i % 20) * 83, cy: 330 + Math.floor(i / 20) * 62, r: 19, fill: hard ? ORANGE : "#cfccc0" });
      sc.key(c, { o: [[12.3 + i * 0.008, 0], [12.8 + i * 0.008, 1]] });
    });
    text(sc, 140, 845, 1640, `${sw("#cfccc0")}Easy mismatch, a different garment &nbsp;&nbsp;&nbsp;&nbsp; ${sw(ORANGE)}Hard one, a near-identical garment`, css(34, 500), 14);
    text(sc, 140, 905, 1200, "Illustration", css(28, 400, COLORS.muted), 14);
  });

  VIDEO.scene("maa", 20, (sc) => {
    sc.kicker("How Fashion-FINE works");
    sc.caption("Step 1. Look at the patches, not only the whole.", 0.2, 7);
    sc.caption("Learn which patches matter, and add them back in.", 7, 14);
    sc.caption("Images and text share the same attention.", 14);
    const [px, py, pw, ph] = [140, 290, 216, 598];
    sc.show(photo(sc, "jacket/full3", px, py, pw, ph), 0.8);
    const svg = sc.svg();
    const strong = [4, 7, 10, 13];
    Array.from({ length: 24 }, (_, i) => i).forEach((i) => {
      const box = { x: px + (i % 3) * 72, y: py + Math.floor(i / 3) * 74.75, width: 72, height: 74.75 };
      const cell = sc.shape(svg, "rect", { ...box, fill: "none", stroke: "#faf9f5", "stroke-width": 3 });
      sc.key(cell, { o: [[2 + i * 0.04, 0], [2.4 + i * 0.04, 1]] });
      if (!strong.includes(i)) return;
      const hot = sc.shape(svg, "rect", { ...box, fill: BLUE, "fill-opacity": 0.42, stroke: BLUE, "stroke-width": 5 });
      sc.key(hot, { o: [[7.4 + i * 0.06, 0], [8 + i * 0.06, 1]] });
    });
    node(sc, "", [560, 340, 420, 150], "Global", "the whole image", 3.6);
    node(sc, "intent", [560, 690, 420, 150], "Local", "patches, weighted by attention", 8);
    node(sc, "habit", [1290, 510, 490, 160], "Integrated", "gist and details together", 10.4);
    sc.arrow(svg, "M368,415 H548", [552, 415, 0], 3.2);
    sc.arrow(svg, "M368,765 H548", [552, 765, 0], 7.8, undefined, BLUE);
    sc.arrow(svg, "M990,415 C1140,415 1130,565 1276,565", [1280, 565, 0], 10);
    sc.arrow(svg, "M990,765 C1140,765 1130,615 1276,615", [1280, 615, 0], 10, undefined, BLUE);
    text(sc, 1290, 700, 490, "Weighted 0.95 global and 0.05 local, the best setting found.", css(32, 400, COLORS.muted, 1.35), 11.4);
    text(sc, 140, 915, 900, "Highlighted patches are illustrative.", css(28, 400, COLORS.muted), 8);
  });

  VIDEO.scene("hnmf", 19, (sc) => {
    sc.kicker("How Fashion-FINE works");
    sc.caption("Step 2. Spend the effort on look-alikes.", 0.2, 6);
    sc.caption("Pull the true match in. Push the look-alike out.", 6, 13);
    sc.caption("Easy mismatches count for less.", 13);
    const svg = sc.svg();
    const [ax, ay] = [860, 600];
    const link = (color, width) => sc.shape(svg, "line", { x1: ax, y1: ay, stroke: color, "stroke-width": width });
    const spot = (r, fill) => sc.shape(svg, "circle", { r, fill, stroke: "#faf9f5", "stroke-width": 6 });
    const travel = (dot, line, path, at) => {
      [dot, line].forEach((n) => sc.key(n, { o: [[at, 0], [at + 0.6, 1]] }));
      sc.custom((t) => {
        const x = VIDEO.track(path.map(([time, vx]) => [time, vx]), t);
        const y = VIDEO.track(path.map(([time, , vy]) => [time, vy]), t);
        dot.setAttribute("cx", x);
        dot.setAttribute("cy", y);
        line.setAttribute("x2", x);
        line.setAttribute("y2", y);
      });
    };
    const lineP = link(BLUE, 9);
    const lineH = link(ORANGE, 9);
    [[330, 390], [250, 640], [420, 840], [1530, 860], [1640, 640], [1330, 900], [240, 860], [1680, 800]].forEach(([x, y], i) => {
      const c = sc.shape(svg, "circle", { cx: x, cy: y, r: 24, fill: "#cfccc0" });
      const l = sc.shape(svg, "line", { x1: ax, y1: ay, x2: x, y2: y, stroke: "#cfccc0", "stroke-width": 2, "stroke-dasharray": "8 10" });
      sc.key(c, { o: [[1.4 + i * 0.1, 0], [2 + i * 0.1, 1]] });
      sc.key(l, { o: [[13.2, 0], [14, 1]] });
    });
    travel(spot(36, BLUE), lineP, [[0, 620, 420], [6.6, 620, 420], [9.6, 770, 525]], 2.2);
    travel(spot(36, ORANGE), lineH, [[0, 1000, 520], [7.4, 1000, 520], [11, 1370, 395]], 3);
    const anchor = spot(46, "#141413");
    anchor.setAttribute("cx", ax);
    anchor.setAttribute("cy", ay);
    sc.key(anchor, { o: [[0.8, 0], [1.4, 1]] });
    text(sc, 740, 660, 240, "Description", { ...css(36, 600), textAlign: "center" }, 1);
    text(sc, 470, 345, 300, "True match", { ...css(36, 600, "var(--intent-ink)"), textAlign: "center" }, 2.6, 7);
    text(sc, 430, 500, 300, "True match", { ...css(36, 600, "var(--intent-ink)"), textAlign: "right" }, 9.6);
    text(sc, 1060, 500, 300, "Look-alike", css(36, 600, "var(--habit-ink)"), 3.4, 7.4);
    text(sc, 1430, 372, 300, "Look-alike", css(36, 600, "var(--habit-ink)"), 11);
    text(sc, 140, 930, 900, "Illustration of hard negative mining with focal loss.", css(28, 400, COLORS.muted), 2);
  });

  VIDEO.scene("ccma", 15, (sc) => {
    sc.kicker("How Fashion-FINE works");
    sc.caption("Step 3. Read the text at two levels.", 0.2, 8.4);
    sc.caption("Align both levels with the image.", 8.4);
    const svg = sc.svg();
    text(sc, 140, 290, 700, "Words and phrases", css(38, 600), 0.8);
    ["placket", "cinch belt", "removable fur trim"].forEach((w, i) => {
      sc.show(sc.el("card vmid", { x: 140, y: 360 + i * 104, w: 620, h: 84, style: { padding: "0 34px", ...css(38, 500) } }, w), 1.4 + i * 0.6);
    });
    text(sc, 140, 720, 700, "Category", css(38, 600), 3.8);
    sc.show(sc.el("card habit vmid", { x: 140, y: 785, w: 620, h: 84, style: { padding: "0 34px", ...css(38, 600, "var(--habit-ink)") } }, "coats, one of nine"), 4.4);
    node(sc, "", [930, 500, 370, 170], "Text", "low and high level", 6);
    sc.arrow(svg, "M770,506 C850,506 840,565 916,565", [920, 565, 0], 5.6);
    sc.arrow(svg, "M770,827 C850,827 840,605 916,605", [920, 605, 0], 5.6, undefined, ORANGE);
    node(sc, "intent", [1450, 500, 330, 170], "Image", "integrated", 8.8);
    sc.arrow(svg, "M1312,585 H1436", [1440, 585, 0], 9.4, undefined, BLUE);
  });

  VIDEO.scene("back", 18, (sc) => {
    sc.kicker("Back to the search");
    sc.caption("The same query, with the full model.", 0.2, 5);
    sc.caption("The right jacket takes the first four places.", 5, 11.4);
    sc.caption("Even seen from behind, where the stripes are.", 11.4);
    const cx = ranking(sc, "full", 330, 430, 0.8, [1, 2, 3, 4], 5.4);
    const w = Math.round(430 * 0.361);
    [1, 2, 3, 4, 5, 6, 7, 8, 9, 10].forEach((n) => sc.show(sc.el("", { x: cx(n) - 60, y: 790, w: 120, style: { ...css(32, n < 5 ? 600 : 400, n < 5 ? "var(--intent-ink)" : COLORS.muted), textAlign: "center" } }, String(n)), 1 + n * 0.1));
    const zoom = sc.el("", { x: 0, y: 0, w: 1920, h: 1080 });
    sc.key(zoom, { o: [[11.6, 0], [12.4, 1]] });
    sc.el("", { x: 0, y: 240, w: 1920, h: 800, style: { background: "var(--bg)" } }, "", zoom);
    const big = photo(sc, "jacket/full3", 0, 0, 240, 665, zoom);
    sc.key(big, { x: [[11.6, cx(3) - w / 2], [13, 300]], y: [[11.6, 320], [13, 290]], s: [[11.6, 0.8], [13, 1]] });
    sc.show(sc.el("", { x: 700, y: 430, w: 1080, style: css(60, 500, COLORS.ink, 1.35) }, "“Signature white diagonal stripes printed at back.”", zoom), 13);
    sc.show(sc.el("", { x: 700, y: 660, w: 1000, style: css(36, 400, COLORS.muted, 1.4) }, "Ranked 3rd by the full model.<br>Not in the baseline’s top ten.", zoom), 14);
  });

  VIDEO.scene("attention", 17, (sc) => {
    sc.kicker("Where the model looks");
    sc.caption("Ask for one word, and see what lights up.", 0.2, 6);
    sc.caption("The attention lands on the right detail.", 6);
    const words = [["neck", "neck"], ["closure", "closure"], ["distress", "distress"], ["sleeve", "sleeve"], ["arrow", "arrow"]];
    [["Baseline", "base", 340, 1], ["Fashion-FINE", "full", 650, 6.2]].forEach(([name, key, y, at], r) => {
      text(sc, 140, y + 110, 300, name, css(38, r ? 600 : 400, r ? COLORS.ink : COLORS.muted), at);
      words.forEach(([w], i) => sc.show(photo(sc, `attention/${w}-${key}`, 470 + i * 266, y, 185, 286), at + 0.2 + i * 0.25));
    });
    words.forEach(([w], i) => sc.show(sc.el("", { x: 440 + i * 266, y: 275, w: 245, style: { ...css(38, 600), textAlign: "center" } }, w), 0.8 + i * 0.15));
    text(sc, 140, 955, 1500, "Cross-attention maps, first layer of the fusion encoder. Red is strongest.", css(28, 400, COLORS.muted), 2);
  });

  function pairs(sc, rows, max, digits) {
    rows.forEach(([label, base, ours], i) => {
      const y = 330 + i * (rows.length > 2 ? 180 : 220);
      const at = 1.2 + i * 0.5;
      sc.show(sc.el("vmid", { x: 140, y, w: 400, h: 140, style: css(42, 500, COLORS.ink, 1.2) }, label), at);
      [[base, "var(--bar)", 0, 400], [ours, BLUE, 72, 600]].forEach(([v, color, dy, weight]) => {
        const w = (v / max) * 1060;
        const start = at + (dy ? 2.4 : 0);
        sc.key(sc.el("", { x: 540, y: y + dy, w, h: 64, style: { background: color, borderRadius: "8px", transformOrigin: "left center" } }), { sx: [[start, 0], [start + 1, 1]] });
        sc.show(sc.el("num vmid", { x: 560 + w, y: y + dy, h: 64, style: css(38, weight) }, v.toFixed(digits)), start + 0.7, undefined, 0);
      });
    });
  }

  VIDEO.scene("result", 15, (sc) => {
    sc.kicker("Results");
    sc.caption("Search by image plus text: ahead in all three categories.", 0.2);
    text(sc, 140, 236, 1640, `FashionIQ, target in the top 10, % &nbsp;&nbsp;&nbsp; ${sw("var(--bar)")}FashionSAP, best before &nbsp;&nbsp;&nbsp; ${sw(BLUE)}Fashion-FINE`, css(32, 400, COLORS.muted), 0.7);
    pairs(sc, [["Dress", 33.71, 36.64], ["Top and tee", 41.91, 46.81], ["Shirt", 33.17, 38.76]], 46.81, 1);
    text(sc, 140, 905, 1640, "On FashionGen it also leads overall. Image-to-text top-1 is about level (54.3 vs 54.4).", css(32, 400, COLORS.muted), 6);
  });

  VIDEO.scene("blip", 13, (sc) => {
    sc.kicker("Results");
    sc.caption("The same three steps also help BLIP, a general model.", 0.2);
    text(sc, 140, 236, 1640, `FashionGen, correct at top 1, % &nbsp;&nbsp;&nbsp; ${sw("var(--bar)")}BLIP &nbsp;&nbsp;&nbsp; ${sw(BLUE)}BLIP with our modules`, css(32, 400, COLORS.muted), 0.7);
    pairs(sc, [["Image to text", 55.27, 59.81], ["Text to image", 61.63, 68.49]], 68.49, 1);
    text(sc, 140, 830, 1640, "The modules were added at fine-tuning only.", css(34, 500), 5.4);
  });

  close({
    line: `The whole gives the gist.<br>The <span class="intent-t">details</span> give the match.`,
    paper: "Integration of Global and Local Representations<br>for Fine-grained Cross-modal Alignment. ECCV 2024.",
    url: "taehyungnoh.com/eccv24-fashion-fine",
  });
})();
