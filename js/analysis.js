const CLAIMS = [
  ["Alex's card was used at 8:12 PM.", "Fact"],
  ["Alex personally entered the lab.", "Assumption"],
  ["A file was transferred at 8:24 PM.", "Fact"],
  ["The card user transferred the file.", "Assumption"]
];

function score(c, e) {
  const links = c.links.filter(l => l.from === e.id || l.to === e.id).length;
  const base = { High: 80, Medium: 60, Low: 35 }[e.reliability];
  return Math.max(0, base + Math.min(links, 2) * 10 - (e.status === "Disputed" ? 20 : 0));
}

function conflicts(c) {
  const found = [];
  c.people.forEach(p => {
    if (!p.place || !p.from || !p.to) return;
    c.events.forEach(ev => {
      const involved = ev.people.toLowerCase().split(",").map(n => n.trim()).includes(p.name.toLowerCase());
      if (involved && ev.place && ev.place !== p.place && ev.time >= p.from && ev.time <= p.to)
        found.push(`${p.name} stated they were at ${p.place}, but ${ev.id} "${ev.title}" places them at ${ev.place} at ${ev.time.replace("T", " ")}.`);
    });
  });
  c.people.filter(p => p.noEntryAfter).forEach(p => {
    c.events.filter(ev => ev.title.toLowerCase().includes("access card") && ev.time > p.noEntryAfter).forEach(ev => {
      found.push(`${p.name} said nobody entered after ${p.noEntryAfter.slice(11)}, but ${ev.id} shows an access card at ${ev.time.slice(11)}. The card does not show who held it.`);
    });
  });
  return found;
}

Views.analysis = (main, c) => {
  const missing = [
    ...c.evidence.filter(e => !c.links.some(l => l.from === e.id || l.to === e.id)).map(e => `${e.id} has no connections.`),
    ...c.evidence.filter(e => !e.source || !e.date).map(e => `${e.id} is missing a source or date.`),
    ...c.people.filter(p => !p.statement).map(p => `${p.name} has no statement.`)
  ];
  main.innerHTML = `<h2>Analysis</h2>
  ${c.id === "TR-001" ? "<h3>Fact or assumption?</h3>" + CLAIMS.map((q, i) => `<div class="item">${q[0]}<br><button data-n="${i}">Fact</button><button data-n="${i}">Assumption</button> <span></span></div>`).join("") : ""}
  <h3>Compare evidence</h3><div class="split">${[1, 2].map(() => `<div><select class="cmp">${options(c.evidence.map(e => [e.id, e.name]))}</select><p></p></div>`).join("")}</div>
  <h3>Possible contradictions</h3><p class="muted">These are flags to check, not proof that anyone lied.</p>
  ${conflicts(c).map(x => `<p class="flag">${esc(x)}</p>`).join("") || "<p>No conflicts found between statements and events.</p>"}
  <h3>Witness statements side by side</h3><div class="split">
  ${c.people.map(p => `<div class="file"><h3>${esc(p.name)}</h3><p>${esc(p.statement)}</p><p>${esc(p.place)} ${esc(p.from?.replace("T", " "))} to ${esc(p.to?.slice(11))}</p></div>`).join("")}</div>
  <h3>Evidence reliability scores</h3><p class="muted">Rough guide: rating, plus 10 per link (max 20), minus 20 if disputed.</p>
  ${c.evidence.map(e => `<div class="item">${e.id} ${esc(e.name)}: <b>${score(c, e)}/100</b><br><meter min="0" max="100" value="${score(c, e)}"></meter></div>`).join("")}
  <h3>Evidence connected to each person</h3>
  ${c.people.map(p => {
    const ids = c.evidence.filter(e => e.person === p.name || c.links.some(l => (l.from === p.id && l.to === e.id) || (l.to === p.id && l.from === e.id))).map(e => e.id);
    return `<div class="item">${esc(p.name)}: ${ids.join(", ") || "none"}</div>`;
  }).join("")}
  <h3>Missing information</h3>${missing.map(m => `<div class="item">${esc(m)}</div>`).join("") || "<p>Nothing obvious is missing.</p>"}`;
  main.querySelectorAll("[data-n]").forEach(b => b.onclick = () => {
    const right = b.textContent === CLAIMS[b.dataset.n][1];
    b.parentElement.querySelector("span").textContent = right ? "✅ Nice catch, detective!" : "🤔 Look again. What was actually recorded?";
  });
  main.querySelectorAll(".cmp").forEach(s => {
    s.onchange = () => {
      const e = c.evidence.find(x => x.id === s.value);
      s.nextElementSibling.textContent = e ? `${e.category}. ${e.description} Source: ${e.source}. Reliability: ${e.reliability}.` : "";
    };
    if (s.value) s.onchange();
  });
};