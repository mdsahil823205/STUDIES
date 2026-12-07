import React, { useEffect, useState } from "react";

const Form = () => {
    const [inputvalue, setinputvalue] = useState(
        localStorage.getItem("value") || "",
    );
    const handlechange = (e) => {
        console.log("children re-render hua")
        setinputvalue(e.target.value);
    };
    useEffect(() => {
        localStorage.setItem("value", inputvalue);

        return () => {
            localStorage.clear()
        }
    }, [inputvalue]);

    return (
        <div>

            <input
                className="border-2"
                type="text"
                value={inputvalue}
                placeholder="enter name"
                onChange={handlechange}
            />
        </div>
    );
};

export default Form;
