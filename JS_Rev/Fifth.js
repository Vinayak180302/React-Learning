let prom = new Promise((resolve, reject) => {
  let number = 100;
  let setId = setInterval(() => {
    number += 100;
    console.log("number is : ", number);

    if (number == 500) {
      clearInterval(setId);
      resolve("hii");
    }
  }, 2000);
});



console.log(prom);



prom.then((v) => {
  console.log(v);
});
