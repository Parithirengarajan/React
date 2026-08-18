import { useState } from "react";
import Bchild from "./B_child";


export default function Aparent(){
const[Name,setName] = useState("Parithirengarajan")
const[Age,setAge] = useState("22")
const[FatherName,setFatherName] = useState("Panneerselvam")
const[MotherName,setMotherName] = useState("Punitha")
const[Year,setYear] = useState("2004")


return(
<>
<Bchild
   Name={Name}
   Age={Age}
   FatherName={FatherName}
   MotherName={MotherName}
   Year={Year}
/>
</>
)
}