import React, { useContext } from "react";
import { AuthContext } from "./File1";   // ✅ fixed import
import "./style.css";                  // ✅ style file in same folder

const Navbar = () => {
  const { user, login, logout } = useContext(AuthContext);

  return (
    <nav className="navbar">
      <h1 className="logo">MyApp</h1>
      {user ? (
        <button className="btn logout" onClick={logout}>Logout</button>
      ) : (
        <button className="btn login" onClick={login}>Login</button>
      )}
    </nav>
  );
};

const Dashboard = () => {
  const { user } = useContext(AuthContext);

  return (
    <div className="dashboard">
      {user ? (
        <h2 className="welcome">Welcome, {user.name} 🎉</h2>
      ) : (
        <h2 className="please">Please log in</h2>
      )}
    </div>
  );
};

export { Navbar, Dashboard };   // ✅ export both
