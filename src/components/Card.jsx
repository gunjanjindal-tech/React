import React, { useEffect, useState } from "react";

const CardComponent = () => {
  const [products, setProducts] = useState([]);

  async function getProducts() {
    const response = await fetch("https://dummyjson.com/products");
    const data = await response.json();
    setProducts(data.products);
  }

  useEffect(() => {
    getProducts();
  }, []);

  return (
    <div className="container-xxl my-5 pb-5 my">
      <div className="row g-4 justify-content-center">
        {products.map((product) => (
          <div key={product.id} className="col-12 col-sm-6 col-md-4 col-lg-3 d-flex ">
            <div className="product-card rounded-4 shadow-modern overflow-hidden position-relative w-100 d-flex flex-column">
              {/* Image */}
              <div className="img-wrapper overflow-hidden flex-shrink-0">
                <img
                  src={product.thumbnail}
                  alt={product.title}
                  className="img-fluid product-img"
                />
                <div className="overlay d-flex flex-column justify-content-end p-3">
                  <h5 className="text-white fw-bold mb-1">{product.title}</h5>
                  <p className="text-white fw-semibold mb-2">${product.price}</p>
                </div>
              </div>

              {/* Info + Button */}
              <div className="card-body text-center flex-grow-1 d-flex flex-column justify-content-between">
                <div>
                  <h5 className="fw-bold">{product.title}</h5>
                  <p className="text-primary fw-semibold mb-3">${product.price}</p>
                </div>
                <a
                  href="#buy"
                  className="btn btn-primary rounded-pill btn-hover w-100 mt-auto"
                >
                  Buy Now
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>

      <style jsx>{`
        .shadow-modern {
          transition: transform 0.3s ease, box-shadow 0.3s ease;
        }
        .shadow-modern:hover {
          transform: translateY(-10px);
          box-shadow: 0 25px 60px rgba(0, 0, 0, 0.15);
        }
        .img-wrapper {
          position: relative;
          border-radius: 1rem 1rem 0 0;
        }
        .product-img {
          width: 100%;
          height: 200px;
          object-fit: cover;
          display: block;
          transition: transform 0.5s ease;
        }
        .img-wrapper:hover .product-img {
          transform: scale(1.05);
        }
        .overlay {
          position: absolute;
          bottom: 0;
          left: 0;
          right: 0;
          background: linear-gradient(to top, rgba(0, 0, 0, 0.6), transparent);
          color: #fff;
          opacity: 0;
          transition: opacity 0.3s ease, transform 0.3s ease;
          transform: translateY(20px);
          border-radius: 0 0 1rem 1rem;
        }
        .img-wrapper:hover .overlay {
          opacity: 1;
          transform: translateY(0);
        }
        .btn-hover {
          transition: transform 0.3s ease, box-shadow 0.3s ease;
        }
        .btn-hover:hover {
          transform: translateY(-3px);
          box-shadow: 0 8px 20px rgba(0, 0, 0, 0.2);
        }

        @media (max-width: 576px) {
          .product-img {
            height: 180px;
          }
        }

        @media (max-width: 768px) {
          .product-img {
            height: 200px;
          }
        }
      `}</style>
    </div>
  );
};

export default CardComponent;
