// 1 - Métodos
const animal = {
  nome: 'Bob',
  latir: function () {
    console.log('Au au');
  },
};

console.log(animal.nome);

animal.latir();

// 2 - Aprofundando em métodos
const pessoa = {
  nome: 'Higor',

  getNome: function () {
    return this.nome;
  },

  setNome: function (novoNome) {
    this.nome = novoNome;
  },
};

console.log(pessoa.nome);

console.log(pessoa.getNome());

pessoa.setNome('Matheus');

console.log(pessoa.getNome());

// 3 - Propotype
const text = 'ASD';

console.log(Object.getPrototypeOf(text));

const bool = true;

console.log(Object.getPrototypeOf(bool));

const arr = [];

console.log(arr.length);

console.log(Object.getPrototypeOf(arr));

// 4 - Mais sobre prototype
const myObject = {
  a: 'b',
};

console.log(Object.getPrototypeOf(myObject));

console.log(Object.getPrototypeOf(myObject) === Object.prototype);

const mySecondObject = Object.create(myObject);

console.log(mySecondObject);

console.log(mySecondObject.a);

console.log(Object.getPrototypeOf(mySecondObject) === myObject);

// 5 - Classes Básicas

const cachorro = {
  raca: null,
  patas: 4,
};

const pastorAlemao = Object.create(cachorro);

pastorAlemao.raca = 'Pastor Alemão';

console.log(pastorAlemao);

console.log(pastorAlemao.patas);

const bulldog = Object.create(cachorro);

bulldog.raca = 'Bulldog';

console.log(bulldog);

// 6 - Função com classe - Função Construtora
function criarCachorro(nome, raca) {
  const cachorro = Object.create({});

  cachorro.nome = nome;
  cachorro.raca = raca;

  return cachorro;
}

const bob = criarCachorro('Bob', 'Vira lata');

console.log(bob);

const jack = criarCachorro('Jack', 'Poodle');

console.log(jack);

console.log(Object.getPrototypeOf(jack));

// 7 - Funçõe como classe
function Cachorro(nome, raca) {
  this.nome = nome;
  this.raca = raca;
}

const husky = new Cachorro('Ozzy', 'Husky');

console.log(husky);

// 8 - Métodos na função construtora
Cachorro.prototype.uivar = function () {
  console.log('Auuuuuuuuuuuu!');
};

console.log(Cachorro.prototype);

husky.uivar();

// 9 - Classes ES6
class CachorroClasse {
  constructor(nome, raca) {
    this.nome = nome;
    this.raca = raca;
  }
}

const jeff = new CachorroClasse('Jeff', 'Labrador');

console.log(jeff);

console.log(Object.getPrototypeOf(jeff));

// 10 - Mais sobre classes
class Caminhao {
  constructor(eixos, cor) {
    this.eixos = eixos;
    this.cor = cor;
  }

  descreverCaminhao() {
    console.log(`Este caminhão tem ${this.eixos} eixos e é da cor ${this.cor}`);
  }
}

const scania = new Caminhao(6, 'Vermelha');

console.log(scania);

scania.descreverCaminhao();

Caminhao.motor = 4;

const c2 = new Caminhao(4, 'Preta');

Caminhao.prototype.motor = 4.0;

const c3 = new Caminhao(6, 'Azul');

console.log(c3.motor);

// 11 - Overrides
class Humano {
  constructor(nome, idade) {
    this.nome = nome;
    this.idade = idade;
  }
}

const higor = new Humano('Higor', 21);

console.log(higor);

Humano.prototype.idade = 'Não definida';

console.log(higor.idade);

console.log(Humano.prototype.idade);

// 12 -  Symbols
class Aviao {
  constructor(marca, turbina) {
    this.marca = marca;
    this.turbina = turbina;
  }
}

const asas = Symbol();
const pilotos = Symbol();

Aviao.prototype[asas] = 2;

Aviao.prototype[pilotos] = 3;

const boeing = new Aviao('Boeing', 10);

console.log(boeing);

console.log(boeing[asas]);

console.log(boeing[pilotos]);

// 13 - Getters and Setters
class Post {
  constructor(titulo, descricao, tags) {
    this.titulo = titulo;
    this.descricao = descricao;
    this.tags = tags;
  }

  get exibirTitulo() {
    return `Você está lendo: ${this.titulo}`;
  }

  set adicionarTags(tags) {
    const tagsArrays = tags.split(', ');
    this.tags = tagsArrays;
  }
}

const myPost = new Post('Algum post', 'É um post de programação ');

console.log(myPost);

((myPost.adicionarTags = 'Programação'), 'JavaScript', 'JS');

console.log(myPost);

// 14 - Herança
class Mamifero {
  constructor(patas) {
    this.patas = patas;
  }
}

class Lobo extends Mamifero {
  constructor(patas, nome) {
    super(patas, patas);
    this.nome = nome;
  }
}

const shark = new Lobo(4, 'Shark');

console.log(shark);

console.log(shark.patas);
