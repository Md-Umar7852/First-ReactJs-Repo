import React from 'react'
import { Route } from 'react-router-dom'
import { Routes } from 'react-router-dom'
import { BrowserRouter } from 'react-router-dom'
import Navbar from './Navbar'
import Home from './Home'
import Register from './Register'
import RequestBlood from './RequestBlood'
import Inventory from './Inventory'

const App = () => {
  return (
    <>
    <BrowserRouter>
        <Navbar/>
        <Routes>
            <Route path ="/" element={<Home/>}/>
            <Route path="/register" element={<Register/>}/>
            <Route path="/request" element={<RequestBlood/>}/>
            <Route path = "/inventory" element={<Inventory/>}/>
        </Routes>
    </BrowserRouter>
    </>
  )
}

export default App