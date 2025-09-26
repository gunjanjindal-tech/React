import React from "react";
import { FaFacebookF, FaInstagram, FaLinkedinIn } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-light shadow-sm mt-5 pt-4 pb-4 ">
      <div className="container d-flex flex-column flex-md-row align-items-center justify-content-between text-center text-md-start gap-3">
        {/* Brand */}
        <div className="text-primary fs-5 fw-bold">
          MyBrand
          <div className="small text-muted fw-normal">&copy; {new Date().getFullYear()} All rights reserved.</div>
        </div>

        {/* Links */}
        <nav className="d-flex gap-3 flex-wrap justify-content-center">
          <a href="#privacy" className="text-dark text-decoration-none small">Privacy Policy</a>
          <a href="#terms" className="text-dark text-decoration-none small">Terms of Service</a>
        </nav>

        {/* Social icons */}
        <div className="d-flex gap-3 justify-content-center">
          <a href="https://facebook.com" className="text-dark fs-5" target="_blank" rel="noreferrer"><FaFacebookF /></a>
          <a href="https://instagram.com" className="text-dark fs-5" target="_blank" rel="noreferrer"><FaInstagram /></a>
          <a href="https://linkedin.com" className="text-dark fs-5" target="_blank" rel="noreferrer"><FaLinkedinIn /></a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
