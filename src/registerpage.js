import React, { useState } from "react";
import "./registerpage.css"; // ✅ Import CSS

function RegistrationPage() {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [passport, setPassport] = useState("");
  const [age, setAge] = useState("");
  const [error, setError] = useState("");

  const handleRegister = (e) => {
    e.preventDefault();

    if (username.length < 2) {
      setError("⚠️ Username must be at least 2 characters long");
      return;
    }

    if (!email.includes("@")) {
      setError("⚠️ Email must include @ symbol");
      return;
    }

    if (password.length < 8 || !/^[0-9!@#$%^&*]+$/.test(password)) {
      setError(
        "⚠️ Password must be at least 8 characters and contain only numbers & special characters"
      );
      return;
    }

    if (!/^\d{8}$/.test(passport)) {
      setError("⚠️ Passport number must be exactly 8 digits");
      return;
    }

    if (parseInt(age, 10) <= 16) {
      setError("⚠️ Age must be above 16");
      return;
    }

    setError("");
    console.log("✅ Registration Successful!");
    console.log("Username:", username);
    console.log("Email:", email);
    console.log("Password:", password);
    console.log("Passport:", passport);
    console.log("Age:", age);
    alert("Registration Successful!");
  };

  const handleLogin = () => {
    alert("Redirecting to Login Page...");
  };

  return (
    <div className="form-container">
      <h2>Registration Page</h2>
      <form onSubmit={handleRegister}>
        <input
          type="text"
          placeholder="Enter Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />
        <br /><br />

        <input
          type="text"
          placeholder="Enter Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <br /><br />

        <input
          type="password"
          placeholder="Enter Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <br /><br />

        <input
          type="text"
          placeholder="Enter Passport Number"
          value={passport}
          onChange={(e) => setPassport(e.target.value)}
        />
        <br /><br />

        <input
          type="number"
          placeholder="Enter Age"
          value={age}
          onChange={(e) => setAge(e.target.value)}
        />
        <br /><br />

        {error && <p className="error">{error}</p>}

        <button type="submit" className="btn">Register</button>
        &nbsp;&nbsp;
        <button type="button" className="btn secondary" onClick={handleLogin}>
          Login
        </button>
      </form>
    </div>
  );
}

export default RegistrationPage;
