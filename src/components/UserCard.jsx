import React from "react";

function UserCard({ user }) {

  return (
    <div className="card">

      <h3>{user.name}</h3>

      <p>
        <strong>Email:</strong> {user.email}
      </p>

      <p>
        <strong>Phone:</strong> {user.phone}
      </p>

    </div>
  );
}

export default UserCard;