import React from "react";
import Navbar from "./components/Navbar";
import CategoryButton from "./components/CategoryButton";
import News from "./pages/News";

export const apiKey = import.meta.env.VITE_NEWS_API_KEY;

const App = () => {
  return (
    <div className="min-h-screen w-full bg-[#141313] text-white">
      <Navbar />
      <CategoryButton />
      <News />
    </div>
  );
};

export default App;