import React from "react";
import data from "./data";
import VirtusoList from "./List";
const App = () => {
  return (
    <div className="h-screen bg-gray-950 text-white p-10">
     <h1 className="text-center text-amber-500 text-2xl capitalize underline mb-10"> virtualisation in react using of virtuoso library</h1>
      <VirtusoList data={data} />
    </div>
  );
};

export default App;
