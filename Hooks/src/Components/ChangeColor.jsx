import { useState } from "react";

function ChangeColor() {
  let [counter, setCounter] = useState(0);
  function increase() {
    setCounter(++counter);
  }

  function decrease() {
    if (counter > 0) {
      setCounter(--counter);
    } else {
      window.alert();
    }
  }

  function reset() {
    setCounter(10);
  }
  return (
    <>
      <h1>counter</h1>
      <button onClick={increase}>increase counter</button>
      <button onClick={decrease}>Descrease counter</button>
      <button onClick={reset}>reset</button>
      <h1>{counter}</h1>
    </>
  );
}

export default ChangeColor;
