import React, { useState,useEffect } from 'react'
const Productslist = () => {
  const [products,setproducts]=useState([])
  const fetchdata=async()=>{
    const res=await fetch("https://dummyjson.com/products")
    const data=await res.json()
    console.log(data.products)
   setproducts(data.products)
  }
  useEffect(()=>{
    fetchdata()
  }
    ,[])


  return (
    <div className='grid grid-cols-4'>
      {products.map((product)=>{
        return(
            <div key={product.id} className=''>
                <img className='w-48' src={product.images[0]} alt="" />
                <h1 className='font-bold'>{product.title}</h1>
                <h2 className='font-semibold'>category: {product.category}</h2>
                <p className='font-semibold'>Price : Rs {product.price}</p>

            </div>    
        )
      })}
    </div>
  )
}

export default Productslist
