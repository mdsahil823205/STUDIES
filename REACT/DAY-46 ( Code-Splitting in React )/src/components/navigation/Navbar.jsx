import React from "react";
import { NavLink } from "react-router-dom";

const Navbar = () => {
  const linkClass = ({ isActive }) =>
    isActive
      ? "text-amber-400 font-bold border-b-2 border-amber-400 pb-1"
      : "text-white hover:text-gray-300";

  return (
    <nav className=" sticky z-10 top-0 flex bg-orange-500 py-4 capitalize text-xl justify-center items-center gap-7">
      <NavLink to="/" end className={linkClass}>
        home
      </NavLink>
      <NavLink to="/about" className={linkClass}>
        about
      </NavLink>
      <NavLink to="/dashboard" className={linkClass}>
        dashboard
      </NavLink>
      <NavLink to="/product" className={linkClass}>
        product
      </NavLink>
      <NavLink to="/contact" className={linkClass}>
        contact
      </NavLink>
    </nav>
  );
};

export default Navbar;
