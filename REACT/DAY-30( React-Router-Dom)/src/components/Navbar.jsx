import React from "react";
import { NavLink } from "react-router-dom";

const Navbar = () => {
    const navLinkStyle = ({ isActive }) =>
        isActive
            ? "text-amber-950 font-bold underline"
            : "text-white hover:text-amber-200 transition";

    return (
        <div className="w-full bg-amber-600 p-5 flex justify-center gap-10 text-xl capitalize">
            <NavLink to="/" end className={navLinkStyle}>
                home
            </NavLink>
            <NavLink to="/about" className={navLinkStyle}>
                about
            </NavLink>
            <NavLink to="/contact" className={navLinkStyle}>
                contact
            </NavLink>
            <NavLink to="/help" className={navLinkStyle}>
                help
            </NavLink>
        </div>
    );
};

export default Navbar;