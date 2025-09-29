import React from "react";
import UserCard from "./Test";

const Test1 = () => {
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
export default Test1;