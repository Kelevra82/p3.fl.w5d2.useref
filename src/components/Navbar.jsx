import React from "react";
import { Link } from "react-router-dom";

export const Navbar = () => {
  return (
    <>
      <nav className="navbar navbar-expand-sm bg-dark navbar-dark">
        <div className="container-fluid">
          <div className="navbar-nav">
            <Link
              className="nav-link"
              to="/"
            >
              Home
            </Link>
            <Link
              className="nav-link"
              to="/login"
            >
              Login
            </Link>
          </div>
        </div>
      </nav>
    </>
  );
};
