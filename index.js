// Questão 1: Imprima os numeros de 1 a 10, cada um em uma linha.
/*
for (let i = 1; i <= 10; i++) {
    console.log(i)
}
*/


// Questão 2: Peça ao usuario para inserir palavras. Continue pedindo ate que o usuario digite a palavra "sair". Exiba cada palavra digitada.

/*
let palavra = prompt("Digite uma palavra ou digite sair para finalizar") 


while (palavra !== "sair") {
    console.log("Você digitou a palavra:", palavra)
    palavra = prompt("Digite um palavra ou digite sair para finalizar")

}
    */


// Questão 3: Peça ao usuario que insira a palavra "aceito" para confirmar a leitura dos termos. Continue pedindo ate que a palavra "aceito" seja digitada.

let confirmacao

do {
   confirmacao = prompt("Insira a palavra aceito para confirmar a leitura dos termos.")
} while (confirmacao !== "aceito")

console.log("Leitura dos Termos aceito!")