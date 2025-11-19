// import React, { useEffect } from 'react'
// import { useState } from 'react'
import { useParams } from 'react-router-dom'
import useUsers from '../Customhook/useUser'
const Userdetails = () => {
    const {id}=useParams()

    const user=useUsers(id)

    // const[user,setuser]=useState(null)
    // const Fetchusers=async()=>{
    //     const res=await fetch(`https://dummyjson.com/users/${id}`)
    //     const data=await res.json()
    //     console.log(data)
    //     setuser(data)

    // }
    // useEffect(()=>{
    //     Fetchusers()
    // },[])
    if(!user){
        return <h2>loading...</h2>
    }

  return (
    <div>
      <div>
        <h1>Name:{user.firstName}</h1>
        <p>email:{user.email}</p>
        <p>gender:{user.gender}</p>36
        <p>age:{user.age}</p>
      </div>
    </div>
  )
}

export default Userdetails
