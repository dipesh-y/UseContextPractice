import  { useState } from 'react'
import { AdminContext } from '../Context/AdminContext'


const AdminProvider = ({children}) => {
 const [Admin, setAdmin] = useState({
    name: "Dipesh",
    role: "Admin"
  })

    const contextvalueAdmin ={
Admin,
setAdmin,
    }
  return (
   <AdminContext.Provider value={contextvalueAdmin}>
    {children}
   </AdminContext.Provider>
  )
}

export default AdminProvider