import "./Users.css";
import { Link } from "react-router";

const User = ({ user }) => {
  const { id,name, website, company } = user;

  return (
    <div className="users-container">
      <h2>{name}</h2>
      <p>{website}</p>
      <p>{company.name}</p>

      <Link to={`/users/${id}`}>UserDetails</Link>
    </div>
  );
};

export default User;
