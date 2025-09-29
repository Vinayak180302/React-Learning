import { useContext} from "react";
import {student, city, state} from "../App";

function Printname2()

{
  let valcont = useContext(student);
  let citycont = useContext(city);
  let statecont = useContext(state);
  
  return (
    <>
    <h1>{valcont}:{citycont}:{statecont}</h1>
    </>
  )

}

export default Printname2;