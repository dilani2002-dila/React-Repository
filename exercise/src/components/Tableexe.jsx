import { useState } from "react"
export default function Tableexe(){
const[FirstName,setFirstname]=useState('');
const[LastName,setLastname]=useState('');
const[Email,setEmail]=useState('');
const[Gender,setGender]=useState('');
const[Address,setAddress]=useState('');
const[Comment,setComment]=useState('');
const[submitted,setSubmmited]=useState('');

let handelClick=(event)=>{
    event.preventDefault();
    const data={
      firstName:FirstName,
      lastNAme:LastName,
      email:Email,
      gender:Gender,
      address:Address,
      comment:Comment,
    }
    setSubmmited(data);
}
    return(
        <>
       
        <form style={{marginLeft:"300px",marginTop:"200px",border:"3px solid green",height:"450px",width:"300px"}}>
            
            <div style={{margin:"30px"}}>
            <label>FirstName:</label>
            <input  type="text" value={FirstName} onChange={(event)=>setFirstname(event.target.value)}/><br /><br />
            <label>LastName:</label>
            <input type="text" value={LastName} onChange={(event)=>setLastname(event.target.value)}/><br /><br />
            <label>Email:</label>
            <input type="text" value={Email} onChange={(event)=>setEmail(event.target.value)}/><br /><br />
            <label>Male:</label>
            <input type="radio" name="Gender" value={"Male"} onChange={(event)=>setGender(event.target.value)}/><br /><br />
            <label>Female:</label>
            <input type="radio" name="Gender" value={"Female"} onChange={(event)=>setGender(event.target.value)} /><br /><br />
            <label>Address:</label>
            <input type="text" value={Address} onChange={(event)=>setAddress(event.target.value)}/><br /><br />
            <label>Comment:</label>
             <textarea value={Comment} onChange={(event)=>setComment(event.target.value)}></textarea><br /><br />
             <button type="submit" onClick={event=>handelClick(event)}style={{backgroundColor:"green",color:"white"}}>Submit</button><br></br>
             </div>
        </form>

        {
            submitted &&(
                <>
                <table border={1}style={{borderColor:"black"}}>
                    <tr>
                        <th style={{backgroundColor:"green",color:"white"}}>FirstName</th>
                        <th style={{backgroundColor:"green",color:"white"}}>LastName</th>
                        <th style={{backgroundColor:"green",color:"white"}}>Email</th>
                        <th style={{backgroundColor:"green",color:"white"}}>Gender</th>
                        <th style={{backgroundColor:"green",color:"white"}}>Address</th>
                        <th style={{backgroundColor:"green",color:"white"}}>Comment</th>
                    </tr>
                    <tr>
                        <td>{submitted.firstName}</td>
                        <td>{submitted.lastNAme}</td>
                        <td>{submitted.email}</td>
                        <td>{submitted.gender}</td>
                        <td>{submitted.address}</td>
                        <td>{submitted.comment}</td>
                    </tr>
 
                </table>
                </>
            )
        }
        
          </>
    )
}