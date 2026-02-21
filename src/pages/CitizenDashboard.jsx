import React, { useMemo, useState } from "react";
import { getSession } from "../lib/auth";
import { addComment, addReport, listReports, statusToBadge } from "../lib/storage";

export default function CitizenDashboard(){
  const session = getSession();
  const [tab, setTab] = useState("report");
  const [selectedId, setSelectedId] = useState(null);
  const [refresh, setRefresh] = useState(0);

  const reports = useMemo(() => listReports(), [refresh]);

  const selected = useMemo(
    () => reports.find(r => r.id === selectedId) || null,
    [reports, selectedId]
  );

  function submitReport(e){
    e.preventDefault();
    const fd = new FormData(e.target);
    addReport({
      title: fd.get("title"),
      category: fd.get("category"),
      location: fd.get("location"),
      description: fd.get("description"),
      citizenEmail: session?.email || "citizen@example.com",
    });
    e.target.reset();
    setTab("myreports");
    setRefresh(x=>x+1);
  }

  function postComment(){
    const text = prompt("Enter your comment:");
    if(!text?.trim() || !selected) return;
    addComment(selected.id, { by:"citizen", text });
    setRefresh(x=>x+1);
  }

  return (
    <div className="grid" style={{gridTemplateColumns:"260px 1fr"}}>
      <aside className="card" style={{height:"fit-content"}}>
        <div className="card-pad">
          <div className="section-title">Citizen</div>
          <div className="notice">Welcome, {session?.email || "citizen"}</div>
          <div style={{display:"grid", gap:10, marginTop:12}}>
            <button className="btn" onClick={()=>setTab("report")}>Report Issue</button>
            <button className="btn" onClick={()=>setTab("myreports")}>My Reports</button>
            <button className="btn" onClick={()=>setTab("updates")}>Updates</button>
          </div>
        </div>
      </aside>

      <section style={{display:"grid", gap: 18}}>
        {tab === "report" && (
          <div className="card">
            <div className="card-pad">
              <div className="row">
                <h2 className="section-title" style={{margin:0}}>Report New Issue</h2>
                <span className="pill">Status tracking enabled</span>
              </div>
              <form className="form" onSubmit={submitReport}>
                <div className="two-col">
                  <div className="field">
                    <div className="label">Title</div>
                    <input name="title" required placeholder="e.g., Streetlight not working" />
                  </div>
                  <div className="field">
                    <div className="label">Category</div>
                    <select name="category" required defaultValue="Infrastructure">
                      <option>Infrastructure</option>
                      <option>Sanitation</option>
                      <option>Water</option>
                      <option>Safety</option>
                      <option>Other</option>
                    </select>
                  </div>
                </div>

                <div className="field">
                  <div className="label">Location</div>
                  <input name="location" required placeholder="e.g., Ward 12, Main Road" />
                </div>

                <div className="field">
                  <div className="label">Description</div>
                  <textarea name="description" required placeholder="Describe the issue..." />
                </div>

                <button className="btn btn-primary" type="submit" style={{height:48}}>
                  Submit Issue
                </button>
              </form>
            </div>
          </div>
        )}

        {tab === "myreports" && (
          <div className="card">
            <div className="card-pad">
              <div className="row">
                <h2 className="section-title" style={{margin:0}}>My Reports</h2>
                <span className="notice">{reports.length} total</span>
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
                        <button className="link-btn" onClick={()=>{setSelectedId(r.id); setTab("details");}}>
                          View
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>

              <p className="notice" style={{marginTop:10}}>
                Tip: Politician replies will appear in the report details.
              </p>
            </div>
          </div>
        )}

        {tab === "details" && selected && (
          <div className="card">
            <div className="card-pad">
              <div className="row">
                <h2 className="section-title" style={{margin:0}}>{selected.title}</h2>
                <span className={"badge " + statusToBadge(selected.status)}>{selected.status}</span>
              </div>
              <p className="notice" style={{marginTop:6}}><b>Category:</b> {selected.category} • <b>Location:</b> {selected.location}</p>
              <p style={{marginTop:10}}>{selected.description}</p>

              <div className="card" style={{boxShadow:"none", border:"1px dashed var(--border)"}}>
                <div className="card-pad">
                  <div className="row">
                    <div className="section-title" style={{margin:0, fontSize:16}}>Politician Response</div>
                    <button className="link-btn" onClick={postComment}>Add Comment</button>
                  </div>
                  <p className="notice" style={{marginTop:8}}>
                    {selected.politicianReply ? selected.politicianReply : "No response yet."}
                  </p>

                  <div style={{marginTop:10}}>
                    <div className="label">Comments</div>
                    <div className="notice">
                      {(selected.comments || []).length === 0 ? "No comments yet." : (
                        <ul style={{margin:"6px 0 0", paddingLeft:18}}>
                          {selected.comments.map((c, i) => (
                            <li key={i}><b>{c.by}:</b> {c.text}</li>
                          ))}
                        </ul>
                      )}
                    </div>
                  </div>
                </div>
              </div>

              <div style={{marginTop:12}}>
                <button className="btn" onClick={()=>setTab("myreports")}>Back to My Reports</button>
              </div>
            </div>
          </div>
        )}

        {tab === "updates" && (
          <div className="card">
            <div className="card-pad">
              <h2 className="section-title" style={{marginTop:0}}>Updates</h2>
              <p className="notice">Go to “View Updates” in the top navigation to see all public updates.</p>
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
