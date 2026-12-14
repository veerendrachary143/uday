import { useState } from "react";
const Updatecity=()=>{
    // const details={
    //     name:"chary",
    //     city:"Hyderabad"
    // }
    const[details,setdetails]=useState({
        name:"chary",
        city:"Hyderabad"
    })
return(
    <div>
        <p>{details.name}</p>
        <p>{details.city}</p>
        <button onClick={()=>setdetails({...details,city:"chennai"})}>upadte city</button>
        
    </div>
)
}
export default Updatecity;