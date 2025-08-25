import React, { useState } from "react";
import "../styles/Login.css";

function Signup() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSignup = (e) => {
    e.preventDefault();
    alert(`Account created for ${name}`);
  };

  return (
    <div className="auth-container">
      <h1>Sign Up</h1>
      <form onSubmit={handleSignup}>
        <input type="text" placeholder="Full Name" value={name} 
          onChange={(e) => setName(e.target.value)} required />
        <input type="email" placeholder="Email" value={email} 
          onChange={(e) => setEmail(e.target.value)} required />
        <input type="password" placeholder="Password" value={password} 
          onChange={(e) => setPassword(e.target.value)} required />
        <button type="submit">Sign Up</button>
      </form>
      <p>Already have an account? <a href="/login">Login here</a></p>
    </div>
  );
}

export default Signup;
