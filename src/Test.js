
import React from "react";

const UserCard = ({ name, email, age }) => {
  return (
    <div
      style={{
        border: "1px solid #ddd",
        borderRadius: "10px",
        padding: "15px",
        margin: "10px",
        boxShadow: "0 2px 5px rgba(0,0,0,0.1)",
        width: "250px",
      }}
    >
      <h2 style={{ margin: "5px 0" }}>{name}</h2>
      <p style={{ margin: "5px 0" }}>
        <strong>Email:</strong> {email}
      </p>
      <p style={{ margin: "5px 0" }}>
        <strong>Age:</strong> {age}
      </p>
    </div>
  );
};

export default UserCard;
