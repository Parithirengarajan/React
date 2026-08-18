import { useState } from "react";

export default function Buttons() {
const [Name,setName] = useState("Parithirengarajan")
const [Age,setAge] = useState("22")
const [Year,setYear] = useState("2004")
const [Fav,setFav] = useState("Ms Dhoni")

    
    return (
        <> 
        <h1>My Details</h1>
        <h2>
        <div> My name is:{Name} </div>
        <div>   My Age is:{Age}</div>
         <div>    My Year is:{Year}</div>
          <div>    My Fav is:{Fav}</div>
        </h2>
         
           <button onClick = {()=>setName("Rajan")} > Change a name </button>
           <button onClick = {()=>setAge("25")} > Change a age </button>
           <button onClick = {()=>setYear("2005")} > Change a year </button>
           <button onClick = {()=>setFav("Mahi")} > Change a fav </button>
          </>   
    );
}
