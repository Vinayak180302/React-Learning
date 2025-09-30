setTimeout(() => {
  //run the function after the given delay only once
  console.log("hello");
}, 2000);



let int = setInterval(() => {
  //run the func. every time after the delay
  console.log("hiie");
}, 2000);



setTimeout(() => {
  clearInterval(int); //to terminate the setInterval
}, 7000);
