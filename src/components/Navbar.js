import React, { useState } from "react";
import logo from "../assets/logo.png";

function Navbar() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-white shadow-sm py-2">
      <div className="container d-flex justify-content-between align-items-center">

        {/* Logo */}
        <a className="navbar-brand d-flex align-items-center m-0" href="/">
          <img
            src={logo}
            alt="logo"
            width="100"
            height="40"
            className="me-2"
          />
          {/* <span className="fw-bold text-dark">Task Manager</span> */}
        </a>

        {/* Login / Logout Button */}
        <div>
          {isLoggedIn ? (
            <button
              className="btn btn-outline-danger btn-sm px-3"
              onClick={() => setIsLoggedIn(false)}
            >
              Logout
            </button>
          ) : (
            <button
              className="btn btn-primary btn-sm px-3"
              onClick={() => setIsLoggedIn(true)}
            >
              Login
            </button>
          )}
        </div>

      </div>
    </nav>
  );
}

export default Navbar;