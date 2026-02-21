import React from "react";
import { Navigate } from "react-router-dom";
import { requireRole } from "../lib/auth";

export default function RequireAuth({ allow, children }){
  const res = requireRole(allow);
  if(!res.ok) return <Navigate to="/login" replace />;
  return children;
}
