import React from "react";
import { Link } from "react-router-dom";
export default function Navbar() {
  return (
    <nav>
      <div className="nav_main">
        <h1>
          Learn<span className="accent-letter">X</span>
        </h1>
        <ul>
          <li>
            <Link to="/cources" className="nav_links">
              Cources
            </Link>
          </li>
          <li>
            <Link to="/contact" className="nav_links">
              Contact
            </Link>
          </li>
          <li>
            <Link to="/about" className="nav_links">
              About
            </Link>
          </li>
          <button>Sign Up</button>
        </ul>
      </div>
    </nav>
  );
}
