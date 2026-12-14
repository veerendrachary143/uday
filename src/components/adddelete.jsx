import {useState} from "react";
const TaskManager=()=>{
const[task,settask]=useState([{
    id:1,
    task:"scrolling reels",
    status:"true"
   },{id:2,
    task:"Classesss",
    status:"false"}])

return(
    <div>
        <ul>
         {task.map((each)=>(
            <li key={each.id}>
        <p>{each.task}</p>
        {each.status?<p>completed</p>:<p>not completed</p>}
        <button>change status</button>
        <button>delete task</button>

            </li>
         ))}
        </ul>
        <h1>TASK MANAGER</h1>
        <h2>uday the hero</h2>
        <h2>Vishnu the gorrey</h2>
    </div>
)
}
export default TaskManager;