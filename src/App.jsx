import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import Navbar from "./components/Navbar.jsx";
import Home from "./pages/Home.jsx";
import Login from "./pages/Login.jsx";
import CitizenDashboard from "./pages/CitizenDashboard.jsx";
import PoliticianDashboard from "./pages/PoliticianDashboard.jsx";
import Updates from "./pages/Updates.jsx";
import RequireAuth from "./components/RequireAuth.jsx";
import NotFound from "./pages/NotFound.jsx";

export default function App() {
  return (
    <>
      <Navbar />
      <main className="container">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/updates" element={<Updates />} />

          <Route
            path="/citizen"
            element={
              <RequireAuth allow={["citizen"]}>
                <CitizenDashboard />
              </RequireAuth>
            }
          />
          <Route
            path="/politician"
            element={
              <RequireAuth allow={["politician"]}>
                <PoliticianDashboard />
              </RequireAuth>
            }
          />

          <Route path="/404" element={<NotFound />} />
          <Route path="*" element={<Navigate to="/404" replace />} />
        </Routes>
      </main>
    </>
  );
}
