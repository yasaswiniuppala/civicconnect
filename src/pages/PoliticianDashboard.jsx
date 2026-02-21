import React, { useMemo, useState } from "react";
import { getSession } from "../lib/auth";
import { addUpdate, listReports, statusToBadge, updateReport } from "../lib/storage";

export default function PoliticianDashboard(){
  const session = getSession();
  const [tab, setTab] = useState("reports");
  const [selectedId, setSelectedId] = useState(null);
  const [refresh, setRefresh] = useState(0);

  const reports = useMemo(() => listReports(), [refresh]);
  const selected = useMemo(
    () => reports.find(r => r.id === selectedId) || null,
    [reports, selectedId]
  );

  function saveReply(){
    if(!selected) return;
    const reply = prompt("Type your response to the citizen:");
    if(reply === null) return;
    updateReport(selected.id, { politicianReply: reply });
    setRefresh(x=>x+1);
  }

  function changeStatus(){
    if(!selected) return;
    const status = prompt("Enter status: Open / In Progress / Resolved", selected.status);
    if(!status) return;
    updateReport(selected.id, { status });
    setRefresh(x=>x+1);
  }

  function postUpdate(e){
    e.preventDefault();
    const fd = new FormData(e.target);
    addUpdate({ title: fd.get("title"), content: fd.get("content"), by: session?.email || "politician@example.com" });
    e.target.reset();
    alert("Update posted (stored locally). Citizens can view it in View Updates.");
  }

  return (
    <div className="grid" style={{gridTemplateColumns:"260px 1fr"}}>
      <aside className="card" style={{height:"fit-content"}}>
        <div className="card-pad">
          <div className="section-title">Politician</div>
          <div className="notice">Welcome, {session?.email || "politician"}</div>
          <div style={{display:"grid", gap:10, marginTop:12}}>
            <button className="btn" onClick={()=>setTab("reports")}>Citizen Reports</button>
            <button className="btn" onClick={()=>setTab("post")}>Post Update</button>
          </div>
        </div>
      </aside>

      <section style={{display:"grid", gap: 18}}>
        {tab === "reports" && (
          <>
            <div className="card">
              <div className="card-pad">
                <div className="row">
                  <h2 className="section-title" style={{margin:0}}>Citizen Reports</h2>
                  <span className="notice">Select a report to reply or update status</span>
                </div>

                <table className="table" style={{marginTop:10}}>
                  <thead>
                    <tr>
                      <th>Title</th>
                      <th>Location</th>
                      <th>Status</th>
                      <th>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {reports.map(r => (
                      <tr key={r.id}>
                        <td>{r.title}</td>
                        <td>{r.location}</td>
                        <td><span className={"badge " + statusToBadge(r.status)}>{r.status}</span></td>
                        <td>
                          <button className="link-btn" onClick={()=>setSelectedId(r.id)}>View</button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {selected && (
              <div className="card">
                <div className="card-pad">
                  <div className="row">
                    <h3 className="section-title" style={{margin:0}}>{selected.title}</h3>
                    <span className={"badge " + statusToBadge(selected.status)}>{selected.status}</span>
                  </div>
                  <p className="notice" style={{marginTop:6}}><b>Citizen:</b> {selected.citizenEmail} • <b>Location:</b> {selected.location}</p>
                  <p style={{marginTop:10}}>{selected.description}</p>

                  <div className="two-col" style={{marginTop:12}}>
                    <button className="btn btn-primary" onClick={saveReply}>Reply to Citizen</button>
                    <button className="btn" onClick={changeStatus}>Change Status</button>
                  </div>

                  <div style={{marginTop:12}}>
                    <div className="label">Current Response</div>
                    <div className="notice">{selected.politicianReply || "No response yet."}</div>
                  </div>
                </div>
              </div>
            )}
          </>
        )}

        {tab === "post" && (
          <div className="card">
            <div className="card-pad">
              <h2 className="section-title" style={{marginTop:0}}>Post Update</h2>
              <form className="form" onSubmit={postUpdate}>
                <div className="field">
                  <div className="label">Title</div>
                  <input name="title" required placeholder="e.g., Road repair schedule" />
                </div>
                <div className="field">
                  <div className="label">Content</div>
                  <textarea name="content" required placeholder="Write the public update..." />
                </div>
                <button className="btn btn-primary" type="submit" style={{height:48}}>Post Update</button>
              </form>
              <p className="notice" style={{marginTop:10}}>
                Updates are stored locally (prototype). Citizens can view them from “View Updates”.
              </p>
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
