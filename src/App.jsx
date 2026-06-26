import { useState } from 'react'
import './App.css'
import Header from './Header'
import Login,{Profile,Settings, UserKey} from './UserComponent'

function App() {

  const name = "Anil Sidhu";
  const userObj= {
    name:"Arjun",
    email:"anil@gmail.com",
    age:29
  }

  const userArray = ['sam','peter','bruce'];
  let x = 10;
  let y = 20;
  let path="https://static.vecteezy.com/system/resources/thumbnails/070/633/163/small/adorable-puppy-sitting-on-green-grass-photo.jpg";

  function fruit(){
    return "Apple"
  }

  function sum(a,b){
    return a+b
  }
  
  function operation(a,b,op){
    let result = 0;
    if(op == "+")
    {
      return a+b;
    }
    else if(op == "-")
    {
      return a-b;
    }
    else{
      return a*b;
    }
  }




  return (
    <div>
      <Header />
      <input type="text" value={name} id={name}/>
      <h1>{name?name:"user not found"}</h1>
      <h1>{userObj.age,userObj.email}</h1>
      <h1>{userArray[0]}</h1>
      <h1>{x+y}</h1>
      <h1>{fruit()}</h1>
      <h1>{sum(10,150)}</h1>
      <h1>{operation(20,10,"")}</h1>
      <Profile />
      <Settings />
      <Login />
      <h1>{UserKey}</h1>
      <h1>First Component</h1>
      <img 
      src={path}/>
      
      
    </div>
  )
}





export default App
