import {useState , useEffect} from 'react'

const DonorList = () => {
    const DonorList = ()=>{
        const [donors , setDonors] = useState([]);

        useEffect(()=>{
            setDonors([
                {name:'Hema',bloodGroup:'A+',phone:'9876542141'},
                {name:'pooja',bloodGroup:'O+',phone:'9795113678'}
            ]);
        },[])
    }
  return (
    <>
    <h2>Available Donors</h2>
    <ul>
        {donors.map((donor,index)=>(
            <li key = {index}>
                {donor.name} - {donor.bloodGroup} - {donor.phone}
            </li>
        ))}
    </ul>
    </>
  )
}

export default DonorList