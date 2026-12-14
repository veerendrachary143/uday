import {useState} from "react";
const Counter=()=>{
const [count,setcount]=useState(0)
console.log(count);
const increase=()=>{
    setcount((prev)=>prev+1)
}
return(
    <div>
        <h1>COUNTER APPLICATION</h1>
        <p>{count}</p>
        <button onClick={increase}>Increase</button>
        <button onClick={()=>setcount((prev)=>prev-1)}>Decreaase</button>
        <button onClick={()=>setcount(0)}>reset</button>
    </div>
)
}
export default Counter;