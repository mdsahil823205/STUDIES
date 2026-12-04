import axios from "axios";
import React, { useEffect, useState } from "react";
import ProductCard from "./ProductCard";
import Loading from "./Loading";

const Product = () => {
  const [productData, setproductData] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchProduct = async () => {
    setLoading(true);
    const { data } = await axios.get("https://fakestoreapi.com/products");
    setproductData(data);
    setLoading(false);
  };

  useEffect(() => {
    fetchProduct();
  }, []);

  return (
    <div>
      {loading ? (
        <Loading />
      ) : (
        <div className="product-grid">
          {productData.map((item) => {
            return <ProductCard key={item.id} item={item} />;
          })}
        </div>
      )}
    </div>
  );
};

export default Product;