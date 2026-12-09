
import { useState } from "react";
import {
  BrowserRouter,
  Routes,
  Route
} from "react-router-dom";

import Sidebar from "./components/Sidebar";
import Navbar from "./components/Navbar";
import Dashboard from "./pages/Dashboard";
import Employees from "./pages/Employees";
import Settings from "./pages/Settings";
import Attendance from "./pages/Attendance";



import "./App.css";

function PlaceholderPage({ title }) {
  return (
    <div className="placeholder-page">
      <h1>{title}</h1>
      <p>This module will be developed in the next phase.</p>
    </div>
  );
}

function Layout() {

  const [isOpen, setIsOpen] = useState(false);

  return (

    <div className="app-layout">

      <Sidebar
        isOpen={isOpen}
        closeSidebar={() => setIsOpen(false)}
      />

      <div className="main-area">

        <Navbar
          onMenuClick={() => setIsOpen(true)}
        />

        <div className="page-content">

          <Routes>

            <Route path="/" element={<Dashboard />} />

            <Route path="/employees" element={<Employees />} />

            <Route path="/attendance" element={<Attendance />} />

            <Route path="/settings" element={<Settings />} />

          </Routes>

        </div>

      </div>

    </div>

  );
}

function App() {

  return (
    <BrowserRouter>
      <Layout />
    </BrowserRouter>
  );

}

export default App;
