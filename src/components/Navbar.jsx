import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCartShopping } from "@fortawesome/free-solid-svg-icons";
function Navbar({ cartCount }) {
  return (
    <nav className="navbar navbar-expand-lg fixed-top custom-navbar">
      <div className="container mynav-bar">
        <a className="navbar-brand d-flex align-items-center" href="#">
          <img
            src='null'
            alt="Group-2 sound"
            width="35"
            height="35"
            className="me-2"
          />
          <span className="fw-bold brand-text">Decibel Sounds</span>
        </a>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
          aria-controls="navbarNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div
          className="collapse navbar-collapse justify-content-center"
          id="navbarNav"
        >
          <ul className="navbar-nav align-items-lg-center">
            <li className="nav-item me-3">
              <a className="nav-link home-link" href="#">
                Home
              </a>
            </li>

            <li className="nav-item dropdown me-3">
              <a
                className="nav-link dropdown-toggle"
                href="#"
                role="button"
                data-bs-toggle="dropdown"
                aria-expanded="false"
              >
                Shop
              </a>
              <ul className="dropdown-menu">
                <li>
                  <a className="dropdown-item" href="#">
                    Mixers
                  </a>
                </li>
                <li>
                  <a className="dropdown-item" href="#">
                    Speakers
                  </a>
                </li>
                <li>
                  <a className="dropdown-item" href="#">
                    Microphones
                  </a>
                </li>
                <li>
                  <a className="dropdown-item" href="#">
                    Amplifiers
                  </a>
                </li>
                <li>
                  <a className="dropdown-item" href="#">
                    Accessories
                  </a>
                </li>
              </ul>
            </li>

            <li className="nav-item me-3">
              <a className="nav-link" href="#">
                About Us
              </a>
            </li>
            <li className="nav-item me-3">
              <a className="nav-link" href="#">
                Articles
              </a>
            </li>
            <li className="nav-item me-3">
              <a className="nav-link" href="#">
                Contact
              </a>
            </li>

            <li>
              <form className="d-flex search-form">
                <input
                  className="form-control me-2 search-input"
                  type="search"
                  placeholder="Search products..."
                  aria-label="Search"
                />
                <button className="btn btn-search" type="submit">
                  <i className="fa-solid fa-magnifying-glass"></i>
                </button>
              </form>
            </li>
          </ul>
        </div>

        <div className="d-flex align-items-center">
          <div
            className="cart me-3"
            data-bs-toggle="offcanvas"
            data-bs-target="#cartSidebar"
            id="cart"
          >
            <FontAwesomeIcon icon={faCartShopping} />
            <span className="badge bg-danger" id="cartCount">
              {Number(cartCount) || 0}
            </span>
          </div>
          <div className="user-icon">
            <i className="fa-solid fa-user"></i>
          </div>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
