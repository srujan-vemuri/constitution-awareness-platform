import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";

import Home from "./pages/Home";
import Login from "./pages/Login";
import CitizenDashboard from "./pages/CitizenDashboard";
import EducatorDashboard from "./pages/EducatorDashboard";
import LegalExpertDashboard from "./pages/LegalExpertDashboard";
import AdminDashboard from "./pages/AdminDashboard";

function App() {
  return (
    <Router>
      <div style={{
  fontFamily: "Arial, sans-serif",
  background: "#f4f6fb",
  minHeight: "100vh"
}}>
        
        <header style={{
          backgroundColor: "#0d47a1",
          color: "white",
          padding: "15px",
          textAlign: "center"
        }}>
          <h1>Constitution Awareness Platform</h1>
        </header>

        <nav style={{
          backgroundColor: "#FF9933",
          padding: "10px",
          textAlign: "center"
        }}>
          <Link to="/" style={{ margin: "15px", color: "white", textDecoration: "none" }}>Home</Link>
          <Link to="/login" style={{ margin: "15px", color: "white", textDecoration: "none" }}>Login</Link>
        </nav>

        <div style={{ padding: "40px", textAlign: "center" }}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/citizen" element={<CitizenDashboard />} />
            <Route path="/educator" element={<EducatorDashboard />} />
            <Route path="/legal" element={<LegalExpertDashboard />} />
            <Route path="/admin" element={<AdminDashboard />} />
          </Routes>
        </div>

      </div>
    </Router>
  );
}

export default App;