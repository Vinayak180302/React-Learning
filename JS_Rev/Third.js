let prom = new Promise((resolve, reject) => {
  let number = 1000;
  if (number > 120) {
    return resolve("yes");
  } else {
    return reject("no");
  }
});



console.log(prom);



prom
  .then((v) => {
    console.log(v);
  })
  .catch((e) => {
    console.log(e);
  });
