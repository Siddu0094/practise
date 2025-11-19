import { useEffect, useState } from "react"


const useUsers=(id)=>{

    const [users,setusers]=useState([])
    const [user,setuser]=useState(null)
    let url="https://dummyjson.com/users"
    const fetchusers=async()=>{
        if(id){
         const res=await fetch(`${url}/${id}`)
         const data=await res.json()
         console.log(data)
         setuser(data)
              
        }
        else{
            const res=await fetch(`${url}`)
            const data=await res.json()
            console.log(data.users)
            setusers(data.users)
        }
      
    }
    useEffect(()=>{
       fetchusers()
    },[])

   if(id){
    return user
   }
   else{
    return users
   }
}

export default useUsers