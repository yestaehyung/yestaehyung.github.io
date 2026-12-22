/* Two-pan balance: habit on the left, intention on the right. tilt(t) in degrees, positive = right side down. */
window.addBalance = function addBalance(sc, { cx, cy, half, tilt, show }) {
  const svg = sc.svg();
  const g = sc.shape(svg, "g", {});
  sc.key(g, { o: [[show, 0], [show + 0.7, 1]] });
  const stroke = { stroke: "#141413", "stroke-width": 5, "stroke-linecap": "round", fill: "none" };
  sc.shape(g, "path", { d: `M${cx},${cy} V${cy + 300} M${cx - 110},${cy + 300} H${cx + 110}`, ...stroke });
  const beam = sc.shape(g, "line", { ...stroke });
  sc.shape(g, "circle", { cx, cy, r: 13, fill: "#faf9f5", stroke: "#141413", "stroke-width": 5 });
  const pan = (label, fill, line, ink) => {
    const p = sc.shape(g, "g", {});
    sc.shape(p, "path", { d: "M0,0 L-70,90 M0,0 L70,90", ...stroke, "stroke-width": 3 });
    sc.shape(p, "rect", { x: -115, y: 90, width: 230, height: 82, rx: 16, fill, stroke: line, "stroke-width": 3 });
    sc.shape(p, "text", { x: 0, y: 143, "text-anchor": "middle", "font-size": 36, "font-weight": 600, fill: ink }, label);
    return p;
  };
  const left = pan("Habit", "#fdefdc", "#d9770b", "#a85506");
  const right = pan("Intention", "#e6edfd", "#2563eb", "#1d4fc4");
  sc.custom((t) => {
    const a = (tilt(t) * Math.PI) / 180;
    const dx = half * Math.cos(a);
    const dy = half * Math.sin(a);
    beam.setAttribute("x1", cx - dx);
    beam.setAttribute("y1", cy - dy);
    beam.setAttribute("x2", cx + dx);
    beam.setAttribute("y2", cy + dy);
    left.setAttribute("transform", `translate(${cx - dx} ${cy - dy})`);
    right.setAttribute("transform", `translate(${cx + dx} ${cy + dy})`);
  });
};
