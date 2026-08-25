import { useRef } from "react";
export default function LoginForm(){
    const emailRef = useRef();
    const passwordRef= useRef();
 const handleSubmit =(e)=>{
    e.preventDefault();
    console.log({
        email:emailRef.current.value,
        password:passwordRef.current.value
     });
   };
     return( 
        <form onSubmit={handleSubmit}>
        <input ref= {emailRef } placeholder="Email" />
        <input ref= {passwordRef} placeholder="password" />
        <button type="submit">Login</button>
        </form>
     )
    }
