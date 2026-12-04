import React from 'react'
import { useLoaderData } from 'react-router-dom'
const Contact = () => {
  const users = useLoaderData()
  console.log(users)
  return (
    <div className='page flex-col'>
      <h1 className="text-3xl font-bold mb-4">Users List</h1>
      <div className='h-[60%] w-full p-10 text-2xl'>
        {users.map((user) => (
        <p key={user.id}><span className='text-green-400'>{user.id}. </span>{user.name}</p>
      ))}
      </div>
    </div>
  )
}

export default Contact