// 1- Movendo - se pelo DOOM
console.log(document.body);

console.log(document.body.childNodes[1]);

console.log(document.body.childNodes[1].childNodes);

console.log(document.body.childNodes[1].childNodes[1].textContent);

// 2 - Selecionando por tag
const listItens = document.getElementsByTagName("li");

console.log(listItens);

// 3 - Selecionando elemento por id
const title = document.getElementById("title");

console.log(title);

// 4 - Selecionando elemento por classe
const product = document.getElementsByClassName("product");

console.log(product);

