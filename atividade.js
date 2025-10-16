// Segue as instruções para atividade, lembre de enviar o link do github:
// Crie um array com 5 nomes e mostre cada um com forEach
// Crie um array de números e use map para dobrar os valores
// Use filter para pegar apenas números ímpares

const nomes = ['jonathas' , 'stefane' , 'bianca' ,'beatriz' , 'nego']

nomes.forEach((nome) => {
    console.log(nome)
})


const num = [1,2,3,4,5,6,7,8,9,10]

const num2 = num.map((n) => n * 2)
console.log(num2)

const impar = num.filter((n) => n % 2 !== 0)
console.log(impar)

// Crie um array chamado frutas com os valores ["maçã", "banana"]. Use o
// método push() para adicionar "laranja" e exiba o resultado no console.



const frutas = ["maçã", "banana"]
frutas.push("laranja")
console.log(frutas)

// Dado o array abaixo:
// a. let numeros = [1, 2, 3, 4];
// b. Remova o último elemento com pop() e exiba o array atualizado.

let numeros = [1, 2, 3, 4];
numeros.pop()
console.log(numeros)

// 3. Crie um array animais = ["gato", "cachorro"]. Adicione "pássaro" no
// início da lista usando unshift() e exiba o resultado.

const animais = ["gato", "cachorro"]
animais.unshift("pássaro")
console.log(animais)

// questão 4:
// a. let cores = ["vermelho", "verde", "azul"];
// b. Remova o primeiro elemento usando shift() e exiba o novo array.

let cor = ["vermelho", "verde", "azul"];
cores.shift();
console.log(cores);

// questão 5:
// a. let carros = ["Fiat", "Ford", "Chevrolet"];
// b. Adicione "Volkswagen" na segunda posição (índice 1) usando splice().

let carros = ["Fiat", "Ford", "Chevrolet"];
carros.splice(1, 0, "Volkswagen");
console.log(carros);

// questão 6:
// a. let letras = ["a", "b", "c", "d", "e"];
// b. Use slice() para criar um novo array contendo apenas ["b", "c", "d"].

let letras = ["a", "b", "c", "d", "e"]

let letras2 = letras.slice(1 ,4 )
console.log(letras2)

//questão 7.
//  Use forEach() para exibir no console cada número multiplicado por 2.

let numeros1 = [12, 18, 25, 30, 15];

numeros1.forEach((numeros1) => {
    const num2 =numeros1 * 2
    console.log(num2)
})


// questão 8
// a. let idades = [12, 18, 25, 30, 15];
// b. Use filter() para criar um novo array apenas com maiores de 18 anos.
// c. Em seguida, use map() para dobrar esses valores.
// d. Exiba o resultado final.

let idades = [12, 18, 25, 30, 15]

const maioridade = idades.filter((n) => n >= 18)
console.log(maioridade)




