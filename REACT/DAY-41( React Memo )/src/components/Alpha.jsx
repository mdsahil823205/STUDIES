import React, { memo, useEffect } from "react";

const Alpha = ({data}) => {
    console.log(data)
    useEffect(() => {
        console.log("child re render hua hai");
    });

    return (
        <div>
            <p></p>
            <h1>main hu alpha</h1>
        </div>
    );
};
const enhaceAlpha = memo(Alpha);
export default enhaceAlpha;
