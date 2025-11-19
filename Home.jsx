import React from 'react'
import { Link } from 'react-router-dom'

const Home = () => {
  return (
    <>
    <div style = {styles.container}>
        <h1 styel= {styles.title}>Welcome to the Blood Bank</h1>
        <p style={styles.description}>
            Our mission is to connect blood donors with those in need.
            Register as donor or request blood easily.
        </p>
        <div style={styles.buttonContainer}>
            <Link to ="/Register" style={styles.button}>
                Register As Donor
            </Link>
            <Link to = "/request" style={styles.button}>
            Request For Blood
            </Link>
            <Link to = "/inventory" style = {styles.button}>
            View Donors
            </Link>
        </div>
    </div>
    </>
  )
}

const styles = {
    container:{
        textAlign:'center',
        padding: "50px",
        fontFamily:'Arial,sans-serif'
    },
    title:{
        fontSize:'3rem',
        marginBottom:'20px',
        color:'#c0392b',
    },
    description:{
        fontSize:'1.2rem',
        marginBottom:'40px'
    },
    buttonContainer:{
        display:'flex',
        justifyContent:'center',
        gap:'20px'
    },
    button:{
        oadding:'15px 30px',
        backgroundColor:'#e74c3c',
        color:'#fff',
        textDecoration:'none',
        borderRadius:'8px',
        fontWeight:'bold'
    }
};

export default Home