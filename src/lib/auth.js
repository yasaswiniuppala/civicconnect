export function getSession(){
  try{
    return JSON.parse(localStorage.getItem("cc_session") || "null");
  }catch{
    return null;
  }
}

export function loginAs({ role, email }){
  const session = { role, email, at: Date.now() };
  localStorage.setItem("cc_session", JSON.stringify(session));
  return session;
}

export function logout(){
  localStorage.removeItem("cc_session");
}

export function requireRole(allowed){
  const s = getSession();
  if(!s) return { ok:false, reason:"NO_SESSION" };
  if(!allowed.includes(s.role)) return { ok:false, reason:"FORBIDDEN", role:s.role };
  return { ok:true, session:s };
}
