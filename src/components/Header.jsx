import React from "react";
import { Link } from "react-router-dom";
import { FaFacebookF, FaInstagram, FaLinkedinIn } from "react-icons/fa";

const Header = () => {
    return (
        <header className="bg-light shadow-sm py-3" style={{ position: 'sticky', top: 0, zIndex: 1020 }}>
            <div className="container d-flex flex-wrap align-items-center justify-content-between">
                <a href="/" className="text-primary fs-3 fw-bold text-decoration-none">
                    MyBrand
                </a>
                <nav className="d-none d-lg-flex gap-4">
                    <Link to="/" className="text-dark text-decoration-none fw-medium">Home</Link>
                    <Link to="/services" className="text-dark text-decoration-none fw-medium">Services</Link>
                    <Link to="/about" className="text-dark text-decoration-none fw-medium">About</Link>
                    <Link to="/contact" className="text-dark text-decoration-none fw-medium">Contact</Link>
                </nav>
                <div className="d-flex gap-3">
                    <a href="https://facebook.com" className="text-dark fs-5" target="_blank" rel="noreferrer"><FaFacebookF /></a>
                    <a href="https://instagram.com" className="text-dark fs-5" target="_blank" rel="noreferrer"><FaInstagram /></a>
                    <a href="https://linkedin.com" className="text-dark fs-5" target="_blank" rel="noreferrer"><FaLinkedinIn /></a>
                </div>
            </div>
        </header>
    );
};

export default Header;
