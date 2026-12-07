import React, { useEffect, useState } from "react";
import Alpha from "./components/Alpha";

const App = () => {
  const [count, setcount] = useState(0);
  const [data, setdata] = useState({
    name: "sahil",
    age: 20
  })
  useEffect(() => {
    console.log("parent re-render hua");
  });



  return (
    <div>
      <h1>{count}</h1>
      <button onClick={() => setcount(count + 1)}>increment</button>

      <Alpha data={data} />
    </div>
  );
};

export default App;
