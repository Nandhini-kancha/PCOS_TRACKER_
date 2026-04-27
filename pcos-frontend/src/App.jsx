import { useState } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import Symptoms from "./pages/Symptoms"; 
import Cycle from "./pages/Cycle";
import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";
import ExercisePage from "./pages/ExercisePage";

export default function App() {
  const [active, setActive] = useState("Dashboard");
  const token = localStorage.getItem("token");
  const isAuthenticated = !!(token && token !== "null" && token !== "undefined");

  const handleLogout = () => {
    localStorage.removeItem("token");
    window.location.href = "/"; 
  };

  return (
    <Routes>
      { }
      <Route
        path="/"
        element={!isAuthenticated ? <Login /> : <Navigate to="/dashboard" />}
      />
      <Route
        path="/register"
        element={!isAuthenticated ? <Register /> : <Navigate to="/dashboard" />}
      />

      
      <Route
        path="/dashboard"
        element={
          isAuthenticated ? (
            <div className="flex min-h-screen bg-gray-50">
              <Sidebar active={active} setActive={setActive} />
              <div className="flex-1 flex flex-col">
                <Navbar user="User" onLogout={handleLogout} />
                <Dashboard />
              </div>
            </div>
          ) : (
            <Navigate to="/" />
          )
        }
      />

      {}
      <Route
        path="/Symptoms"
        element={
          isAuthenticated ? (
            <div className="flex min-h-screen bg-[#f8f7ff]">
              <Sidebar />
              <div className="flex-1 flex flex-col">
                <Navbar user="User" onLogout={handleLogout} />
                <Symptoms />
              </div>
            </div>
          ) : (
            <Navigate to="/" />
          )
        }
      />

      <Route
        path="/Cycle"
        element={
          isAuthenticated ? (
            <div className="flex min-h-screen bg-[#f8f7ff]">
              <Sidebar />
              <div className="flex-1 flex flex-col">
                <Navbar user="User" onLogout={handleLogout} />
                <Cycle />
              </div>
            </div>
          ) : (
            <Navigate to="/" />
          )
        }
      />

      <Route
  path="/exercise"
  element={
    isAuthenticated ? (
      <div className="flex min-h-screen bg-[#f8f7ff]">
        <Sidebar />
        <div className="flex-1 flex flex-col">
          <Navbar user="User" onLogout={handleLogout} />
          <ExercisePage />
        </div>
      </div>
    ) : (
      <Navigate to="/" />
    )
  }
/>

    </Routes>
  );
}