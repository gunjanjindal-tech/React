import React from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";


const About = () => {
    return (
        <>
            <Header />
            <div className="container my-5">
                {/* Page Heading */}
                <div className="text-center mb-5">
                    <h1 className="fw-bold">About Us</h1>
                    <p className="text-muted">Who we are and what we do</p>
                </div>

                {/* About Content Section */}
                <div className="row align-items-center mb-5">
                    <div className="col-md-6">
                        <img
                            src="https://www.pwc.com/us/en/careers/us-careers-homepage-pwc_focus-photo_digital-banner_1600x900_33_0058.jpg"
                            alt="About"
                            className="img-fluid rounded-4 shadow-sm"
                        />
                    </div>
                    <div className="col-md-6">
                        <h3 className="fw-semibold">Our Story</h3>
                        <p className="text-muted">
                            We are a passionate team focused on delivering quality digital solutions for businesses of all sizes. Our mission is to create impactful websites and digital experiences that drive growth and engagement.
                        </p>
                    </div>
                </div>

                {/* Mission / Features Section */}
                <div className="row text-center">
                    <div className="col-md-4 mb-4">
                        <h5 className="fw-bold">🚀 Mission</h5>
                        <p className="text-muted">Empowering brands to thrive online through custom web solutions.</p>
                    </div>
                    <div className="col-md-4 mb-4">
                        <h5 className="fw-bold">💡 Vision</h5>
                        <p className="text-muted">To be a leading name in user-first, design-driven digital services.</p>
                    </div>
                    <div className="col-md-4 mb-4">
                        <h5 className="fw-bold">🤝 Values</h5>
                        <p className="text-muted">Integrity, Innovation, and Impact in every project we deliver.</p>
                    </div>
                </div>
            </div>
            <Footer />
        </>
    );
};

export default About;
