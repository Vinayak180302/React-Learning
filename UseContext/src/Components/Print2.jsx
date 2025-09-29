import { useContext } from "react";
import {name, age} from '../App';

function Print2()
{
  let valname = useContext(name);
  let valage= useContext(age)
return(
  <>
  <h1>The name is : {valname} and age is : {valage}</h1>
  </>
)
}

export default Print2;