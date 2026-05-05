import { Link, Routes, Route } from "react-router-dom";
import "./index.css";

import Home from "./Home";
import About from "./About";
import Education from "./Education";
import Testimonials from "./Testimonials";
import Strategy from "./Strategy";
import Services from "./Services";
import CopyTrading from "./CopyTrading";

function Navbar() {
  return (
    <div className="navbar">
      <div className="logo">
        <div className="logo-box">✓</div>
        <span>PatienceAuto <b>Trading</b></span>
      </div>

      <nav className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/about">About</Link>
        <Link to="/education">Education</Link>
        <Link to="/testimonials">Testimonials</Link>
        <Link to="/strategy">Trading Strategy</Link>
        <Link to="/services">Services</Link>
        <Link to="/copy">Copy Trading</Link>
      </nav>

      <button className="gold-btn">Login</button>
    </div>
  );
}

function App() {
  return (
    <div className="app">
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/education" element={<Education />} />
        <Route path="/testimonials" element={<Testimonials />} />
        <Route path="/strategy" element={<Strategy />} />
        <Route path="/services" element={<Services />} />
        <Route path="/copy" element={<CopyTrading />} />
      </Routes>
    </div>
  );
}

export default App;