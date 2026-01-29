import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar.jsx";
import "./styles.css";

import Home from "./pages/Home.jsx";
import About from "./pages/About.jsx";
import Services from "./pages/Services.jsx";
import Projects from "./pages/Projects.jsx";
import LeadForm from "./pages/LeadForm.jsx";

export default function App() {
  return (
    <>
      <Navbar />
      <div className="container">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Services />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/lead" element={<LeadForm />} />
          <Route
            path="*"
            element={
              <div className="card">
                <h2>404</h2>
                <p className="small">That page does not exist.</p>
              </div>
            }
          />
        </Routes>
      </div>
    </>
  );
}
