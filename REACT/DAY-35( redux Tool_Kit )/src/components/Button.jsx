import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
    changeValue,
    decrement,
    increment,
} from "../redux/features/counterSlice";

const Button = () => {
    const [values, setvalues] = useState(0);
    const { value } = useSelector((state) => state.counter);
    const dispatch = useDispatch();

    const handleIncrement = () => {
        dispatch(increment());
    };

    const handleDecrement = () => {
        dispatch(decrement());
    };

    const handleChangeByValue = () => {
        dispatch(changeValue(Number(values)));
    };

    return (
        <div>
            <p>{value}</p>
            <button onClick={handleIncrement}>increment</button>
            <button onClick={handleDecrement}>decrement</button>
            <input
                type="number"
                value={values}
                onChange={(e) => setvalues(e.target.value)}
            />
            <button onClick={handleChangeByValue}>changebyvalue</button>
        </div>
    );
};

export default Button;
