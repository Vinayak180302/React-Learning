
import { createContext } from 'react'
import './App.css'
import GetData from './Components/GetData'
import Effect1 from './Components/Effect1';
import Effect2 from './Components/Effect2';
import AddData from './Components/AddData';

function App() {

let number = createContext(0);
  return (
    <>
     <h1>The App.jsx</h1>
     {/* <GetData ></GetData> */}
     {/* <Effect1></Effect1> */}
     {/* <Effect2></Effect2> */}
     <AddData></AddData>
    </>
  )
}

export default App
