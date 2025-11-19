import { useState } from "react"

const RequestBlood = () => {
    const [formData , setFormData] = useState({
        name:"",
        BloodGroup:"",
        email:"",
        city:"",
    });

    const handleChange = (e)=>{
        setFormData({...formData, [e.target.name]:e.target.value});
    };
    const handleSubmit = (e)=>{
        e.preventDefault();
        console.log("Blood Request Submit:",formData);
        alert('Your Blood Request HAs been Submitted Successfully!')
        setFormData({
            name:'',
            bloodGroup:'',
            email:'',
            phone:'',
            city:'',
        })
        
    }
  return (
    <>
    <div style={styles.container}>
        <h1 style={styles.title}>Request Blood</h1>
        <form onSubmit={handleChange} style={styles.form}>
            <input 
            type ='text'
            name = 'name'
            placeholder="Full Name"
            value={formData.name}
            onChange={handleChange}
            required
            style={styles.input}
             />
             <input type="text"
             name="bloodGroup"
             placeholder="Blood Group"
             value={formData.BloodGroup} 
             onChange={handleChange}
             required
             style={styles.input}
             />
             <input type="email"
             name="email"
             placeholder="Email"
             value={formData.email}
             onChange={handleChange}
             required
             style={styles.input}
              />
              <input type="tel"
              name="phone"
              placeholder="PhoneNumber"
              value={formData.phone}
              onChange={handleChange}
              required
              style={styles.input} 
              />
              <input type="text"
              name="city"
              placeholder="City"
              value={formData.city}
              onChange={handleChange}
              required
              style={styles.input}
               />
               <button type="Submit" style={styles.button}>Submit Request</button>
        </form>

    </div>
    </>
  );
};

const styles ={
    container:{
        maxWidth:'500px',
        margin: '50px auto',
        padding: '20px',
        border:'1px solid #ddd',
        borderRadius:'10px',
        textAlign:'center',
        fontFamily:'Arial,sans-serif'
    },
    title:{
        display:'flex',
        flexDirection:'column',
        gap:'15px'
    },
    input:{
        padding:'12px',
        fontSize:'16px',
        borderRadius:'5px',
        border:'1px solid #ccc'
    },
    button:{
        padding:'12px',
        backgroundColor:'#e74c3c',
        color:'#fff',
        border:'nonr',
        borderRadius:'8px',
        fontSize:'16px',
        cursor:'pointer',
        fontWeight:'bold'
    }
};

export default RequestBlood