import React from "react";

const withLookCard = (WrapperCard) => {
  return ({ name }) => {
    console.log(name)
    return (
      <div className="p-10 border-2 my-3 bg-amber-500 text-black font-bold">
        <WrapperCard/>
      </div>
    );
  };
};

export default withLookCard;
