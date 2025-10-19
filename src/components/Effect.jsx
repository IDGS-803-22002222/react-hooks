import React, { useEffect, useState } from "react";

const Effect = () => {
  //estatdo para almacenar los usuarios
  const [users, setUsers] = useState([]);

  //funcion para realizar una peticion a un JsonPlaceholder
  const getUsers = async () => {
    const response = await fetch("https://jsonplaceholder.typicode.com/users");
    const data = await response.json();
    setUsers(data);
  };

  //agregamos useEffect para ejecutar la funcion getUsers
  useEffect(() => {
    getUsers();
  }, []);
  console.log(users);

  return (
    <>
      <div>efects</div>
      {users.map((user) => {
        return (
          <div key={user.id} className="card">
            <div className="card-body"> {user.name}</div>
          </div>
        );
      })}
    </>
  );
};

export default Effect;
