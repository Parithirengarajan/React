import { Component } from "react";
export default class Mounttypes extends Component{
    constructor(){
    super()
    this.state = 
    {"email": "john@gmail.com",
      "username": "johnd",
      "password": "m38rmF$",
       "name": {
               "firstname": "john",
            "lastname": "doe",
       }                
    }
    }
    render() {
        return (
        <>
        <h1>Players</h1>
        <p>Player Name:{this.state.name.firstname + " " + this.state.name.lastname} </p>
          <p>Player password:{this.state.password}</p>
        </>
        )
    }
    componentDidMount(){
        fetch("https://fakestoreapi.com/users/2")
        .then(response => response.json())
        .then(data => {
            console.log("Data ====>",data)
        })
    }
    
}