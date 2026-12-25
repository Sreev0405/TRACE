const KEY = "trace.v2";
let db;
try { db = JSON.parse(localStorage.getItem(KEY)); } catch { db = null; }
if (!db) db = { active: "TR-001", cases: [structuredClone(SAMPLE_CASE)] };

function save() {
  try { localStorage.setItem(KEY, JSON.stringify(db)); }
  catch { alert("Could not save. Browser storage may be full or blocked."); }
}