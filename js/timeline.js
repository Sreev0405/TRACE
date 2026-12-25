let editEvent = null;
let who = "";

Views.timeline = (main, c) => {
  const events = c.events.filter(x => x.people.includes(who)).sort((a, b) => a.time.localeCompare(b.time));
  const current = c.events.find(x => x.id === editEvent);
  main.innerHTML = `<h2>Timeline</h2><label>Filter by person<select id="who">${options([["", "Everyone"], ...c.people.map(p => p.name)], who)}</select></label>
  ${events.map((ev, i) => {
    const hours = i ? (new Date(ev.time) - new Date(events[i - 1].time)) / 36e5 : 0;
    return `${hours > 1 && !who ? `<p class="flag">Gap of ${hours.toFixed(1)} hours with no recorded events</p>` : ""}
    <div class="item ${ev.key ? "flag" : ""}"><b>${ev.time.replace("T", " ")}</b> ${esc(ev.title)}<br><span class="muted">${esc(ev.place)} ${esc(ev.people)}</span><br>
    <button class="quiet" data-edit="${ev.id}">Edit</button><button class="quiet" data-del="${ev.id}">Delete</button></div>`;
  }).join("")}
  <h3>${current ? "Edit event" : "Add an event"}</h3>
  <form id="f">${fields([["title", "What happened"], ["time", "Date and time", "datetime-local"], ["place", "Location", ["", ...c.locations]], ["people", "People involved (full names, separated by commas)"], ["key", "Important?", ["", "Yes"]]], current || {})}<button>Save event</button></form>`;
  main.querySelectorAll("[data-edit]").forEach(b => b.onclick = () => { editEvent = b.dataset.edit; render(); });
  main.querySelectorAll("[data-del]").forEach(b => b.onclick = () => {
    if (!confirm("Delete this event?")) return;
    const id = b.dataset.del;
    c.events = c.events.filter(x => x.id !== id);
    c.links = c.links.filter(l => l.from !== id && l.to !== id);
    editEvent = null;
    commit(`Deleted event ${id}`);
  });
  $("#who").onchange = e => { who = e.target.value; render(); };
  onSubmit("#f", d => {
    if (current) Object.assign(current, d);
    else c.events.push({ id: nextId(c.events, "T-"), ...d });
    editEvent = null;
    commit(`Saved event: ${d.title}`);
  });
};