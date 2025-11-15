import React from 'react'
import {createBrowserRouter,RouterProvider} from 'react-router-dom'
import Home from './components/Home'
import Users from './components/Users'
import Productslist from './components/Productslist'
import Navbar from './components/navbar'
import Layout from './components/Layout'
import Userdetails from './components/Userdetails'
const App = () => {
const  approuter=createBrowserRouter(
 [
  {
    path:'/',
    element:<Layout/>,
    children:[
     {
    path:"/",
    element:<Home/>
  },
  {
    path:"/users",
    element:<Users/>
  },
  {
    path:'/products',
    element:<Productslist/>
  },
 {
   path:"/userdetails/:id",
   element:<Userdetails/>
 }
  
    ]
  },
   
 ]
)

  return (
    <div>
     
     <RouterProvider router={approuter}/>
    </div>
  )
}

export default App
