import { useState } from "react";
import './App.css'
import Card from "./components/Card";


function App(){

  const[isJohnShow,setisJohnShow] = useState(true)
  const[isEmmaShow,setIsEmmaShow] = useState(true)
  return (
    <>
    <div className="cards-container">
      {isJohnShow && <Card name="John" age={22} city="Hyderabad" batch="66R"/>}
      {isEmmaShow && <Card name="Emma" age={20} city="Bangalore" batch="68R"/>}
    </div>
     <div className="buttons-container">
       <button onClick={()=>{setisJohnShow(!isJohnShow)}}>
        {isJohnShow?"john hide":"john show"}
       </button>
  
       <button onClick={()=>{setIsEmmaShow(!isEmmaShow)}}>
        {isEmmaShow?"Emma hide":"Emma show"}
       </button>
      </div>
    </>
  )
}


export default App;

