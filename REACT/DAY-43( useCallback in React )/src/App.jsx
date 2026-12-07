import React, { useCallback, useState } from "react";
import Child from "./components/Child";

const App = () => {
  const [count, setcount] = useState(0);
  const [data, setdata] = useState("sahil");
  console.log("main hu parent main render ho raha hu");

  const handleClick = useCallback((name) => {
    console.log("main hu count ", count,name);
  }, []);

  return (
    <div>
      useCallback
      <div>
        <button onClick={() => setcount(count + 1)}>count :{count}</button>
        <Child data={handleClick} />
      </div>
    </div>
  );
};

export default App;
