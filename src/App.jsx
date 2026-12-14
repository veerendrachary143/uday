import Student from'./components/Student';   
import Counter from './components/counter';
import Updatecity from './components/upadtecity';
import TaskManager from './components/adddelete';
const App=()=>{
  const pg={
    location:"hyd",
    street:"btgi"
  }
   const skills=["HTML","CSS","JS","REACT","JAVA"]
   const students=[
    {id:1,name:"rahul",marks:80},
    {id:2,name:"uday",marks:90},
    {id:3,name:"iqbal",marks:99},
    {is:4,name:"srikanth",marks:88}
   ]
  return(
  <div>
    {/* <Student name="chary"
   marks={45}
    pg={pg} 
    skills={skills}
     students={students}/> */}
  {/* <Counter/> */}
  {/* <Updatecity/> */}
  <TaskManager/>
  </div>)
}
export default App;