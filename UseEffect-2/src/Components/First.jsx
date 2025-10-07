import { useState } from "react";

function First()
{

  let [name, setName] = useState("abc");

  let [counter, setCounter] = useState(0);

  function increase(){
    setCounter(counter+1)
  }

  function change(){
    setName("xyz")
  }

  console.log(counter);
  console.log(name);
  
  
return(
  <>
  <h1>{name}</h1>
  <h1>{counter}</h1>
  <button onClick={increase}>Increase</button>
  <button onClick={change}>Change</button>
  </>
)

}

export default First;