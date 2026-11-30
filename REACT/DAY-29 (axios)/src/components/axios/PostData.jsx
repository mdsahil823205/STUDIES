import axios from "axios";
import React from "react";

const App = () => {
    const getData = async () => {
        const { data } = await axios.get(
            "https://6b0c42584c1437f1e51507d0.mockapi.io/users",
        );
        console.log(data);
    };
    const postData = async () => {
        const userdata = {
            name: "sahil",
            age: 20,
            city: "chennai"
        }
        const { data } = await axios({
            method: "post",
            baseURL: "https://6b0c42584c1437f1e51507d0.mockapi.io/",
            url: "users",
            data: userdata
        });
        console.log(data);
    };
    return (
        <div className="h-screen w-full flex justify-center items-center flex-col">
            <button
                onClick={getData}
                className="px-5 py-2 bg-gray-700 text-white rounded-xl border-2"
            >
                fetch data
            </button>
            <button
                onClick={postData}
                className="px-5 py-2 bg-gray-700 text-white rounded-xl border-2"
            >
                post data
            </button>
        </div>
    );
};

export default App;


//---------------- post data using create method -------------------------

import axios from "axios";
import React from "react";
const api = axios.create({
    baseURL: "https://6b0c42584c1437f1e51507d0.mockapi.io/",
})
const App = () => {
    const getData = async () => {
        const { data } = await api.get("users")
        console.log(data);
    };
    const postData = async () => {
        const userdata = {
            name: "sahil",
            age: 20,
            city: "chennai"
        }
        const { data } = await api.post("users", userdata)
        console.log(data);
    };
    return (
        <div className="h-screen w-full flex justify-center items-center flex-col">
            <button
                onClick={getData}
                className="px-5 py-2 bg-gray-700 text-white rounded-xl border-2"
            >
                fetch data
            </button>
            <button
                onClick={postData}
                className="px-5 py-2 bg-gray-700 text-white rounded-xl border-2"
            >
                post data
            </button>
        </div>
    );
};

export default App;
