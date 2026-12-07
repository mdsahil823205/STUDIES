import React, { useMemo, useState } from "react";

const Card = () => {
    const [count, setcount] = useState(0);
    const [quantity, setquantity] = useState(1)
    let total = 0;
    function expensiveTask() {
        for (let i = 0; i <= 100000000; i++) {
            total += i;
        }
        return total;
    }
    const memoizeResult = useMemo(() => {
        return expensiveTask();
    }, [quantity])
    console.log(memoizeResult)
    return (
        <div>
            <h2>{memoizeResult}</h2>
            <button onClick={() => setcount(count + 1)}>count : {count}</button>
            <h1>{quantity}</h1>
            <button onClick={() => setquantity((prev) => prev + 1)}>quantiy:{quantity}</button>
        </div>
    );
};

export default Card;
