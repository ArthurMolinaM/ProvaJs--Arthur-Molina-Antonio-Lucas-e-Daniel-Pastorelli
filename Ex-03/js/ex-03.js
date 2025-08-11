const numeros = [];

// colocar os números no array
for(let i = 0; i <= 199; i++){
    numeros.push(Math.ceil(Math.random()*1000));
}

console.log(numeros);

// Exibir quantos números existem entre 300 e 700
let numerosIntervalo = 0
numeros.forEach(numero => {
    if((numero >= 300) && (numero <= 700)){
    numerosIntervalo++;
    }
})

console.log(`Quantidade de números entre 300 e 700 = ${numerosIntervalo}`);

// Exibir quantos números existem maiores que 500
let numerosMaiores = 0
numeros.forEach(numero => {
    if((numero >= 500)){
    numerosMaiores++;
    }
})

console.log(`Quantidade de números maiores que 500 = ${numerosMaiores}`);

// Exibir os números ímpares e pares
numeros.forEach(numero => {
    if(numero % 2 === 0){
    console.log(`${numero} é impar`);
    } else if (numero % 2 === 1) {
        console.log(`${numero} é par`);
    }
})
