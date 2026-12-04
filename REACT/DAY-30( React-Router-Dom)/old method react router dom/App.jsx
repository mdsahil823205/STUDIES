import React from "react";
import Navbar from "./components/Navbar";
import { Navigate, Route, Routes, useNavigate } from "react-router-dom";
import About from "./components/About";
import Contact from "./components/Contact";
import Help from "./components/Help";
import ContactDetails from "./components/ContactDetails"
import Dashboard from "./components/Dashboard";
import AboutDetails from "./components/AboutDetails";
const App = () => {
    // useNavigate()
    const navigate = useNavigate()
    function handleClick() {
        navigate(-1)
    }
    const isLoggedin = true;
    // !isLoggedin && navigate("/")
    return (
        <div className="bg-gray-950 text-white min-h-screen">
            <Navbar />
            <button className="p-3 border-2 m-2 rounded-xl cursor-pointer" onClick={handleClick}>go back</button>
            <Routes>
                <Route path="/dashboard" element={isLoggedin ? <Dashboard /> : <Navigate to={"/"} replace={true} />} />
                {/* nested Routing */}
                <Route path="/about" element={isLoggedin ? <About /> : <Navigate to={"/"} replace={true} />}>
                    <Route path="details" element={<AboutDetails />} />
                </Route>

                <Route path="/contact" element={<Contact />} />
                {/* dynamic routing */}
                <Route path="/contact/:id" element={isLoggedin ? <ContactDetails /> : <Navigate to={"/"} replace={true} />} />
                <Route path="/help" element={<Help />} />
            </Routes>
        </div>
    );
};

export default App;
