import ChangeColor from "./Components/ChangeColor";
import ChangeColor2 from "./Components/ChangeColor2";

import "./App.css";
import ChangeText from "./Components/ChangeText";
import TakeIpt from "./Components/TakeIp";
import Input from "./Components/Input";
import InputName from "./Components/InputName";
import Add from "./Components/AddinArray";

import { createContext } from "react";
import Printname from "./Components/Printname";
import Printname2 from "./Components/Printname2";

let student = createContext("12345");
let city = createContext("mumbai")
let state = createContext("MP")

function App() {
  return (
    <>
      {/* <ChangeColor></ChangeColor> */}
      {/* <ChangeColor2></ChangeColor2> */}
      {/* <ChangeText></ChangeText> */}
      {/* <TakeIpt></TakeIpt> */}
      {/* <Input></Input> */}
      {/* <InputName></InputName> */}
      {/* {/* <Add></Add> *./} */}

      <student.Provider value="vinayak">
        <city.Provider value="Pune">
          <state.Provider value="Maharashtra">
                  <Printname2></Printname2>
          </state.Provider>
        </city.Provider>
       
      </student.Provider>
      <Printname2></Printname2>

      {/* <Printname></Printname> */}
    </>
  );
}

export default App;
export { student, city, state };
