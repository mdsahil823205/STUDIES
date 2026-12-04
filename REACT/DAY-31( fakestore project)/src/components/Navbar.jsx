import React from "react";
import { NavLink } from "react-router-dom";

const Navbar = () => {
  function handleIsActive({ isActive }) {
    return isActive
      ? "text-amber-950 font-bold underline"
      : "text-white hover:text-amber-200 transition";
  }

  return (
    <div className="bg-amber-700 px-6 py-3 flex gap-105 items-center text-white">
      <h1 className="text-2xl font-bold">Fake Store</h1>

      <div className="flex gap-8 text-xl capitalize">
        <NavLink to="/" end className={handleIsActive}>
          home
        </NavLink>
        <NavLink to="/product" className={handleIsActive}>
          product
        </NavLink>
      </div>
    </div>
  );
};

export default Navbar;
