import React from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";

const Contact = () => {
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
          {/* Heading */}
          <div className="text-center mb-5">
            <h1 className="fw-bold">Contact Us</h1>
            <p className="text-muted">We'd love to hear from you</p>
          </div>

          {/* Contact Form + Info */}
          <div className="row">
            {/* Contact Form */}
            <div className="col-md-7">
              <form>
                <div className="mb-3">
                  <label htmlFor="name" className="form-label fw-semibold">
                    Name
                  </label>
                  <input
                    type="text"
                    className="form-control rounded-3"
                    id="name"
                    placeholder="Your Name"
                  />
                </div>
                <div className="mb-3">
                  <label htmlFor="email" className="form-label fw-semibold">
                    Email
                  </label>
                  <input
                    type="email"
                    className="form-control rounded-3"
                    id="email"
                    placeholder="you@example.com"
                  />
                </div>
                <div className="mb-3">
                  <label htmlFor="message" className="form-label fw-semibold">
                    Message
                  </label>
                  <textarea
                    className="form-control rounded-3"
                    id="message"
                    rows="5"
                    placeholder="Your message..."
                  ></textarea>
                </div>
                <button type="submit" className="btn btn-primary rounded-pill">
                  Send Message
                </button>
              </form>
            </div>

            {/* Contact Info */}
            <div className="col-md-5 mt-5 mt-md-0">
              <div className="bg-light p-4 rounded-4 shadow-sm">
                <h5 className="fw-bold mb-3">Get in Touch</h5>
                <p className="mb-2">
                  <strong>Email:</strong> contact@yourbrand.com
                </p>
                <p className="mb-2">
                  <strong>Phone:</strong> +91 12345 67890
                </p>
                <p className="mb-0">
                  <strong>Location:</strong> New Delhi, India
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />

      <style jsx>{`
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

export default Contact;
