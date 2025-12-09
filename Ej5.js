// Ejercicio 5: Encuentra los números pares entre dos valores
// Consigna:
// Escribe un programa que le pida al usuario dos números enteros (inicio y fin). 
// El programa debe mostrar todos los números pares que se encuentran entre esos dos valores, incluyendo los límites si son pares. 
// Utiliza un ciclo for para recorrer los números entre el inicio y el fin. 
// Si el número inicial es mayor que el final, el programa debe mostrar un mensaje indicando que los valores son inválidos.

const prompt = require('prompt-sync')();

let numeroInicial =parseInt(prompt("Ingresá un primer número (que sea entero): "));
let numeroFinal =parseInt(prompt("Ingresá un segundo número (que sea entero): "));


let mensaje = (numeroFinal < numeroInicial) ? "Valores inválidos, el primer número tiene que ser menor al segundo!" : " Veamos todos los números pares que hay entre los número que ingresaste!! ";
console.log(mensaje);


for (let i = numeroInicial; i <= numeroFinal; i++){
      i % 2 === 0 && console.log(i);
};
