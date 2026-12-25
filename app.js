const Views = {};
const $ = s => document.querySelector(s);
const current = () => db.cases.find(c => c.id === db.active);
const esc = s => String(s ?? "").replace(/[&<>"']/g, m => `&#${m.charCodeAt(0)};`);
const nextId = (list, prefix) =>
  prefix + String(Math.max(0, ...list.map(x => +x.id.split("-")[1])) + 1).padStart(2, "0");

const options = (list, selected) => list.map(o => {
  const [value, text] = Array.isArray(o) ? o : [o, o];
  return `<option value="${esc(value)}" ${value === selected ? "selected" : ""}>${esc(text || "None")}</option>`;
}).join("");

// spec: [name, label, type or list of options]
const fields = (spec, v = {}) => spec.map(([n, label, type = "text"]) => {
  const req = ["name", "title", "time", "label"].includes(n) ? "required" : "";
  if (Array.isArray(type)) return `<label>${label}<select name="${n}">${options(type, v[n])}</select></label>`;
  if (type === "area") return `<label>${label}<textarea name="${n}" ${req}>${esc(v[n])}</textarea></label>`;
  return `<label>${label}<input name="${n}" type="${type}" value="${esc(v[n])}" ${req}></label>`;
}).join("");

const onSubmit = (selector, fn) => $(selector).onsubmit = e => {
  e.preventDefault();
  fn(Object.fromEntries(new FormData(e.target)));
};

const records = c => [
  ...c.people.map(p => [p.id, p.name]),
  ...c.evidence.map(e => [e.id, e.name]),
  ...c.events.map(e => [e.id, e.title]),
  ...c.locations.map((l, i) => [`L-${i + 1}`, l])
];

function download(filename, text) {
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([text], { type: "text/plain" }));
  a.download = filename;
  a.click();
  URL.revokeObjectURL(a.href);
}

function commit(message) {
  current().activity.unshift(`${new Date().toLocaleString()}: ${message}`);
  save();
  render();
}

function render() {
  const page = location.hash.slice(1) in Views ? location.hash.slice(1) : "dashboard";
  document.querySelectorAll("nav a").forEach(a => a.classList.toggle("active", a.hash === "#" + page));
  $("#main").dataset.page = page;
  Views[page]($("#main"), current());
}

addEventListener("hashchange", render);
addEventListener("DOMContentLoaded", render);

addEventListener("mousemove", e => {
  document.body.style.setProperty("--x", e.clientX + "px");
  document.body.style.setProperty("--y", e.clientY + "px");
});