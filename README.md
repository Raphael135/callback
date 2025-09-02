# 📘 Callbacks em JavaScript

## 🔹 O que é um Callback?

Em JavaScript, **callback** é uma **função passada como argumento para outra função**, que será **executada depois que a primeira terminar**.

Ou seja: você entrega uma função para outra função, para que ela chame de volta (`call back`) quando for necessário.

👉 Exemplo simples:

```js
function saudacao(nome, callback) {
  console.log("Olá, " + nome);
  callback(); // chamando a função recebida
}

function despedida() {
  console.log("Até logo!");
}

saudacao("Raphael", despedida);
```

**Saída:**

```
Olá, Raphael
Até logo!
```

---

## 🔹 Por que usar Callbacks?

* Controlar a **ordem de execução** de funções.
* Lidar com **operações assíncronas**, como:

  * Ler arquivos
  * Requisições HTTP (API)
  * Temporizadores (`setTimeout`, `setInterval`)

---

## 🔹 Callbacks Síncronos

Um callback síncrono é executado **imediatamente**, dentro da função principal.

👉 Exemplo com `forEach`:

```js
let numeros = [1, 2, 3];

numeros.forEach(function(n) {
  console.log(n * 2);
});
```

**Saída:**

```
2
4
6
```

Aqui, a função callback (o `function(n) { ... }`) é chamada para cada número do array.

---

## 🔹 Callbacks Assíncronos

Um callback assíncrono é chamado **depois de um tempo**, quando uma operação terminar.

👉 Exemplo com `setTimeout`:

```js
console.log("Início");

setTimeout(function() {
  console.log("Executado depois de 2 segundos");
}, 2000);

console.log("Fim");
```

**Saída (ordem importa!):**

```
Início
Fim
Executado depois de 2 segundos
```

---

## 🔹 Problema: Callback Hell

Quando temos muitas funções assíncronas dentro de outras, o código pode virar uma "pirâmide" difícil de ler.

👉 Exemplo:

```js
loginUser("raphael", "1234", function(user) {
  buscarDados(user, function(dados) {
    processarDados(dados, function(resultado) {
      console.log("Pronto:", resultado);
    });
  });
});
```

Isso é chamado de **Callback Hell** (inferno dos callbacks).

---

## 🔹 Alternativas modernas

Hoje em dia, para evitar Callback Hell, usamos:

* **Promises**
* **Async/Await**

👉 Exemplo com `Promise`:

```js
function esperar(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

esperar(2000).then(() => console.log("2 segundos depois..."));
```

👉 Exemplo com `async/await`:

```js
async function executar() {
  console.log("Esperando...");
  await esperar(2000);
  console.log("Pronto!");
}

executar();
```

---

## 🔹 Resumo

* **Callback** = função passada como argumento para outra.
* Pode ser **síncrono** (executa na hora) ou **assíncrono** (executa depois).
* Muito usado em **eventos** e **operações assíncronas**.
* Problema comum: **Callback Hell** → soluções: **Promises** e **Async/Await**.
