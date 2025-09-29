import { useEffect, useState } from "react";

function Effect2() {
  let [count, setcount] = useState(0);

  useEffect(() => {
    console.log("count change", count);
  }, [count]);
  return (
    <>
      <h1>count is : {count}</h1>
      <button
        onClick={() => {
          setcount(count + 1);
        }}
      >
        +
      </button>
    </>
  );
}

export default Effect2;
