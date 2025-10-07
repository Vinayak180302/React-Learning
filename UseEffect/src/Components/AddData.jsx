import { useEffect, useState } from "react";

function AddData()
{

  var data1 = 
  {
  
  userId: 12,
  id : 101,
  title : "new one"
  }

  let [data, setData] = useState({})

  useEffect(()=>{
    fetch("https://jsonplaceholder.typicode.com/posts", 
      {
        method : "POST",
        headers: {
          'Content-Type' : "application/json",
        },
        body : JSON.stringify(data1)

      })
      .then((v)=>{
        return v.json();

      })
      .then((v)=>{
        console.log(v);
        
        setData(v)
        console.log(data);
        
      })

  }, [])
}
export default AddData;