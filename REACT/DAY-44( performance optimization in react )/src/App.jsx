import React, { useCallback, useMemo, useState } from "react";
import { productData } from "./data";
import Products from "./components/Products";
const App = () => {
  const [message, setMessage] = useState("not selected");
  const [search, setsearch] = useState("");
  const [count, setcount] = useState(0);

  const filterProduct = useMemo(() => {
    const query = search.toLowerCase().trim();
    if (!query) return productData; // Khali search par loop chalane ki zarurat nahi

    return productData.filter(
      (p) => p.toLowerCase().includes(query), // Agar object hai toh p.name.toLowerCase()
    );
  }, [ search]);

  const handleSelect = useCallback((name) => {
    const msg = `${name} is selected`;
    setMessage(msg);
  }, []);

  return (
    <div className="h-screen flex flex-col items-start p-10 gap-3">
      <h1 className="text-center">{count}</h1>
      <button onClick={() => setcount(count + 1)}>increment</button>
      <input
        className="w-100 p-3 border-2"
        type="text"
        value={search}
        onChange={(e) => setsearch(e.target.value)}
        placeholder="search item"
      />
      <Products filterProduct={filterProduct} handleSelect={handleSelect} />
      <h1>select-- {message}</h1>
    </div>
  );
};

export default App;
