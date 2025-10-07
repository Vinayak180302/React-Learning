import axios from "axios";
import { useEffect, useState } from "react";

function Delete()
{
  let [data, setData] = useState({})

  useEffect(()=>{

    setTimeout(() => {
      
      axios.delete("https://jsonplaceholder.typicode.com/posts/1")
      .then((v)=>{
        console.log(v.data);
        setData(v.data)

        
      })
      .catch((e)=>{
        console.log(e);
        
      })
    }, 2000);
  }, [])

}

export default Delete;