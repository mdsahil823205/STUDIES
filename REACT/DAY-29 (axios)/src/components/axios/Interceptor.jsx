import React, { useEffect } from "react";
import axios from "axios";

const api = axios.create({
    baseURL: "https://jsonplaceholder.typicode.com/",
    headers: {
        Authorization: "Bearer my-token-123",
    },
});
// yeh har request ke liye chalega aur isme 2 function hota hai ek fullfill ka liye aur ek error ke liye
api.interceptors.request.use(
    (config) => {
        // console.log("config request", config);
        // config.headers.Authorization = "hello"

        // console.log("token request", config.headers.Authorization);
        return config;
    },
    (error) => {
        Promise.reject(error);
    },
);

api.interceptors.response.use(
    (config) => {
        config.status = 201;
        config.statusText = "response";
        console.log("resposnse", config);
        console.log(config.status);
        return config;
    },
    (error) => {
        Promise.reject(error);
    },
);

const App = () => {
    const getData = async () => {
        const resonse = await api.get("/users");
        // console.log(resonse);
    };
    useEffect(() => {
        getData();
    }, []);
    return (
        <div>
            <button onClick={getData}>fetch data</button>
        </div>
    );
};

export default App;
