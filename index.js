// Exibe de começo um prompt pedindo o seu nome e depois exibe na tela o nome com uma saudação
const saudacao = (nome) => alert(`Olá ${nome}`);

const processaEntradaUsuario = (callback) => {
  const nome = prompt("Digite seu nome: ");
  callback(nome);
};

processaEntradaUsuario(saudacao);

// Exibe um evento click na tela
const callback = (e) => alert(`Aconteceu um evento ${e.type}`);
window.addEventListener("click", callback);

// Faz a soma de dois números
const somar = (x, y) => x + y;
const calcular = (x, y, computar) => computar(x, y);
const resultado = calcular(20, 30, somar);
console.log(resultado);

// Faz soma dos indices. Exemplo: [1] + [1] = 2, [2] + [2] = 4...
const arr = [1, 2, 3];
const newArr = arr.map((x) => x + x);
console.log(newArr);

// Percorre o array e multiplica o indice por 2
let numeros = [1, 2, 3];

numeros.forEach(function (n) {
  console.log(n * 2);
});
