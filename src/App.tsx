import { useState, useEffect } from "react";
import { createPortal } from "react-dom";
import "./App.css";
type User = {
  id: number;
  name: string;
  username: string;
  address: {
    street: string;
    suite: string;
    city: string;
    zipcode: string;
    geo: {
      lat: string;
      lng: string;
    };
  };
};

function App() {
  const [users, setUsers] = useState<User[]>([]);
  const [user, setUser] = useState<User | null>(null);

  function fetchUser(
    event: React.MouseEvent<HTMLButtonElement>,
    userId: number
  ) {
    async function fetchData() {
      const userResponse = await fetch(
        `https://jsonplaceholder.typicode.com/users/${userId}`
      );
      const user: User = await userResponse.json();
      setUser(user);
    }
    fetchData();
  }
  useEffect(() => {
    async function fetchData() {
      fetch("https://jsonplaceholder.typicode.com/users")
        .then((response) => response.json())
        .then((data) => setUsers(data));
    }
    fetchData();
  }, []);
  return (
    <>
      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Username</th>
            <th>Address</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {users.map((user: User) => (
            <tr key={user.id}>
              <td>{user.name}</td>
              <td>{user.username}</td>
              <td>
                {user.address.street},{user.address.suite},{user.address.city},
                {user.address.zipcode} {user.address.geo.lat},
                {user.address.geo.lng}
              </td>
              <td>
                <button onClick={(event) => fetchUser(event, user.id)}>
                  View
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      {user &&
        createPortal(
          <ViewUser user={user} setUser={setUser} />,
          document.getElementById("modal")!
        )}
    </>
  );
}

function ViewUser({
  user,
  setUser,
}: {
  user: User;
  setUser: (user: User | null) => void;
}) {
  return (
    <div className="modal-backdrop">
      <div className="modal-content">
        <h3>User Details: </h3>
        <div className="field-group">
          <label>Name: </label>
          <div>{user.name}</div>
        </div>
        <div className="field-group">
          <label>Username: </label>
          <div>{user.username}</div>
        </div>
        <div className="field-group">
          <label>Address: </label>
          <div>
            {user.address.street},{user.address.suite},{user.address.city},
            {user.address.zipcode}
          </div>
        </div>
        <div className="field-group">
          <label>Latitude: </label>
          <div>{user.address.geo.lat}</div>
        </div>
        <div className="field-group">
          <label>Longitude: </label>
          <div>{user.address.geo.lng}</div>
        </div>
        <button style={{ marginTop: "10px" }} onClick={() => setUser(null)}>
          Close
        </button>
      </div>
    </div>
  );
}
export default App;
