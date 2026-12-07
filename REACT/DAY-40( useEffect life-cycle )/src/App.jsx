import React, { useEffect, useState } from "react";
import UserData from "./UserData";
const App = () => {
  const [toggle, settoggle] = useState(false);
  useEffect(() => {
    console.log("parents re-render hua");
  }, []);

  return (
    <div className="h-screen w-full p-10 flex justify-center items-center flex-col">
      {toggle && <UserData />}
      <button onClick={() => settoggle((prev) => !prev)}>toggle</button>
    </div>
  );
};

export default App;
