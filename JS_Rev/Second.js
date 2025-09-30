//setTimeout() and setInterval() are async. func. which not block the execution of remaining code

var counter = 1;
let setid = setInterval(() => {
  console.log("inside intrval");
  counter++;
  console.log(counter);

  if (counter > 10) {
    clearInterval(setid);
  }
}, 2000);



function demo() {
  console.log("inside demo func.");
}



demo();



for (let v = 1; v <= 10; v++) {
  console.log(v);
}
