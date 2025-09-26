import React from "react";
import { FaFacebookF, FaInstagram, FaLinkedinIn } from "react-icons/fa";

const Footer = () => {
    return (
        <footer className="bg-light shadow-sm py-4 mt-5  " style={{ position: 'sticky', bottom: 0, zIndex: 1020 }}>
            <div className="container d-flex flex-wrap align-items-center justify-content-between">
                {/* Left: Brand & Copyright */}
                <div className="text-primary fs-4 fw-bold">
                    MyBrand
                    <div className="small text-muted fw-normal">&copy; {new Date().getFullYear()} All rights reserved.</div>
                </div>

                {/* Center: Links */}
                <nav className="d-none d-lg-flex gap-4">
                    <a href="#privacy" className="text-dark text-decoration-none small">Privacy Policy</a>
                    <a href="#terms" className="text-dark text-decoration-none small">Terms of Service</a>
                </nav>

                {/* Right: Social icons */}
                <div className="d-flex gap-3">
                    <a href="https://facebook.com" className="text-dark fs-5" target="_blank" rel="noreferrer"><FaFacebookF /></a>
                    <a href="https://instagram.com" className="text-dark fs-5" target="_blank" rel="noreferrer"><FaInstagram /></a>
                    <a href="https://linkedin.com" className="text-dark fs-5" target="_blank" rel="noreferrer"><FaLinkedinIn /></a>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
