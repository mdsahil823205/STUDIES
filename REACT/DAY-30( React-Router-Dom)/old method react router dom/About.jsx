import React from "react";
import { Link, Outlet } from "react-router-dom";

const About = () => {
  return (
    <div className="page flex-col">
      <h1 className="text-2xl font-bold">About Page</h1>
      <Link to={"details"} className="bg-amber-800">
        show about details
      </Link>
      <div>
        <Outlet />
      </div>
    </div>
  );
};

export default About;