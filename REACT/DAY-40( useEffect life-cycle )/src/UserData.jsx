import React, { useEffect, useState } from "react";

const UserData = () => {
  const [users, setUsers] = useState(
    () => JSON.parse(localStorage.getItem("userData")) || [],
  );

  useEffect(() => {
    if (users.length === 0) {
      (async () => {
        console.log("API fetch hua - UserData.jsx");
        const response = await fetch(
          "https://jsonplaceholder.typicode.com/users",
        );
        const data = await response.json();

        setUsers(data);
        localStorage.setItem("userData", JSON.stringify(data));
      })();
    }

    // Cleanup function seedha useEffect se return hona chahiye
    return () => {
      console.log("cleanup function - UserData.jsx");
      localStorage.removeItem("userData");
    };
  }, []);

  return (
    <div>
      {users.map((user) => (
        <div key={user.id} className="p-2 border-b">
          {user.name} — {user.email}
        </div>
      ))}
    </div>
  );
};

export default UserData;
