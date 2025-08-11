const numerosInteiros = [];


for(let i = 0; i <= 2; i++){
    numerosInteiros.push(Math.ceil(Math.random()*100));
}

console.log(`A ordem crescente é ${numerosInteiros}`);

function exibirOrdenado(numeros) {

  let ordenados = [...numeros].sort((a, b) => a - b);

  console.log("Números em ordem crescente:");
  console.log(ordenados);
}