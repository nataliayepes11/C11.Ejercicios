// Ejercicio 8: Encuentra los múltiplos de un número
// Consigna:
// Escribe un programa que le pida al usuario un número entero positivo y muestre todos los múltiplos de ese número entre 1 y 100. 
// Utiliza un ciclo for para resolverlo

const prompt = require('prompt-sync')();

let numero = parseInt(prompt("Ingrese un número entero positivo: "));
    console.log("------ Veamos todos los múltiplos que tiene del 1 al 100 -----");

for (let i = 1; numero * i <= 100; i++){
    console.log(`${numero} x ${i} = ${numero * i}`);
}
    console.log(" Hemos terminado! ");
