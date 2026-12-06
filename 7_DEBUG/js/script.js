// 1 - Strict
"user strict";

// opa = "Teste";

const opa = "teste";

// const undefined = 10;

// delete [].length;

// 2 - Console.log
let a = 1;
let b = 2;

if (a === 1) {
  a = b + 2;
}

console.log(a);

for (let i = 0; i < b; i++) {
  a = a + 2;
  console.log(a);
}

if (a > 5) {
  a = 25;
}

console.log(a);

// 8 - Debugger
let c = 1;
let d = 2;

if (c == 1) {
  c = d + 2;
}

// debugger;

for (let i = 0; i < d; i++) {
  c = c + 2;
}

console.log("executou o loop");

// debugger;

if (c > 5) {
  c = 25;
}

// 4 - Tratamentos de dados
function checkNumber(n) {
  const result = Number(n);

  if (Number.isNaN(result)) {
    console.log("Valor incorreto!");
    return;
  }

  console.log("Valor Corretor");
  return result;
}

checkNumber(5);
checkNumber("10");
checkNumber({});
checkNumber("teste");

// 5 - Exceptions
let x = 10;

if (x != 11) {
  throw new Error("Valor de x não pode ser diferente de 11!");
}

// 6 - try catch
try {
  const soma = x + y;
} catch (error) {
  console.log(`Erro no programa: ${error}`);
}

// 7 -Finally
try {
  const value = checkNumber("ads");

  if (!value) {
    throw new Error("Valores inválidos");
  }
} catch (error) {
  console.log(`Opa, aconteceu um problema: ${error}`);
} finally {
  console.log("O código foi executado!");
}

// 8 - Assertion
function checkArry(arr) {
  if (arr.length === 0) {
    throw new Erro("O array precisa ter elementos");
  } else {
    console.log(`O arry tem ${arr.length} elementos`);
  }
}

// checkArry([]);

checkArry([1, 2, 3]);
