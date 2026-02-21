import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { getSession, logout } from "../lib/auth";

export default function Navbar(){
  const nav = useNavigate();
  const session = getSession();

  function onLogout(){
    logout();
    nav("/");
  }

  return (
    <header className="nav">
      <div className="nav-inner">
        <Link to="/" className="brand">CivicConnect</Link>
        <nav className="nav-links">
          <Link to="/updates">View Updates</Link>
          {!session ? (
            <Link to="/login">Login</Link>
          ) : (
            <>
              <span className="pill">{session.role} • {session.email}</span>
              <button className="btn" onClick={onLogout}>Logout</button>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}
