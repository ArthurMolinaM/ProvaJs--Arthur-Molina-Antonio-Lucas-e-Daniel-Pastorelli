let totalPessoas = 300;

let MediaSalarios = 0;
let somaIdades = 0;
let maiorSalario = 0;
let menorSalario = 20000;
let qtdHomens = 0;
let qtdMulheres = 0;

for (let i = 0; i < totalPessoas; i++) {
  let idade = Math.floor(Math.random() * 90) + 1; 
  let salario = Math.random() * 20000; 
  let sexo = Math.floor(Math.random() * 2); 

  MediaSalarios += salario;
  somaIdades += idade;

  if (salario > maiorSalario) {
    maiorSalario = salario;
  }
  if (salario < menorSalario) {
    menorSalario = salario;
  }

  if (sexo === 0) {
    qtdHomens++;
  } else {
    qtdMulheres++;
  }
}

console.log(`a media de salarios é ${MediaSalarios}`);
console.log(`a quantidade de homens é ${qtdHomens}`);
console.log(`a quantidade de mulheres é ${qtdMulheres}`);
console.log(`o maior salario é ${maiorSalario}`);
console.log(`o menor salario é ${menorSalario}`);
