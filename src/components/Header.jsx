import React, { useState } from "react";
import { Link } from "react-router-dom";
import { FaFacebookF, FaInstagram, FaLinkedinIn, FaBars, FaTimes } from "react-icons/fa";

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="bg-light shadow-sm sticky-top">
      <div className="container d-flex align-items-center justify-content-between py-3">
        <Link to="/" className="text-primary fs-3 fw-bold text-decoration-none">
          MyBrand
        </Link>

        {/* Desktop Menu */}
        <nav className="d-none d-lg-flex gap-4">
          <Link to="/" className="text-dark text-decoration-none fw-medium">Home</Link>
          <Link to="/services" className="text-dark text-decoration-none fw-medium">Services</Link>
          <Link to="/about" className="text-dark text-decoration-none fw-medium">About</Link>
          <Link to="/contact" className="text-dark text-decoration-none fw-medium">Contact</Link>
        </nav>

        {/* Social icons */}
        <div className="d-none d-lg-flex gap-3">
          <a href="https://facebook.com" className="text-dark fs-5" target="_blank" rel="noreferrer"><FaFacebookF /></a>
          <a href="https://instagram.com" className="text-dark fs-5" target="_blank" rel="noreferrer"><FaInstagram /></a>
          <a href="https://linkedin.com" className="text-dark fs-5" target="_blank" rel="noreferrer"><FaLinkedinIn /></a>
        </div>

        {/* Mobile menu toggle */}
        <button
          className="btn d-lg-none text-dark fs-5"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <FaTimes /> : <FaBars />}
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <nav className="d-lg-none bg-light shadow-sm px-4 pb-3">
          <Link to="/" className="d-block py-2 text-dark text-decoration-none fw-medium">Home</Link>
          <Link to="/services" className="d-block py-2 text-dark text-decoration-none fw-medium">Services</Link>
          <Link to="/about" className="d-block py-2 text-dark text-decoration-none fw-medium">About</Link>
          <Link to="/contact" className="d-block py-2 text-dark text-decoration-none fw-medium">Contact</Link>
          <div className="d-flex gap-3 mt-2">
            <a href="https://facebook.com" className="text-dark fs-5" target="_blank" rel="noreferrer"><FaFacebookF /></a>
            <a href="https://instagram.com" className="text-dark fs-5" target="_blank" rel="noreferrer"><FaInstagram /></a>
            <a href="https://linkedin.com" className="text-dark fs-5" target="_blank" rel="noreferrer"><FaLinkedinIn /></a>
          </div>
        </nav>
      )}
    </header>
  );
};

export default Header;
