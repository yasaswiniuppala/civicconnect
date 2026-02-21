import React from "react";
import { Link } from "react-router-dom";

export default function NotFound(){
  return (
    <div className="card">
      <div className="card-pad">
        <h2 className="section-title" style={{marginTop:0}}>Page not found</h2>
        <p className="notice">Go back to <Link to="/" style={{color:"var(--primary)"}}>Home</Link>.</p>
      </div>
    </div>
  );
}
