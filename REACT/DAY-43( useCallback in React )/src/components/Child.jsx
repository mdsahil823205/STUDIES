import React, { memo, useMemo } from "react";

const Child = ({ data }) => {
  console.log("main hu child mujhe re render kiya gaya hai");
  return (
    <div>
      Child
      <button onClick={() => data("haider")}>change</button>
    </div>
  );
};

export default memo(Child);
