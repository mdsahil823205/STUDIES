import React, { useRef } from "react";
import Input from "./components/Input";
import BeforeInput from "./components/BeforeInput";

const App = () => {
  const inputRef = useRef(null);
  const before19ReactRef = useRef(null);
  return (
    <div>
      <h1>after react 19 forwardRef doesn't use</h1>
      <Input inputRef={inputRef} />
      <button
        onClick={() => {
          inputRef.current.focus();
          inputRef.current.style.backgroundColor = "white";
          inputRef.current.style.color = "black";
        }}
      >
        click
      </button>

      <br />
      <br />
      <h1 className=" capitalize">forward ref before react 19</h1>
      <BeforeInput ref={before19ReactRef} />
      <button
        onClick={() => {
          before19ReactRef.current.focus();
          before19ReactRef.current.style.color = "black";
          before19ReactRef.current.style.backgroundColor = "white";
        }}
      >
        before19react
      </button>
    </div>
  );
};

export default App;
