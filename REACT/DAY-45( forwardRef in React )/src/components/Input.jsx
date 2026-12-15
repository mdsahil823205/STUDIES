import React from 'react'

const Input = ({ inputRef }) => {
    return (
        <div>
            <input
                className=" block"
                ref={inputRef}
                type="text"
                placeholder="enter name"
            />
        </div>
    )
}

export default Input