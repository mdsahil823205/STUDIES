import React from "react";
import { Outlet } from "react-router-dom";
import Navbar from "./components/navigation/Navbar";

const App = () => {
  return (
    <div>
      <Navbar />
      <div className="p-3">
        <Outlet />
      </div>
    </div>
  );
};

export default App;