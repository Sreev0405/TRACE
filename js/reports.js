const reportSpec = [["title", "Report title"], ["summary", "Investigation summary", "area"], ["findings", "Important findings", "area"], ["refs", "Evidence IDs referenced"], ["unresolved", "Unresolved questions", "area"], ["theory", "Your theory", "area"], ["conclusion", "Conclusion", "area"], ["confidence", "Confidence and limitations", "area"]];
let openReport = null;

const reportText = (c, r) => `TRACE investigation report\nCase ${c.id}: ${c.title}\n\n` +
  reportSpec.map(([key, label]) => `${label}\n${r[key] || "None"}\n`).join("\n");

Views.reports = (main, c) => {
  const r = c.reports[openReport];
  main.innerHTML = `<h2>Final reports</h2>
  ${c.reports.map((x, i) => `<div class="item">${esc(x.title)} <button class="quiet" data-open="${i}">Open</button><button class="quiet" data-down="${i}">Download</button></div>`).join("")}
  <button class="quiet" id="new">Start a new report</button><button class="quiet" id="pdf">Print or save as PDF</button><button class="quiet" id="json">Export reports (JSON)</button><pre id="out">${r ? esc(reportText(c, r)) : ""}</pre>
  <form id="f" class="file">${fields(reportSpec, r || { unresolved: c.questions.join("\n") })}<button>Save report</button></form>`;
  main.querySelectorAll("[data-open]").forEach(b => b.onclick = () => { openReport = +b.dataset.open; render(); });
  main.querySelectorAll("[data-down]").forEach(b => b.onclick = () => download(`${c.id}-report.txt`, reportText(c, c.reports[b.dataset.down])));
  $("#pdf").onclick = () => r ? window.print() : alert("Open a saved report first.");
  $("#json").onclick = () => download(`${c.id}-reports.json`, JSON.stringify(c.reports, null, 2));
  $("#new").onclick = () => { openReport = null; render(); };
  onSubmit("#f", d => {
    if (r) c.reports[openReport] = d;
    else openReport = c.reports.push(d) - 1;
    commit(`Saved report: ${d.title}`);
  });
};

hih