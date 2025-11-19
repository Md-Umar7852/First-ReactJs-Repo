import { useState , useEffect } from "react"



const Inventory = () => {
    const [donors, setDonors] = useState([
        {name:'Hina' , bloodGroup:'A+' , phone:'9976423432' , city:'Bangalore'},
        {name:'Harish', bloodGroup:'B+' , Phone:'7863882119' , city:'pune'},
        {name:'Rahul' , bloodGroup:'O+' , phone:'9987332190' , city:'Delhi'},
        {name:'Smith' , bloodGroup:'AB-' , phone:'8843299020' , city:'New York'}
    ]);

    const [searchGroup , setSearchGroup] = useState('');
    const [filteredDonors,setFilteredDonors] = useState(donors);

    useEffect(()=>{
        if(searchGroup === ''){
            setFilteredDonors(donors);
        }else{
            setFilteredDonors(
                donors.filter(
                    donor => donor.bloodGroup.toLowerCase()===searchGroup.toLowerCase()
                )
            )
        }
    },[searchGroup,donors]);
  return (
    <>
    <div style={StyleSheet.container}>
        <h1 style={styles.title}>Blood Donor Inventory</h1>

        <input type="text"
        placeholder="Search by Blood Group"
        value={searchGroup}
        onChange={(e)=>setSearchGroup(e.target.value)}
        style={styles.searchInput}
         />
         <table style={styles.table}>
            <thead>
                <tr>
                    <th>Name</th>
                    <th>Blood</th>
                    <th>Phone</th>
                    <th>City</th>
                </tr>
            </thead>
            <tbody>
                {filteredDonors.length>0?(
                    filteredDonors.map((donors,index)=>(
                    <tr key = {index}>
                    <td>{donors.name}</td>
                    <td>{donors.bloodGroup}</td>
                    <td>{donors.phone}</td>
                    <td>{donors.city}</td>
                    </tr>
                    ))
                ):(<tr>
                    <td colSpan='4'>No donors Found</td>
                </tr>
                )}
            </tbody>
         </table>
    </div>
    </>
  );
};

const styles = {
    container:{
        maxWidth:'800px',
        margin:'50px auto',
        padding:'20px',
        fontFamily:'Arial,san-serif'
    },
    title:{
        color:'#c0392b',
        textAlign:'center',
        marginBottom:'20px'
    },
    searchInput:{
        width:'100%',
        padding:'10px',
        marginBottom:'20px',
        fontSize:'16px',
        borderRadius:'5px',
        border:'1px solid #ccc'
    },
    table:{
        width:'100%',
        borderCollapse:'collapse'
    },
    th:{
        border:'1px solid #ddd',
        padding:'12px',
        backgroundColor:'#f2f2f2'
    },
    td:{
        border:'1px solid #ddd',
        padding:'12px',
        textAlign:'center'
    }
};

export default Inventory