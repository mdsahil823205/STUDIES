import React, { useEffect, useState } from 'react'
import axios from 'axios'
const App = () => {
  const [userData, setUserData] = useState([])
  const getData = async () => {
    const { data } = await axios.get("https://jsonplaceholder.typicode.com/users")
    setUserData(data)
  }


  return (
    <div className="h-screen w-full flex justify-center items-center flex-col">
      <button
        onClick={getData}
        className="px-5 py-2 bg-gray-700 text-white rounded-xl border-2"
      >
        fetch data
      </button>
      <div>
        {userData.map((items, index) => {
          return <p key={index}>
            {items.id}
          </p>
        })}
      </div>
    </div>
  )
}

export default App






// ----------- with create method -------------------------

import React from "react";
import axios from "axios";

const App = () => {
  const api = axios.create({
    baseURL: "https://jsonplaceholder.typicode.com/"
  })
  const getData = async () => {
    const reponse = await api.get("users",)
    console.log(reponse.data)
  };
  return (
    <div className="h-screen w-full flex justify-center items-center flex-col">
      <button
        onClick={getData}
        className="px-5 py-2 bg-gray-700 text-white rounded-xl border-2"
      >
        fetch data
      </button>
    </div>
  );
};

export default App;
