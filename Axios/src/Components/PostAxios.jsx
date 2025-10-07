import { useEffect, useState } from "react";
import axios from "axios"

function PostData()
{

  let student = {
    userId :100,
    title : "hello"


  }

  let [adding, setAdding] = useState(true);

  let [obj, setObj] = useState({});

  useEffect(()=>{

    setTimeout(() => {
       axios.post("https://dummyjson.com/posts/add", student)
    .then((v)=>{
    console.log(v.data);
    setObj(v.data);
    setAdding(false);
    }
    )
    .catch((e)=>{
      console.log(e);
      
    })
    }, 2000);
   
  }, [])

  if(adding)
    return <h1>adding..</h1>

  return(
    <>
    <h1>data added</h1>
    <h2>{student.userId}</h2>
    </>
  )

}

export default PostData;