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
