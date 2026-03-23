import React from "react";
import { Link, useLocation } from "react-router-dom";
import "./navbar.css";

const Navbar = () => {
  const location = useLocation();

  return (
    <nav className="navbar">
      <div className="logo">
        🚑 Smart Traffic System
      </div>

      <ul className="nav-links">
        <li>
          <Link
            to="/"
            className={location.pathname === "/" ? "active" : ""}
          >
            Dashboard
          </Link>
        </li>

        <li>
          <Link
            to="/admin"
            className={location.pathname === "/admin" ? "active" : ""}
          >
            Admin Panel
          </Link>
        </li>
      </ul>
    </nav>
  );
};

export default Navbar;