import React, { useMemo } from "react";
import { listUpdates } from "../lib/storage";

export default function Updates(){
  const updates = useMemo(() => listUpdates(), []);
  return (
    <div className="card">
      <div className="card-pad">
        <h2 className="section-title" style={{marginTop:0}}>Public Updates</h2>
        <p className="notice">Posts made by politicians for citizens to stay informed.</p>

        <div style={{display:"grid", gap: 12, marginTop:12}}>
          {updates.map(u => (
            <div key={u.id} className="card" style={{boxShadow:"none"}}>
              <div className="card-pad">
                <div className="row">
                  <div style={{fontWeight:900}}>{u.title}</div>
                  <span className="pill">by {u.by}</span>
                </div>
                <p className="notice" style={{marginTop:8}}>{u.content}</p>
              </div>
            </div>
          ))}
          {updates.length === 0 && <div className="notice">No updates yet.</div>}
        </div>
      </div>
    </div>
  );
}
