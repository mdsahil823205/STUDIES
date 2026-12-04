import axios from "axios"
import { createContext, useContext, useState } from "react"
import api from "../api/Axios"



const NewsCreateContext = createContext()
const apiKey = import.meta.env.VITE_NEWS_API_KEY;
export const ContextProvider = ({ children }) => {
    const [newsData, setNewsData] = useState([])
    const [loading, setLoading] = useState(false)
    const fetchNews = async (query = "india") => {
        try {
            setLoading(true);
            const { data } = await api.get(`?q=${query}&apiKey=${apiKey}`);
            setNewsData(data.articles || []);
        } catch (error) {
            console.error("Error fetching news:", error);
        } finally {
            setLoading(false);
        }
    };
    const value = {
        newsData, setNewsData, loading, setLoading, fetchNews
    }
    return (
        <NewsCreateContext.Provider value={value} >
            {children}
        </NewsCreateContext.Provider>
    )
}

export const useNewsContext = () => {
    return useContext(NewsCreateContext)
}