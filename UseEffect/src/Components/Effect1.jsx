import { useEffect } from "react";

function Effect1() {
  useEffect(() => {
    console.log("component mounted");
  });
  return (
    <>
      <h1>hello</h1>
    </>
  );
}
export default Effect1;
