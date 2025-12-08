// Ejercicio 4: ¿Es par o impar?
// Consigna:
// Los números pueden ser pares o impares. Escribe un programa que le pida al usuario un número y determine si es par o impar. 
// Muestra un mensaje explicativo indicando qué significa cada caso.

const prompt = require('prompt-sync')();

let numero =parseInt(prompt("Ingresá un número entero: "));
let par = (numero % 2 === 0);
let mensaje = (numero = par) ? "El número que ingresaste es par" : "El número que ingresaste es impar" ;
console.log(mensaje);

