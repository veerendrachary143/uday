const Student=(obj)=>{
    const{name,marks,pg,skills,students}=obj;
    const{location,street}=pg
    const [a,b,c]=students
    console.log(a)
    return(<>
<h1>name of the student {name}</h1>
<h2>{marks}</h2>
<p>{location}</p>
<p>{street}</p>

<ul>
    {skills.map((each)=>{
        return <li>{each}</li>
    })}
</ul>
<ul>
   {students.map((each)=>{
       return(
        <li key={each.id}>
            <h1>{each.name}</h1>
          <p>{each.marks}</p>
        </li>
       )
   })}
</ul>
</>
)
}
export default Student;


