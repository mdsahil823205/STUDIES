import React, { useEffect } from "react";
import api from "../api/Axios";
import ProductCard from "../components/ProductCard";
import { useNewsContext } from "../context/NewsContext";
import { apiKey } from "../App";
import Loader from "../components/Loader";

const News = () => {
    const { newsData, loading, fetchNews } = useNewsContext();



    useEffect(() => {
        fetchNews()
    }, []);

    if (loading) {
        return (
            <div className="flex justify-center items-center py-20">
                <Loader />
            </div>
        );
    }

    return (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2 sm:gap-4 p-2 sm:p-4">
            {newsData.map((item, index) => (
                <ProductCard key={item.url || index} item={item} />
            ))}
        </div>
    );
};

export default News;