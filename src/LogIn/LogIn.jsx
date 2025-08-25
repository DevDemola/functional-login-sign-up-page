import React, { useState } from "react";
import "./Login.css";
const LogIn = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const HandleClick=()=>{
    console.log(email,password)
  }
  return (
    <div className="login-container">
      <h1>LOG IN</h1>
      <p>Don't have an account? sign up</p>
      <div className="login-wrapper">
        <input
          type="text"
          placeholder="EMAIL"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => {
            setPassword(e.target.value);
          }}
        />
        <button className="btn" onClick={HandleClick}>Submit</button>
      </div>
    </div>
  );
};

export default LogIn;
