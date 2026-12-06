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

// 4 - Falha na Promises
Promise.resolve(4 * "asd")
  .then((n) => {
    if (Number.isNaN(n)) {
      throw new Error("valores inválidos");
    }
  })
  .catch((error) => console.log(`Um erro ocorreu: ${error}`));
