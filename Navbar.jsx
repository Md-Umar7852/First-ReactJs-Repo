import React from 'react'
import {Link} from 'react-router-dom'

const Navbar = () => {
  return (
    <>
    <nav>
        <ul>
            <li link = "/">Home</li>
            <li link  = "/register">Register As Donor</li>
            <li link  = "/request">Request For Blood</li>
            <li link  = "/inventory">Blood Inventory</li>
        </ul>
    </nav>
    </>
  )
}

export default Navbar