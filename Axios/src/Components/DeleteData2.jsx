import axios from "axios";
import { useEffect } from "react";

function Delete2()
{

  useEffect(()=>{
    setTimeout(() => {
      axios.delete("https://jsonplaceholder.typicode.com/posts/1")
      .then((v)=>{
       if(v.status === 200 || v.status === 204){
        console.log("deleted successfully");
        
       }
      })
      .catch((e)=>{
        console.log(e);
        
      })
    }, 2000);
  }, [])

}
export default Delete2;
