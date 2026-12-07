import { useState } from "react";

export const useCounter = (initialValue) => {
    const [count, setcount] = useState(initialValue);
    const increment = () => {
        setcount((prev) => prev + 1);
    };
    const decrement = () => {
        setcount((prev) => prev - 1);
    };
    const inputByValue = (value) => {
        setcount(value)
    }
    return {
        count,
        increment,
        decrement,
        inputByValue
    };
};
