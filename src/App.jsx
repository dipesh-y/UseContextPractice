import { useEffect, useState } from 'react'
import { Usercontext } from './Context/UserContext'
import { useContext } from 'react'
import { AdminContext } from './Context/AdminContext'
// import './App.css'

function App() {
  const data = useContext(Usercontext)
  const data1 = useContext(AdminContext)
  
  return (
    <>
      <h1>{data.user.name}</h1>
      <h1>{data1.Admin.role}</h1>
    </>
  )
}

export default App
