import React from "react";
import { NavLink } from "react-router-dom";

const Navbar = () => {
  return (
    <nav className="navbar navbar-dark bg-dark">
      <NavLink to="/" className="btn btn-outline-primary">
        Home
      </NavLink>
      <NavLink to="/About" className="btn btn-outline-primary">
        About
      </NavLink>
      <NavLink to="/Blog" className="btn btn-outline-primary">
        Blog
      </NavLink>
    </nav>
  );
};

export default Navbar;
