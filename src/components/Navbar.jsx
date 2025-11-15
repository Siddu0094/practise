import React from 'react'
import { Link } from 'react-router-dom'
const Navbar = () => {
  return (
    <div>
        <div className='flex bg-emerald-400 p-3 w-full items-center justify-between gap-10'>  
      <h1 className='text-2xl font-semibold'> Landing page</h1>
       <ul className='flex text-2xl gap-10  cursor-pointer'>
      <Link to={'/users'}><li>get-user</li></Link>
      <Link to={'/products'}>  <li>get products</li></Link>
       </ul>
    </div>       
      
    </div>
  )
}

export default Navbar