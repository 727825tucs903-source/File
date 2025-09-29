/*
import React from "react";
import UserCard from "./Test";

const App = () => {
  const users = [
    { name: "Sanjay", email: "sanjays@gmail.com", age: 19 },
    { name: "Sabari", email: "Sabarip@gmail.com", age: 19 },
    { name: "Abi", email: "abix@gmail.com", age: 18 },
  ];

  return (
    <div style={{ display: "flex", gap: "20px", flexWrap: "wrap" }}>
      {users.map((user, index) => (
        <UserCard
          key={index}
          name={user.name}
          email={user.email}
          age={user.age}
        />
      ))}
    </div>
  );
};

export default App;*/

import React from "react";
import { AuthProvider } from "./Test2/File1";    // ✅ provider
import { Navbar, Dashboard } from "./Test2/File2"; // ✅ components
/* import "./styles.css";    */                   // ✅ styles

export default function App() {
  return (
    <AuthProvider>
      <Navbar />
      <Dashboard />
    </AuthProvider>
    //sdjfhkdhsk
  );
}

