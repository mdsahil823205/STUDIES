import React from "react";
import Navbar from "./components/Navbar";
import { Navigate, Route, Routes, useNavigate } from "react-router-dom";

import About from "./components/About";
import Contact from "./components/Contact";
import Help from "./components/Help";
import ContactDetails from "./components/ContactDetails";
import Dashboard from "./components/Dashboard";

// Reusable Protected Route Wrapper
const ProtectedRoute = ({ isLoggedin, children }) => {
    return isLoggedin ? children : <Navigate to="/" replace />;
};

const App = () => {
    const navigate = useNavigate();
    const isLoggedin = false;

    function handleClick() {
        navigate(-1);
    }

    return (
        <div className="bg-gray-950 text-white min-h-screen">
            <Navbar />
            <button
                className="p-3 border-2 m-2 rounded-xl cursor-pointer"
                onClick={handleClick}
            >
                go back
            </button>

            <Routes>
                {/* 1. Home route "/" hona zaroori hai kyunki redirect "/" par ho raha hai */}


                {/* 2. Protected Routes */}
                <Route
                    path="/dashboard"
                    element={
                        <ProtectedRoute isLoggedin={isLoggedin}>
                            <Dashboard />
                        </ProtectedRoute>
                    }
                />
                <Route
                    path="/about"
                    element={
                        <ProtectedRoute isLoggedin={isLoggedin}>
                            <About />
                        </ProtectedRoute>
                    }
                />
                <Route
                    path="/contact/:id"
                    element={
                        <ProtectedRoute isLoggedin={isLoggedin}>
                            <ContactDetails />
                        </ProtectedRoute>
                    }
                />

                {/* 3. Public Routes */}
                <Route path="/contact" element={<Contact />} />
                <Route path="/help" element={<Help />} />
            </Routes>
        </div>
    );
};

export default App;