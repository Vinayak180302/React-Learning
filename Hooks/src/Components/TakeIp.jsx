import { useState } from "react";

function TakeIpt()
{
  let str;

  setTimeout(()=>{
   str =  window.prompt("enter color");
   changeclr(str)
  }, 5000)

  


  let [colors, setColor] = useState("yellow")

  function changeclr(str){
   setColor(str)
  }

  return(
    <>
    <h1 style={{color:colors}}>Experimental text</h1>
    </>
  )
}

export default TakeIpt;