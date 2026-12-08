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

// 4 - Propagação
const btnContainer = document.querySelector("#btn-container");
const btnInsiderContainer = document.querySelector("#div-btn");

btnContainer.addEventListener("click", () => {
  console.log("Evento 1");
});

btnInsiderContainer.addEventListener("click", (e) => {
  e.stopPropagation();
  console.log("Evento 2");
});

// 5 - Removendo padrão
const a = document.querySelector("a");

a.addEventListener("click", (e) => {
  e.preventDefault();

  console.log("Não alterou a página");
});

// 6 - Eventos de tecla
document.addEventListener("keyup", (e) => {
  console.log(`Soltou a tecla ${e.key}`);
});

document.addEventListener("keydown", (e) => {
  console.log(`Apertou a tecla ${e.key}`);
});

// 7 - Eventos de mouse
const mouseEvents = document.querySelector("#mouse");

mouseEvents.addEventListener("mousedown", (e) => {
  console.log("Pressionou o botão");
});

mouseEvents.addEventListener("mouseup", (e) => {
  console.log("Soltou o botão");
});

mouseEvents.addEventListener("dblclick", (e) => {
  console.log("Clique duplo");
});

//  8 - Movimento do mouse
document.addEventListener("mousemove", (e) => {
  //   console.log(`No eixo X: ${e.x}`);
  //   console.log(`No eixo Y: ${e.y}`);
});

// 9 - Evento de scroll
window.addEventListener("scroll", (e) => {
  if (window.pageYOffset > 200) {
    console.log("Passamos de 200px");
  }
});

// 10 - Evento de focus/blur
const input = document.querySelector("#my-input");

input.addEventListener("focus", (e) => {
  console.log("Entrou no input");
});

input.addEventListener("blur", (e) => {
  console.log("Saiu no input");
});

//  11 -Evento de carregamento
window.addEventListener("load", () => {
  console.log("A página carregou!");
});

window.addEventListener("beforeunload", (e) => {
  e.preventDefault();
});

// 12 - Debounce
const debounce = (f, delay) => {
  let timeout;

  return (...arguments) => {
    if (timeout) {
      clearTimeout(timeout);
    }
    timeout = setTimeout(() => {
      f.apply(arguments);
    }, delay);
  };
};

window.addEventListener(
  "mousemove",
  debounce(() => {
    console.log("Executando a cada 400ms");
  }, 400)
);
