import React from 'react'
import { useParams } from 'react-router-dom'

const Contactdetails = () => {
    const {id} = useParams()
    return (
        <div className='page'>Contactdetails for {id}</div>
    )
}

export default Contactdetails