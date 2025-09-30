//Promise return object
// Promise take 2 executer func. => resolve , reject
//resolve => if promise get fulldilled
//reject => if promise get rejected

//creating promise
let prom = new Promise((resolve, reject) => {
  let number = 152;
  setTimeout(() => {
    if (number > 1000) {
      resolve("yes");
    } else {
      reject("no");
    }
  }, 5000);
});



console.log(prom);



//to consume the promise =>
prom
  .then((v) => {
    //.then to get the resolve output
    console.log(v);
  })
  .catch((e) => {
    //.catch to get reject output
    console.log(e);
  });


  
setTimeout(() => {
  console.log(prom);
}, 6000);
