import React from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";

import { FaCode, FaPaintBrush, FaMobileAlt } from "react-icons/fa";

const Services = () => {
    return (
        <>
            <Header />
            <div className="container my-5">
                {/* Page Heading */}
                <div className="text-center mb-5">
                    <h1 className="fw-bold">Our Services</h1>
                    <p className="text-muted">We offer a wide range of digital solutions</p>
                </div>

                {/* Service Cards */}
                <div className="row gy-4">
                    <div className="col-md-4">
                        <div className="card h-100 shadow-sm border-0 rounded-4 text-center p-4">
                            <div className="text-primary fs-1 mb-3"><FaCode /></div>
                            <h5 className="fw-bold">Web Development</h5>
                            <p className="text-muted">
                                We build responsive, fast, and scalable websites with the latest technologies.
                            </p>
                        </div>
                    </div>

                    <div className="col-md-4">
                        <div className="card h-100 shadow-sm border-0 rounded-4 text-center p-4">
                            <div className="text-success fs-1 mb-3"><FaPaintBrush /></div>
                            <h5 className="fw-bold">UI/UX Design</h5>
                            <p className="text-muted">
                                Beautiful and intuitive interfaces that ensure a seamless user experience.
                            </p>
                        </div>
                    </div>

                    <div className="col-md-4">
                        <div className="card h-100 shadow-sm border-0 rounded-4 text-center p-4">
                            <div className="text-warning fs-1 mb-3"><FaMobileAlt /></div>
                            <h5 className="fw-bold">Mobile App Development</h5>
                            <p className="text-muted">
                                Native and hybrid mobile apps optimized for performance and usability.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
            <Footer />
        </>
    );
};

export default Services;
