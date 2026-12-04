import React from 'react'
import { useParams } from "react-router-dom"
const ContactDetails = () => {
    console.log(useParams())
    const { id } = useParams()

    return (
        <div className='page'>ContactDetails :{id}</div>
    )
}

export default ContactDetails