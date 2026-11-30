import React, { useState } from "react";

const App = () => {
  const [data, setdata] = useState([])
  async function getData() {
    const response = await fetch("https://jsonplaceholder.typicode.com/users");
    const responseData = await response.json();
    setdata(responseData)
    console.log(data)
  }
  return (
    <div className="h-screen w-full flex justify-center items-center flex-col">
      <button
        onClick={getData}
        className="px-5 py-2 bg-gray-700 text-white rounded-xl border-2"
      >
        fetch data
      </button>
      <div>{data.map((item, index) => {
        return (
          <div key={index}>
            <p>{item.id}</p>
            <p>{item.name}</p>
          </div>
        )
      })}
      </div>
    </div>
  );
};

export default App;
