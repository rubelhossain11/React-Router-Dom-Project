import { Suspense, useState } from "react";
import { Link, useNavigate } from "react-router";
import UserDetails2 from "../UserDetails2/UserDetails2";
import "./Users.css";

const User = ({ user }) => {
  const { id, name, website, company } = user;

  const userPromise = fetch(
    `https://jsonplaceholder.typicode.com/users/${id}`,
  ).then((res) => res.json());

  const navigate = useNavigate();

  const handleNavigate = () => {
    navigate("/comments");
  };

  const [showInfo, setShowInfo] = useState(false);

  return (
    <div className="users-container">
      <h2>{name}</h2>
      <p>{website}</p>
      <p>{company.name}</p>

      <Link to={`/users/${id}`}>UserDetails</Link>

      <button onClick={handleNavigate}>Details of:{id}</button>
      <br />
      <br />

      <button onClick={() => setShowInfo(!showInfo)}>
        {showInfo ? "Hide" : "Show"} Info
      </button>

      {showInfo && (
        <Suspense fallback={<span>Loading.....</span>}>
          <UserDetails2 userPromise={userPromise}></UserDetails2>
        </Suspense>
      )}
    </div>
  );
};

export default User;
