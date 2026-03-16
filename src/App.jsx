import React, { useEffect, useState } from "react";
import UserCard from "./components/UserCard";
import "./App.css";

function App() {

  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then(res => res.json())
      .then(data => setUsers(data));
  }, []);

  const filteredUsers = users.filter(user =>
    user.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="container">

      <h1>User Directory</h1>

      <input
        type="text"
        placeholder="Search user..."
        className="search"
        onChange={(e) => setSearch(e.target.value)}
      />

      <div className="card-container">
        {filteredUsers.map(user => (
          <UserCard key={user.id} user={user}/>
        ))}
      </div>

    </div>
  );
}

export default App;