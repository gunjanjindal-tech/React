import React, { useEffect, useState } from "react";

const CardComponent = () => {
    const [products, setProducts] = useState([]);
    async function getProducts() {
        const response = await fetch("https://dummyjson.com/products");
        const data = await response.json();
        setProducts(data.products)
    }

    useEffect(
        () => {
            getProducts()
        }, []
    )
    return (


        <div className="container-xxl">
            <div className="row">
                {
                    products.map((data, index) => {
                        return (
                            <div className="card shadow col-4 border-0 rounded-4 mt-4 mb-4 ms-4 me-2" style={{ width: "400px" }} >
                                <div>
                                    <img
                                        src={data.thumbnail}
                                        className="card-img-top rounded-top-4"
                                        alt="Product"
                                    />
                                    <div className="card-body">
                                        <h5 className="card-title">{data.title}</h5>
                                        <p className="card-text text-muted mb-2">{data.price}</p>
                                        <a href="#buy" className="btn btn-primary w-100 rounded-pill">
                                            Buy Now
                                        </a>
                                    </div>
                                </div>
                            </div>
                        )
                    })
                }

            </div>
        </div>




    );
};

export default CardComponent;
