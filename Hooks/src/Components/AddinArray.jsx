import { useState } from "react";

function Add() {
  let [items, setItem] = useState([]);

  function add(name) {
    let item = { id: 1, name };
    setItem((prev) => [...prev, item]);
 
    
  }
  return (
    <>
      <button onClick={()=>add("apple")}>apple</button>
      <button onClick={()=>add("banana")}>banana</button>

      <ol>
        {items.map((item) => (
          <li>{item.name}</li>
        ))}
      </ol>
     
    </>
  );
}

export default Add;
