import { useState } from "react";

function ChangeColor2() {
  let [colors, setColor] = useState("yellow");

  function red() {
    setColor("red");
  }

  function blue() {
    setColor("blue");
  }

  return (
    <>
      <h1 style={{ color: colors }}>change color</h1>
      <button onClick={red}>red</button>
      <button onClick={blue}>blue</button>
    </>
  );
}

export default ChangeColor2;
