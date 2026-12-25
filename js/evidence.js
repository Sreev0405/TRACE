const filter = { text: "", category: "All", sort: false, rel: "All" };
let openEvidence = null;
const ICONS = { "Digital Record": "💾", "Document": "📄", "Testimony": "🗣️", "Photograph": "📷", "Physical Object": "🔑" };
const RANK = { High: 3, Medium: 2, Low: 1 };

const evidenceSpec = c => [["name", "Name"], ["category", "Category", ["Digital Record", "Document", "Physical Object", "Photograph", "Testimony"]], ["description", "Description", "area"], ["date", "Date collected", "date"], ["source", "Source"], ["reliability", "Reliability", ["High", "Medium", "Low"]], ["person", "Related person", ["", ...c.people.map(p => p.name)]], ["status", "Status", ["Unverified", "Under Review", "Verified", "Disputed"]], ["notes", "Investigator notes", "area"]];

Views.evidence = (main, c) => {
  const e = c.evidence.find(x => x.id === openEvidence);
  main.innerHTML = `<h2>Evidence room</h2>
  <div class="row"><label>Search by name, ID or description<input id="s" value="${esc(filter.text)}"></label>
  <label>Category<select id="cat">${options(["All", ...new Set(c.evidence.map(x => x.category))], filter.category)}</select></label>
  <label>Reliability<select id="rel">${options(["All", "High", "Medium", "Low"], filter.rel)}</select></label><label>Order<select id="sort">${options([["", "By ID"], ["1", "Most reliable first"]], filter.sort ? "1" : "")}</select></label></div>
  <div class="split"><section><div id="list"></div><button id="add">Add new evidence</button></section>
  <section class="file"><h3>${e ? e.id + " " + esc(e.name) : "New evidence record"}</h3>
  ${e ? `<button id="rev">${e.reviewed ? "Reviewed ✓" : "Mark as reviewed"}</button>` : ""}<form id="f">${fields(evidenceSpec(c), e || {})}<button>Save record</button></form>
  ${e ? `<form id="link">${fields([["to", "Link to", records(c).filter(r => r[0] !== e.id)], ["label", "Relationship"]])}<button>Add link</button></form>
  ${c.links.filter(l => l.from === e.id || l.to === e.id).map(l => `<div class="item">${l.from} to ${l.to}: ${esc(l.label)}</div>`).join("")}` : ""}</section></div>`;

  const list = () => {
    const found = c.evidence.filter(x => `${x.id} ${x.name} ${x.description}`.toLowerCase().includes(filter.text.toLowerCase()) && (filter.category === "All" || x.category === filter.category) && (filter.rel === "All" || x.reliability === filter.rel));
    if (filter.sort) found.sort((a, b) => RANK[b.reliability] - RANK[a.reliability]);
    $("#list").innerHTML = found.map(x => `<div class="item click ${x.id === openEvidence ? "on" : ""}" tabindex="0" data-id="${x.id}">${ICONS[x.category] || "📎"} <b>${x.id}</b> ${esc(x.name)}<br><span class="muted">${x.category}, ${x.reliability} reliability, ${x.status}</span>${x.reviewed ? " <em>✔ Reviewed</em>" : ""}</div>`).join("") || "<p class='muted'>No matching evidence.</p>";
    main.querySelectorAll("[data-id]").forEach(row => {
      row.onclick = () => { openEvidence = row.dataset.id; render(); };
      row.onkeydown = k => { if (k.key === "Enter") row.click(); };
    });
  };
  list();
  $("#s").oninput = ev => { filter.text = ev.target.value; list(); };
  $("#cat").onchange = ev => { filter.category = ev.target.value; list(); };
  $("#sort").onchange = ev => { filter.sort = !!ev.target.value; list(); };
  $("#add").onclick = () => { openEvidence = null; render(); };
  onSubmit("#f", d => {
    if (e) Object.assign(e, d);
    else { openEvidence = nextId(c.evidence, "E-"); c.evidence.push({ id: openEvidence, ...d }); }
    commit(`Saved evidence ${openEvidence}`);
  });
  $("#rel").onchange = ev => { filter.rel = ev.target.value; list(); };
  if (e) $("#rev").onclick = () => { e.reviewed = true; commit(`Reviewed ${e.id}`); };
  if (e) onSubmit("#link", d => { c.links.push({ from: e.id, ...d }); commit(`Linked ${e.id} to ${d.to}`); });
};