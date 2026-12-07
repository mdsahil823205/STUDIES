import React, { useEffect, useState } from 'react'

const Card = () => {
    const [value, setvalue] = useState(0)
    useEffect(() => {
        console.log("card re-render hua")
    }, [])

    return (
        <div>
            <h1>  {value}</h1>
            <button onClick={() => { setvalue(value - 1) }}>decrement</button>
        </div>
    )
}

export default Card