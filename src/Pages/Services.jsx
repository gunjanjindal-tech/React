import React from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { FaCode, FaPaintBrush, FaMobileAlt, FaArrowRight } from "react-icons/fa";

const servicesData = [
  {
    icon: <FaCode />,
    title: "Web Development",
    description:
      "We build responsive, fast, and scalable websites with the latest technologies.",
    color: "linear-gradient(135deg, #6a11cb 0%, #2575fc 100%)",
  },
  {
    icon: <FaPaintBrush />,
    title: "UI/UX Design",
    description:
      "Beautiful and intuitive interfaces that ensure a seamless user experience.",
    color: "linear-gradient(135deg, #f7971e 0%, #ffd200 100%)",
  },
  {
    icon: <FaMobileAlt />,
    title: "Mobile App Development",
    description:
      "Native and hybrid mobile apps optimized for performance and usability.",
    color: "linear-gradient(135deg, #ff512f 0%, #dd2476 100%)",
  },
];

const Services = () => {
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
            <h1 className="fw-bold">Our Services</h1>
            <p className="text-muted">We deliver modern digital solutions for your business</p>
          </div>

          {/* Service Cards */}
          <div className="row g-4 justify-content-center">
            {servicesData.map((service, index) => (
              <div key={index} className="col-12 col-md-6 col-lg-4 d-flex">
                <div
                  className="service-card rounded-4 shadow-modern w-100 p-4 d-flex flex-column justify-content-between"
                  style={{ background: "#fff", position: "relative", overflow: "hidden" }}
                >
                  {/* Gradient icon circle */}
                  <div
                    className="icon-wrapper mb-3 mx-auto d-flex align-items-center justify-content-center rounded-circle"
                    style={{ background: service.color, width: "80px", height: "80px" }}
                  >
                    <span className="text-white fs-2">{service.icon}</span>
                  </div>

                  {/* Content */}
                  <div className="text-center">
                    <h5 className="fw-bold mb-2">{service.title}</h5>
                    <p className="text-muted mb-4">{service.description}</p>
                    <a href="#learn" className="btn btn-outline-primary btn-hover px-4">
                      Learn More <FaArrowRight className="ms-2" />
                    </a>
                  </div>

                  {/* Decorative gradient overlay */}
                  <div className="gradient-overlay"></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>
      <Footer />

      <style jsx>{`
        .service-card {
          transition: transform 0.4s ease, box-shadow 0.4s ease;
          position: relative;
        }
        .service-card:hover {
          transform: translateY(-10px);
          box-shadow: 0 25px 60px rgba(0, 0, 0, 0.15);
        }
        .icon-wrapper {
          transition: transform 0.5s ease;
        }
        .service-card:hover .icon-wrapper {
          transform: scale(1.2) rotate(10deg);
        }
        .btn-hover {
          transition: all 0.3s ease;
        }
        .btn-hover:hover {
          transform: translateY(-3px);
          box-shadow: 0 8px 20px rgba(0, 0, 0, 0.2);
        }
        .gradient-overlay {
          position: absolute;
          top: -50%;
          left: -50%;
          width: 200%;
          height: 200%;
          background: radial-gradient(circle at center, rgba(255,255,255,0.05) 0%, transparent 70%);
          pointer-events: none;
          transition: transform 0.5s ease;
        }
        .service-card:hover .gradient-overlay {
          transform: rotate(15deg);
        }
        @media (max-width: 768px) {
          .icon-wrapper {
            width: 60px !important;
            height: 60px !important;
          }
          .icon-wrapper span {
            font-size: 1.5rem !important;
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

export default Services;
