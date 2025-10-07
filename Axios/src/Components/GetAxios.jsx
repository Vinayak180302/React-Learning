import { useEffect, useState } from "react"
import axios from "axios"


function GetData()
{

  let [loading, setLoading] = useState(true);

  let [data, setData] = useState([]);


 
useEffect(()=>{

  setTimeout(() => {
    axios.get("https://dummyjson.com/todos")
    .then((v)=>{
     console.log(v.data.todos); 
     
     setData(v.data.todos);
      
     setLoading(false);
    })
    .catch((e)=>{
    console.log(e);
    
    })

  }, 2000);

 }, [])



  if(loading)
    return <h1>fetching...</h1>
  

return(
  <>
  <h1>data fetched</h1>
  {
    data.map((i)=>{
    return(
      <>
      <h4>{i.todo}</h4>
      <h4>{i.id}</h4>
      <h4>{i.completed}</h4>
      <h4>{i.userId}</h4>
      </>
    )
    })
  }
  </>
)
}

export default GetData;