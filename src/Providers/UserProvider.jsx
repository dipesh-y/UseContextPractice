import  { useState } from 'react'
import { Usercontext } from '../Context/UserContext'

const UserProvider = ({children}) => {
 const [user, setUser] = useState({
    name: "Dipesh",
    role: "Student"
  })

    const contextvalue ={
user,
setUser,
    }

    

  return (
   <Usercontext.Provider value={contextvalue}>
    {children}
   </Usercontext.Provider>
  )
}

export default UserProvider