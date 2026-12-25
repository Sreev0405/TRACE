Views.connections = (main, c) => {
  const all = records(c), column = { P: 0, E: 1, T: 2, L: 3 }, count = {}, pos = {};
  const color = { P: "#C5A66B", E: "#E8E0CD", T: "#AAA38F", L: "#c98b7f" };
  all.forEach(([id]) => {
    const k = id[0];
    count[k] = (count[k] || 0) + 1;
    pos[id] = c.pos[id] || { x: 20 + column[k] * 230, y: count[k] * 75 - 55 };
  });
  const height = Math.max(5, ...Object.values(count)) * 75 + 60;

  main.innerHTML = `<h2>Connections board</h2><p class="muted">Drag records to arrange them.</p>
  <div class="board"><svg viewBox="0 0 900 ${height}"></svg></div>
  <form id="f" class="row">${fields([["from", "From", all], ["to", "To", all], ["type", "Type", ["Associated with", "Supports", "Contradicts", "Happened at"]], ["label", "Explanation"]])}<button>Connect</button></form>
  ${c.links.map((l, i) => `<div class="item"><b>${l.from}</b> to <b>${l.to}</b>: ${esc(l.type)}. ${esc(l.label)} <button class="quiet" data-i="${i}">Remove</button></div>`).join("")}`;

  const svg = main.querySelector("svg");
  const draw = () => {
    svg.innerHTML = c.links.filter(l => pos[l.from] && pos[l.to]).map(l => {
      const a = pos[l.from], b = pos[l.to];
      return `<path d="M${a.x + 95} ${a.y + 4} Q${(a.x + b.x) / 2 + 95} ${(a.y + b.y) / 2 + 60} ${b.x + 95} ${b.y + 4}" fill="none" stroke="#b3241c" stroke-width="3" ${l.type === "Contradicts" ? 'stroke-dasharray="8 6"' : ""}/>
      <text x="${(a.x + b.x) / 2 + 95}" y="${(a.y + b.y) / 2 + 30}" class="tag" fill="#E8E0CD" font-size="11" text-anchor="middle">${esc(l.label)}</text>`;
    }).join("") + all.map(([id, name]) => `<g data-id="${id}" transform="translate(${pos[id].x} ${pos[id].y}) rotate(${id.charCodeAt(id.length - 1) % 5 - 2} 95 22)">
      <rect width="190" height="48" rx="3" fill="${color[id[0]]}"/><circle cx="95" cy="4" r="7" fill="#b3241c"/>
      <text x="8" y="18" font-size="11" fill="#191B18">${id}</text>
      <text x="8" y="35" font-size="13" fill="#191B18">${esc(name.slice(0, 27))}</text></g>`).join("");
  };
  draw();

  const point = e => new DOMPoint(e.clientX, e.clientY).matrixTransform(svg.getScreenCTM().inverse());
  svg.onpointerdown = e => {
    const g = e.target.closest("g");
    if (!g) return;
    const id = g.dataset.id, start = point(e), origin = { ...pos[id] };
    svg.setPointerCapture(e.pointerId);
    svg.onpointermove = m => {
      const p = point(m);
      pos[id] = c.pos[id] = { x: origin.x + p.x - start.x, y: origin.y + p.y - start.y };
      draw();
    };
    svg.onpointerup = svg.onpointercancel = () => { svg.onpointermove = null; save(); };
  };
  onSubmit("#f", d => {
    if (d.from === d.to) return alert("Pick two different records.");
    c.links.push(d);
    commit(`Linked ${d.from} to ${d.to}`);
  });
  main.querySelectorAll("[data-i]").forEach(b => b.onclick = () => { c.links.splice(b.dataset.i, 1); commit("Link removed"); });
};