// =======================
// Funções
// =======================
function somar(a, b) {
    return a + b;
  }
  
  function ehPar(num) {
    return num % 2 === 0;
  }
  
  function calcularMedia(n1, n2, n3) {
    return (n1 + n2 + n3) / 3;
  }
  
  // =======================
  // Arrays e Laços
  // =======================
  
  // 1. Lista de compras
  let compras = ["Arroz", "Feijão", "Macarrão", "Leite", "Pão"];
  console.log("Lista de compras:");
  for (let i = 0; i < compras.length; i++) {
    console.log("-", compras[i]);
  }
  
  // 2. Soma dos números do array
  let numeros = [10, 20, 30, 40, 50];
  let soma = 0;
  for (let i = 0; i < numeros.length; i++) {
    soma += numeros[i];
  }
  console.log("\nSoma dos números do array:", soma);
  
  // 3. Nomes em maiúsculas
  let nomes = ["Thaise", "Gustavo", "Ana", "Pedro", "Maria"];
  console.log("\nNomes em maiúsculas:");
  for (let i = 0; i < nomes.length; i++) {
    console.log(nomes[i].toUpperCase());
  }
  
  // 4. Mostrar apenas números pares de 1 a 20
  console.log("\nNúmeros pares de 1 a 20:");
  for (let i = 1; i <= 20; i++) {
    if (ehPar(i)) {
      console.log(i);
    }
  }
  
  // =======================
  // Tabuada com prompt
  // =======================
  
  // Se rodar no navegador, descomente o trecho abaixo
  /*
  let numero = parseInt(prompt("Digite um número para ver a tabuada:"));
  console.log(`\nTabuada do ${numero}:`);
  for (let i = 1; i <= 10; i++) {
    console.log(`${numero} x ${i} = ${numero * i}`);
  }
  */
  
  // Para testar direto no console sem prompt:
  let numero = 7;
  console.log(`\nTabuada do ${numero}:`);
  for (let i = 1; i <= 10; i++) {
    console.log(`${numero} x ${i} = ${numero * i}`);
  }
  
  // =======================
  // Testando funções
  // =======================
  console.log("\nTestando funções:");
  console.log("Somar 5 + 3 =", somar(5, 3));
  console.log("O número 4 é par?", ehPar(4));
  console.log("Média de 7, 8 e 9 =", calcularMedia(7, 8, 9));
  
















