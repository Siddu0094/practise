import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'

const Users = () => {
    const [users,setusers]=useState([])



const fetchusers=async()=>{
    const res=await fetch('https://dummyjson.com/users')
  const data=await res.json()
  console.log(data.users)
  setusers(data.users)
}

useEffect(()=>{
    fetchusers()
},[])
 


  return (
    <div>
      <div>
        <ul>
            {users.map((user)=>{
                return (
                    <Link to={`/userdetails/${user.id}`}>
                    <li key={user.id} className='font-semibold'>{user.firstName}</li>
                    </Link>
                )
            })}
        </ul>
      </div>
    </div>
  )
}

export default Users
