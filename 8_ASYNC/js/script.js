// 1 - setTimeout
console.log("Ainda não executou");

setTimeout(function () {
  console.log("Requisição assíncrona");
}, 2000);

console.log("Ainda não executo 2");

// 2 - setInterval
console.log("Ainda não começou");

// setInterval(function () {
//   console.log("Intervalo assíncrona");
// }, 3000);

console.log("Ainda não começou 2");

//  3 - Promises
const promessa = Promise.resolve(5 + 5);

console.log("Algum código");

promessa
  .then((value) => {
    console.log(`A soma é ${value}`);
    return value;
  })
  .then((vaule) => vaule - 1)
  .then((vaule) => console.log(`Agora é ${vaule}`));

console.log("Outro código");
