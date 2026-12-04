import React from 'react'
import { UseMyContexts } from '../context/DataContext'

const B = () => {
    const { setcount } = UseMyContexts()
    return (
        <div className='button' onClick={() => setcount((prev) => prev - 1)}>decrement</div>
    )
}

export default B