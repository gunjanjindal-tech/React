import React from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";

const About = () => {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        minHeight: "100vh",
      }}
    >
      <Header />
      <main style={{ flexGrow: 1 }}>
        <div className="container my-5">
          {/* Page Heading */}
          <div className="text-center mb-5">
            <h1 className="fw-bold display-5">About Us</h1>
            <p className="text-muted lead">Who we are and what we do</p>
          </div>

          {/* About Content Section */}
          <div className="row align-items-center mb-5 g-4">
            <div className="col-md-6">
              <div className="about-img-wrapper rounded-4 overflow-hidden shadow-modern">
                <img
                  src="https://www.pwc.com/us/en/careers/us-careers-homepage-pwc_focus-photo_digital-banner_1600x900_33_0058.jpg"
                  alt="About"
                  className="img-fluid about-img"
                />
              </div>
            </div>
            <div className="col-md-6">
              <h3 className="fw-semibold mb-3">Our Story</h3>
              <p className="text-muted fs-5">
                We are a passionate team focused on delivering quality digital solutions for businesses of all sizes. Our mission is to create impactful websites and digital experiences that drive growth and engagement.
              </p>
            </div>
          </div>

          {/* Mission / Vision / Values */}
          <div className="row text-center g-4">
            <div className="col-12 col-md-4">
              <div className="card rounded-4 shadow-modern p-4 h-100 hover-up">
                <h5 className="fw-bold mb-2">🚀 Mission</h5>
                <p className="text-muted mb-0">Empowering brands to thrive online through custom web solutions.</p>
              </div>
            </div>
            <div className="col-12 col-md-4">
              <div className="card rounded-4 shadow-modern p-4 h-100 hover-up">
                <h5 className="fw-bold mb-2">💡 Vision</h5>
                <p className="text-muted mb-0">To be a leading name in user-first, design-driven digital services.</p>
              </div>
            </div>
            <div className="col-12 col-md-4">
              <div className="card rounded-4 shadow-modern p-4 h-100 hover-up">
                <h5 className="fw-bold mb-2">🤝 Values</h5>
                <p className="text-muted mb-0">Integrity, Innovation, and Impact in every project we deliver.</p>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />

      <style jsx>{`
        .shadow-modern {
          transition: transform 0.3s ease, box-shadow 0.3s ease;
        }
        .shadow-modern:hover {
          transform: translateY(-8px);
          box-shadow: 0 20px 40px rgba(0,0,0,0.12);
        }
        .hover-up:hover {
          transform: translateY(-6px);
        }
        .about-img-wrapper {
          overflow: hidden;
        }
        .about-img {
          width: 100%;
          height: auto;
          transition: transform 0.5s ease;
        }
        .about-img-wrapper:hover .about-img {
          transform: scale(1.05);
        }
        @media (max-width: 768px) {
          .about-img-wrapper {
            margin-bottom: 1.5rem;
          }
        }
        /* Footer stick to bottom only for screens wider than 1060px */
        @media (min-width: 1060px) {
          main {
            flex-grow: 1;
          }
        }
      `}</style>
    </div>
  );
};

export default About;
