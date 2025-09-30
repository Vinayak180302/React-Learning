async function demo() {
  let data = await fetch("https://dummyjson.com/todos")
    .then((v) => {
      return v.json();
    })
    .then((v) => {
      console.log(v.todos);
    })
    .catch((e) => {
      console.log(e);
    });
}



// demo()



async function demo1() {
  let data = await fetch("https://dummyjson.com/todos");
  let final_data = await data.json();

  console.log(final_data.todos);
}



demo1();
