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

// 5 - Selecionando elementos por Css
const produtsQuery = document.querySelectorAll(".product");

console.log(produtsQuery);

const mainContainer = document.querySelector("#main-container");

console.log(mainContainer);

// 6 - insertBefore
const p = document.createElement("p");

const hearder = title.parentElement;

hearder.insertBefore(p, title);

// 7 - appendChild
const navLinks = document.querySelector("ul");

const li = document.createElement("li");

navLinks.appendChild(li);

// 8 - replaceChild
const h2 = document.createElement("h2");

h2.textContent = "Meu novo título!";

hearder.replaceChild(h2, title);

// 9 - creatTextNode
const myText = document.createTextNode("Agora vamos colocar mais um título");

console.log(myText);

const h3 = document.createElement("h3");

h3.appendChild(myText);

console.log(h3);

mainContainer.appendChild(h3);

// 10 -Trabalhando com atributos
const firstLink = navLinks.querySelector("a");
console.log(firstLink);

firstLink.setAttribute("href", "https://www.google.com");
console.log(firstLink.getAttribute("href"));

firstLink.setAttribute("target", "_blank");

// 11 - Altura e Largura
const footer = document.querySelector("footer");

console.log(footer.offsetWidth);
console.log(footer.offsetHeight);

console.log(footer.clientWidth);
console.log(footer.clientHeight);

//  12 - Posição do elemento
const product1 = product[0];

console.log(product1.getBoundingClientRect());

// 13 - Css com JS
mainContainer.style.color = "red";
mainContainer.style.backgroundColor = "#127312";
mainContainer.style.paddingBottom = "19px";
mainContainer.style.marginBottom = "17px";

// 14 - Alterando estilos de varios elementos
for (const li of listItens) {
  li.style.backgroundColor = "red";
}
