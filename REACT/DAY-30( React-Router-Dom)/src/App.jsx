import React from "react";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Home from "./components/Home";
import About from "./components/About";
import Contact from "./components/Contact";
import Help from "./components/Help";
import RootLayout from "./RootLayout";
import AboutDetails from "./components/AboutDetails";
import Contactdetails from "./components/Contactdetails";
import axios from "axios";


const useLoader = async () => {
    // using axios
    // const respose = await axios.get("https://jsonplaceholder.typicode.com/users");
    // console.log(respose)
    // return respose.data

    // using fetch
    return await fetch("https://jsonplaceholder.typicode.com/users")
}
console.log(useLoader)
const routed = createBrowserRouter([
    {
        path: "/",
        element: <RootLayout />,
        children: [
            { index: true, Component: Home },
            {
                path: "about",
                Component: About,
                children: [{ path: "details", element: <AboutDetails /> }],
            },
            { path: "contact", element: <Contact />, loader: useLoader },
            { path: "contact/:id", element: <Contactdetails /> },
            { path: "help", element: <Help /> },
        ],
    },
]);
const App = () => {
    return <RouterProvider router={routed} />;
};

export default App;
