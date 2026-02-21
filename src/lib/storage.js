import { v4 as uuid } from "uuid";

const KEY_REPORTS = "cc_reports";
const KEY_UPDATES = "cc_updates";

export function seedIfEmpty(){
  if(!localStorage.getItem(KEY_REPORTS)){
    const demo = [
      {
        id: uuid(),
        title: "Streetlight not working",
        category: "Infrastructure",
        location: "Block 4, Main Road",
        description: "Streetlight has been off for 3 days. It's unsafe at night.",
        status: "Open",
        citizenEmail: "citizen@example.com",
        createdAt: Date.now() - 86400000,
        comments: [{ by:"citizen", text:"Please fix ASAP", at: Date.now()-86000000 }],
        politicianReply: ""
      },
      {
        id: uuid(),
        title: "Garbage not collected",
        category: "Sanitation",
        location: "Ward 12",
        description: "Garbage collection skipped this week.",
        status: "In Progress",
        citizenEmail: "citizen@example.com",
        createdAt: Date.now() - 172800000,
        comments: [],
        politicianReply: "Team informed. Collection scheduled tomorrow morning."
      }
    ];
    localStorage.setItem(KEY_REPORTS, JSON.stringify(demo));
  }
  if(!localStorage.getItem(KEY_UPDATES)){
    const updates = [
      { id: uuid(), title:"Water supply maintenance", content:"Maintenance on Friday 10AM–2PM in Ward 12. Expect short outage.", createdAt: Date.now()-3600000, by:"politician@example.com" }
    ];
    localStorage.setItem(KEY_UPDATES, JSON.stringify(updates));
  }
}

export function listReports(){
  return JSON.parse(localStorage.getItem(KEY_REPORTS) || "[]");
}
export function saveReports(reports){
  localStorage.setItem(KEY_REPORTS, JSON.stringify(reports));
}

export function addReport({ title, category, location, description, citizenEmail }){
  const reports = listReports();
  const r = {
    id: uuid(),
    title,
    category,
    location,
    description,
    status: "Open",
    citizenEmail,
    createdAt: Date.now(),
    comments: [],
    politicianReply: ""
  };
  reports.unshift(r);
  saveReports(reports);
  return r;
}

export function updateReport(id, patch){
  const reports = listReports();
  const idx = reports.findIndex(r => r.id === id);
  if(idx === -1) return null;
  reports[idx] = { ...reports[idx], ...patch };
  saveReports(reports);
  return reports[idx];
}

export function addComment(id, { by, text }){
  const reports = listReports();
  const idx = reports.findIndex(r => r.id === id);
  if(idx === -1) return null;
  const comments = reports[idx].comments || [];
  comments.push({ by, text, at: Date.now() });
  reports[idx] = { ...reports[idx], comments };
  saveReports(reports);
  return reports[idx];
}

export function listUpdates(){
  return JSON.parse(localStorage.getItem(KEY_UPDATES) || "[]");
}
export function saveUpdates(updates){
  localStorage.setItem(KEY_UPDATES, JSON.stringify(updates));
}
export function addUpdate({ title, content, by }){
  const updates = listUpdates();
  const u = { id: uuid(), title, content, by, createdAt: Date.now() };
  updates.unshift(u);
  saveUpdates(updates);
  return u;
}

export function statusToBadge(status){
  const s = (status || "").toLowerCase();
  if(s.includes("progress")) return "badge-progress";
  if(s.includes("resolved")) return "badge-resolved";
  return "badge-open";
}
