let prom = new Promise((resolve, reject) => {
  setTimeout(() => {
    resolve("yes");
  }, 4000);
});


console.log("kdsjdgl");



async function demo() {
  let str = await prom;
  console.log("hii");
  console.log("hello");
  console.log(str);
}


demo();
