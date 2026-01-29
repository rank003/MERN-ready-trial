import { NavLink } from "react-router-dom";

const linkStyle = ({ isActive }) => ({
  padding: "8px 10px",
  borderRadius: "10px",
  border: "1px solid rgba(255,255,255,0.14)",
  background: isActive ? "rgba(255,255,255,0.14)" : "transparent"
});

export default function Navbar() {
  return (
    <div className="nav">
      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
        <strong>Express+React</strong>
        <span className="badge">Vercel-ready</span>
      </div>
      <div className="navlinks">
        <NavLink to="/" style={linkStyle}>Home</NavLink>
        <NavLink to="/about" style={linkStyle}>About</NavLink>
        <NavLink to="/services" style={linkStyle}>Services</NavLink>
        <NavLink to="/projects" style={linkStyle}>Projects</NavLink>
        <NavLink to="/lead" style={linkStyle}>Lead Form</NavLink>
      </div>
    </div>
  );
}
