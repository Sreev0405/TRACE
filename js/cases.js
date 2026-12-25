Views.dashboard = (main, c) => {
  main.innerHTML = `<div class="tape"></div><p class="stamp">${c.status === "Closed" ? "Case closed" : "Unsolved"}</p><h2>${esc(c.title)}</h2><p>${esc(c.description)}</p>
  <p class="muted">Case ${c.id}, status: ${c.status}</p>
  <div class="polaroids">${c.people.map(p => `<a href="#cases"><span>${esc(p.name[0])}</span>${esc(p.name)}<small>${esc(p.role)}</small></a>`).join("")}</div>
  <div class="row stats"><p><b>${c.evidence.length}</b>evidence records</p><p><b>${c.people.length}</b>people involved</p><p><b>${c.events.length}</b>timeline events</p></div>
  <p><b>${c.links.length}</b> connections. Evidence reviewed: ${c.evidence.filter(e => e.reviewed).length} of ${c.evidence.length}</p><progress value="${c.evidence.filter(e => e.reviewed).length}" max="${c.evidence.length || 1}"></progress><h3>Notebook</h3><textarea id="book">${esc(c.book)}</textarea><button id="go">Continue investigating</button>
  <div class="split"><section><h3>Unresolved questions</h3>
  ${c.questions.map((q, i) => `<div class="item">${esc(q)} <button class="quiet" data-i="${i}">Resolve</button></div>`).join("")}
  <form id="q">${fields([["title", "New question"]])}<button>Add question</button></form></section>
  <section><h3>Recent activity</h3>${c.activity.slice(0, 8).map(a => `<div class="item">${esc(a)}</div>`).join("") || "<p class='muted'>Nothing yet. Start in the evidence room.</p>"}</section></div>`;
  $("#book").onchange = e => { c.book = e.target.value; save(); };
  $("#go").onclick = () => location.hash = "evidence";
  main.querySelectorAll("[data-i]").forEach(b => b.onclick = () => { c.questions.splice(b.dataset.i, 1); commit("Question resolved"); });
  onSubmit("#q", d => { c.questions.push(d.title); commit("Question added"); });
};

Views.cases = (main, c) => {
  main.innerHTML = `<h2>Case files</h2>
  <label>Active case<select id="pick">${options(db.cases.map(x => [x.id, `${x.id} ${x.title}`]), c.id)}</select></label>
  <p>${esc(c.description)}</p><p class="muted">Opened ${c.opened}. Locations: ${esc(c.locations.join(", ")) || "none"}</p>
  <form id="info">${fields([["status", "Status", ["Open", "Under Review", "Closed"]], ["notes", "Investigator notes", "area"]], c)}
  <button>Save changes</button> <button type="button" class="quiet" id="json">Export case (JSON)</button></form>
  <h3>People and statements</h3>
  ${c.people.map(p => `<div class="item"><b>${esc(p.name)}</b>, ${esc(p.role)}<br><i>${esc(p.statement)}</i><details><summary>Connected evidence</summary>${c.evidence.filter(e => e.person === p.name).map(e => e.id + " " + esc(e.name)).join("<br>") || "None yet"}</details></div>`).join("")}
  <div class="split"><form id="person"><h3>Add a person</h3>${fields([["name", "Name"], ["role", "Role"], ["statement", "Statement", "area"], ["place", "Claimed location", ["", ...c.locations]], ["from", "From", "datetime-local"], ["to", "To", "datetime-local"]])}<button>Add person</button></form>
  <div><form id="loc"><h3>Add a location</h3>${fields([["name", "Location"]])}<button>Add location</button></form>
  <form id="new"><h3>Create a case</h3>${fields([["title", "Case title"], ["description", "Description", "area"]])}<button>Create case</button></form></div></div>`;
  $("#pick").onchange = e => { db.active = e.target.value; save(); render(); };
  $("#json").onclick = () => download(`${c.id}.json`, JSON.stringify(c, null, 2));
  onSubmit("#info", d => { Object.assign(c, d); commit("Case details saved"); });
  onSubmit("#person", d => { c.people.push({ id: nextId(c.people, "P-"), ...d }); commit(`Added ${d.name}`); });
  onSubmit("#loc", d => { c.locations.push(d.name); commit("Location added"); });
  onSubmit("#new", d => {
    const id = nextId(db.cases, "TR-");
    db.cases.push({ id, ...d, opened: new Date().toISOString().slice(0, 10), status: "Open", notes: "", locations: [], people: [], evidence: [], events: [], links: [], questions: [], reports: [], activity: [], pos: {} });
    db.active = id;
    commit("Case created");
  });
};
