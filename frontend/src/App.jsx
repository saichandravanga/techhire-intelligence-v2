import {
  BrowserRouter as Router,
  Routes,
  Route,
  Link,
  useLocation,
  Navigate,
} from "react-router-dom";

import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import DashboardPage from "./pages/DashboardPage";
import InterviewCoachPage from "./pages/InterviewCoachPage";

/* ================= PREMIUM HEADER ================= */

function NavButton({ to, label }) {
  return (
    <Link
      to={to}
      style={{
        padding: "10px 22px",
        borderRadius: "999px",
        fontSize: "15px",
        fontWeight: "600",
        color: "#0a66c2",
        background: "white",
        border: "1px solid #dbeafe",
        textDecoration: "none",
        boxShadow: "0 4px 12px rgba(37,99,235,0.08)",
        transition: "all 0.2s ease",
      }}
      onMouseEnter={(e) => {
        e.target.style.background =
          "linear-gradient(90deg, #2563eb, #0a66c2)";
        e.target.style.color = "white";
        e.target.style.boxShadow =
          "0 8px 20px rgba(37,99,235,0.25)";
        e.target.style.transform = "translateY(-1px)";
      }}
      onMouseLeave={(e) => {
        e.target.style.background = "white";
        e.target.style.color = "#0a66c2";
        e.target.style.boxShadow =
          "0 4px 12px rgba(37,99,235,0.08)";
        e.target.style.transform = "translateY(0)";
      }}
    >
      {label}
    </Link>
  );
}

function Header() {
  return (
    <header
      style={{
        width: "100%",
        background: "linear-gradient(180deg, #ffffff 0%, #f8fafc 100%)",
        borderBottom: "1px solid #e5e7eb",
      }}
    >
      <div
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          padding: "24px 16px",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "16px",
        }}
      >
        {/* BRAND */}
        <h1
          style={{
            fontSize: "34px",
            fontWeight: "800",
            letterSpacing: "-0.5px",
            background: "linear-gradient(90deg, #0a66c2, #2563eb)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            margin: 0,
          }}
        >
          TechHire Intelligence
        </h1>

        {/* NAV BUTTONS */}
        <nav
          style={{
            display: "flex",
            gap: "14px",
          }}
        >
          <NavButton to="/dashboard" label="Dashboard" />
          <NavButton to="/interview" label="Interview Coach" />
        </nav>
      </div>
    </header>
  );
}

/* ================= APP CONTENT ================= */

function AppContent() {
  const location = useLocation();

  const hideHeader =
    location.pathname === "/login" ||
    location.pathname === "/register";

  return (
    <div style={{ fontFamily: "Inter, system-ui, sans-serif" }}>
      {!hideHeader && <Header />}

      <Routes>
        {/* DEFAULT */}
        <Route path="/" element={<Navigate to="/login" replace />} />

        {/* AUTH */}
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />

        {/* APP */}
        <Route path="/dashboard" element={<DashboardPage />} />
        <Route path="/interview" element={<InterviewCoachPage />} />

        {/* FALLBACK */}
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </div>
  );
}

/* ================= MAIN ================= */

export default function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}
