import { createContext } from 'react'
import "./App.css"
import Printname from './Components/Printname';
import Print2 from './Components/Print2';

  let name = createContext("vinayak");
  let age = createContext(23);
function App() {
  

  return (
    <>
     <name.Provider value='VIN'>
      <age.Provider value='25'>
       <Print2></Print2>
       <Printname></Printname>
      </age.Provider>
     </name.Provider>

     <Printname></Printname>
     <Print2></Print2>
    </>
  )
}

export default App
export {name, age};
