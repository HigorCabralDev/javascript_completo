// 1 - Var, Let e Conts
var x = 10;
var y = 15;

if (y > 10) {
  var x = 5;
  console.log(x);
}

console.log(x);

let a = 10;
let b = 15;

if (b > 10) {
  let a = 5;
  console.log(a);
}

console.log(a);

function logName() {
  const name = "Higor";
  console.log(name);
}

const name = "Cabral";

logName();
console.log(name);
