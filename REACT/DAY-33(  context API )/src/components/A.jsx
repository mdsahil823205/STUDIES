import React from "react";
import { UseMyContexts } from "../context/DataContext";

const A = () => {
    const { setcount } = UseMyContexts()
    // console.log(setcount())
    return (
        <div>
            <button className='button' onClick={() => setcount((prev) => prev + 1)}>increment</button>
        </div>
    );
};

export default A;
