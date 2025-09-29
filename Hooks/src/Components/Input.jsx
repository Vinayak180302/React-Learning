import { useState } from "react";

function Input() {
  let [name, setName] = useState("");

  function ChangeText(e) {
    setName(e.target.value);
  }

  return (
    <>
      <input
        value={name}
        type=""
        onChange ={(e) =>setName(e.target.value)}
        placeholder="enter text here"
      />
      <p>{name}</p>
    </>
  );
}

export default Input;
