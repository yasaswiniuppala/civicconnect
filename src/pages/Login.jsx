import React, { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { loginAs } from "../lib/auth";

export default function Login(){
  const nav = useNavigate();
  const [email, setEmail] = useState("citizen@example.com");
  const [password, setPassword] = useState("password");
  const [role, setRole] = useState("citizen");

  const hint = useMemo(() => {
    if(role === "citizen") return "Goes to Citizen Dashboard";
    if(role === "politician") return "Goes to Politician Dashboard";
    return "Demo role";
  }, [role]);

  function onSubmit(e){
    e.preventDefault();
    loginAs({ role, email });
    if(role === "politician") nav("/politician");
    else nav("/citizen");
  }

  return (
    <div style={{display:"grid", placeItems:"center", minHeight:"75vh"}}>
      <div className="card" style={{width: 420}}>
        <div className="card-pad">
          <h2 style={{margin:"6px 0 4px", fontSize:24}}>Login to CivicConnect</h2>
          <p className="notice" style={{marginTop:0}}>Prototype login — no real authentication. {hint}</p>

          <form className="form" onSubmit={onSubmit}>
            <div className="field">
              <div className="label">Email</div>
              <input value={email} onChange={(e)=>setEmail(e.target.value)} placeholder="example@email.com" />
            </div>

            <div className="field">
              <div className="label">Password</div>
              <input type="password" value={password} onChange={(e)=>setPassword(e.target.value)} placeholder="••••••••" />
            </div>

            <div className="field">
              <div className="label">Role</div>
              <select value={role} onChange={(e)=>setRole(e.target.value)}>
                <option value="citizen">Citizen</option>
                <option value="politician">Politician</option>
              </select>
            </div>

            <button className="btn btn-primary" style={{width:"100%", height:48}} type="submit">
              Sign In
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
