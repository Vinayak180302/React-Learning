import { useEffect, useState } from "react";

function GetData() {
  let [data, setdata] = useState([]);


  async function getttingdata() {
    let data = await fetch("https://dummyjson.com/todos");

    let final_data = await data.json();
    console.log(final_data);

    let arr = new Array(final_data.todos);
    setdata(final_data.todos);
    console.log("from async");
  }

  useEffect(() => {
    getttingdata();
  }, []);

  //[] - means renders once
  //nothing - means infinite
  //[data] - means renders when data/variable change

  return (
    <>
      {/* <h1>counnt is : {count}</h1>
          <button >increase</button> */}
      <ol>
       {
       data.map((i)=>{
        return(
          <>
          <li key={i.id}>
            <h3>{i.id}</h3>
            <h3>{i.todo}</h3>
          </li>
          </>
        )
       })
       }
      </ol>
    </>
  );
}

export default GetData;
