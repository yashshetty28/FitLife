import React from "react";
import { Link } from "react-router-dom";
import "./Navbar.css";

function Navbar() {
  return (
    <nav className="navbar">
      <h2 className="logo">FitLife</h2>
      <ul>
        <li><Link to="/">Home</Link></li>
        <li><Link to="/bmi">BMI Calculator</Link></li>
        <li><Link to="/diet">Diet Planner</Link></li>
        <li><Link to="/workout">Workout Planner</Link></li>
      </ul>
      <div className="auth-buttons">
        <Link to="/login" className="btn">Login</Link>
        <Link to="/signup" className="btn btn-outline">Sign Up</Link>
      </div>
    </nav>
  );
}

export default Navbar;
