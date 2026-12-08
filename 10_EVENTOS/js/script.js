// 1 - Adicionando eventos
const btn = document.querySelector("#my-button");

btn.addEventListener("click", function () {
  console.log("Clicou aqui!");
});

// 2 - Removendo eventos
const secundBtn = document.querySelector("#btn");

function imprimirMensagem() {
  console.log("Teste");
}

secundBtn.addEventListener("click", imprimirMensagem);

const thirBtn = document.querySelector("#other-btn");

thirBtn.addEventListener("click", () => {
  console.log("Envento removido");
  secundBtn.removeEventListener("click", imprimirMensagem);
});

// 3 - Argumento do evento
const myTitle = document.querySelector("#my-title");

myTitle.addEventListener("click", (event) => {
  console.log(event);
  console.log(event.offsetX);
  console.log(event.pointerType);
  console.log(event.target);
});
