import { NavLink } from "react-router";
import './Header.css'

const Header = () => {
  return (
    <div className="header">
      <h3>React</h3>
      <div className="link">
        <NavLink to="/">Home</NavLink>
        <NavLink to="/users">Users</NavLink>
        <NavLink to="/posts">Posts</NavLink>
        <NavLink to="/comments">Comments</NavLink>
      </div>
      <input placeholder="Search" type="text" />
    </div>
  );
};

export default Header;
