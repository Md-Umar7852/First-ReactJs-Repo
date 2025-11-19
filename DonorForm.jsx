import { useState } from "react"


const DonorForm = () => {
    const [formData,setFormData] = useState({
        name:"",
        bloodGroup:"",
        email:'',
        Phone:'',
    });
    const handleChange =(e)=>{
        setFormData({...formData,[e.target.name]:e.target.value});
    };

    const handleSubmit = (e)=>{
        e.preventDefault();
        console.log('Donor Registered', formData);
        
    };
    
  return (
    <>
    <form onSubmit={handleSubmit}>
        <input name = "name" placeholder="Full Name" onChange={handleChange} />
        <input name = "bloodGroup" placeholder="Blood Group" onChange={handleChange} />
        <input name ="email" placeholder="Email" onChange={handleChange} />
        <input name="phone" placeholder="Phone" onChange={handleChange} />
        <button type="Submit">Register</button>

    </form>
    </>
  )
}

export default DonorForm