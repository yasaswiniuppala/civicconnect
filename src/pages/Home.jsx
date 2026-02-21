import React from "react";
import { useNavigate } from "react-router-dom";

export default function Home(){
  const nav = useNavigate();
  return (
    <>
      <section className="hero">
        <h1>Bridging Citizens and Leaders</h1>
        <p>Report issues, give feedback, receive updates from your representatives.</p>
        <div className="btn-row">
          <button className="btn btn-primary" onClick={() => nav("/login")}>Login</button>
          <button className="btn btn-outline" onClick={() => nav("/updates")}>Explore Updates</button>
        </div>
      </section>

      <div className="grid">
        <div className="card card-pad">
          <h3 className="section-title">For Citizens</h3>
          <p className="notice">Submit issues, track status, and add comments for your representative.</p>
          <ul className="notice">
            <li>Report public issues</li>
            <li>Track Open / In Progress / Resolved</li>
            <li>See politician responses</li>
          </ul>
        </div>
        <div className="card card-pad">
          <h3 className="section-title">For Politicians</h3>
          <p className="notice">Respond to citizen concerns and post updates for transparency.</p>
          <ul className="notice">
            <li>Review citizen reports</li>
            <li>Reply and update status</li>
            <li>Publish updates</li>
          </ul>
        </div>
      </div>

      <footer className="footer">About | Contact | Privacy Policy</footer>
    </>
  );
}
