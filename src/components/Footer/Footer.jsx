import { NavLink } from "react-router";
import "./Footer.css";

const Footer = () => {
  return (
    <div className="footer-container">
     
      <nav>
        <NavLink to='/'>Facebook</NavLink>
        <NavLink to='/'>Twiter</NavLink>
        <NavLink to='/'>Whats up</NavLink>
        <NavLink to='/'>NetFlix</NavLink>
      </nav>
       <p>@Thank you visiting our website</p>
    </div>
  );
};

export default Footer;
