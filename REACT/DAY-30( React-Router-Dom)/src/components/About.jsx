import React from "react";
import { Link, Outlet } from "react-router-dom";

const About = () => {
  return (
    <>
      <div className="page flex-col">
        about pages
        <Link to="details" className=" bg-amber-300 text-taupe-800 font-bold">show about details </Link>
        <Outlet />
      </div>
    </>
  );
};

export default About;
