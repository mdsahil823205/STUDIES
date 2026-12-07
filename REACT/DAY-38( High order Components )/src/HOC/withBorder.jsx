import React from "react";

const withBorder = (WrapperBorder) => {
    return () => {
        return <div className="border-2 p-2 my-2"><WrapperBorder /></div>;
    };
};

export default withBorder;
