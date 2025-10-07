import { useEffect, useState } from "react"
import axios from "axios"


function PutData()
{

  let[data, setData] = useState({})

  let [load, setLoad] = useState(true)


  useEffect(()=>{
    setTimeout(() => {
      axios.put("https://dummyjson.com/posts/1",
        {title: "hiie hello"}
      )
      .then((v)=>{
        console.log(v.data)
        setData(v.data)
       
        setLoad(false)

        console.log(data);
        

        
      })
      .catch((e)=>{
        console.log(e);
        
      })
    
    }, 2000);
  }, [])

  if(load)
    return <h1>data is loading..</h1>

  return(
    <>
    <h2>{data.title}</h2>
    </>
  )
}

export default PutData;