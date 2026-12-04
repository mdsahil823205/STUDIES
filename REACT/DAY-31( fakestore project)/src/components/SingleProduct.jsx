import axios from "axios";
import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import Loading from "./Loading";

const SingleProduct = () => {
  const [singleProduct, setsingleProduct] = useState(null);
  const [loading, setloading] = useState(false);
  const { id } = useParams();

  const fetchSingleProduct = async () => {
    setloading(true);
    const { data } = await axios.get(`https://fakestoreapi.com/products/${id}`);
    setsingleProduct(data);
    setloading(false);
  };

  useEffect(() => {
    fetchSingleProduct();
  }, [id]);

  if (loading || !singleProduct) {
    return <Loading />;
  }

  return (
    <div className="single-product-container">
      <div className="single-product-img-box">
        <img
          src={singleProduct.image}
          alt={singleProduct.title}
          className="single-product-img"
        />
      </div>

      <div className="single-product-info">
        <span className="single-product-category">
          {singleProduct.category}
        </span>
        <h1 className="single-product-title">{singleProduct.title}</h1>
        <p className="single-product-desc">{singleProduct.description}</p>
        <p className="single-product-price">${singleProduct.price}</p>
        <p className="single-product-rating">
          ⭐ {singleProduct.rating?.rate} ({singleProduct.rating?.count})
        </p>
      </div>
    </div>
  );
};

export default SingleProduct;