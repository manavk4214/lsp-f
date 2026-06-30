import React from "react";
import { Link, useNavigate } from "react-router-dom";
export default function Navbar() {
  const navigate = useNavigate();
  const loginredirect = () => {
    navigate("/login");
  }

  return (
    <nav>
      <div className="nav_main">
        <h1>
          Learn<span className="accent-letter">X</span>
        </h1>
        <ul>
          <li>
            <Link to="/cources" className="nav_links">
              Courses
            </Link>
          </li>

          <button className="started" onClick={loginredirect}>
            Get Started
            <span>
              <img
                className="button_icon"
                src="https://img.icons8.com/F5F4EB/right"
                alt="blue search icon"
              ></img>
            </span>
          </button>
        </ul>
      </div>
    </nav>
  );
}
