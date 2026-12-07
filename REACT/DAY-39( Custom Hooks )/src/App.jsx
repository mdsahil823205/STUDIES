import React, { useState } from "react";
import { useCounter } from "./hook/useCounter";
import Alpha from "./components/Alpha"
const App = () => {
  const [input, setinput] = useState("");
  const { count, increment, decrement, inputByValue } = useCounter(0);
  console.log(input);
  const AlphaWithCard = (Alpha)
  return (
    <div>
      {count}
      <div className="flex flex-col m-auto ">
        <button onClick={increment}>increment</button>
        <button onClick={decrement}>decrement</button>
        <input
          placeholder="enter number"
          onChange={(e) => setinput(e.target.value)}
          type="number"
          value={input}
        />
        <button onClick={() => inputByValue(Number(input))}>
          set by value
        </button>
      </div>
      <AlphaWithCard />
    </div>
  );
};

export default App;
