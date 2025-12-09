// Ejercicio 7: Calculadora simple
// Consigna:
// Crea un programa que le pida al usuario dos números y una operación matemática a realizar: suma, resta, multiplicación o división. 
// Según la operación ingresada, el programa deberá calcular y mostrar el resultado. 
// Si el usuario ingresa una operación inválida, el programa debe mostrar un mensaje de error. 
// Usa switch para resolverlo.

const prompt = require('prompt-sync')();

let numero1 = parseInt(prompt("Ingrese un número: "));
let numero2 = parseInt(prompt("Ingrese un segundo número: "));
let operacion = (prompt("Ingrese una operación matemática (Ej. + ; - ; * ; / ): "));

switch (operacion) {
    case '+':
        console.log("El resultado es: " + (numero1 + numero2));
        break;
    case '-':
        console.log("El resultado es: " + (numero1 - numero2));
        break;
    case '*':
        console.log("El resultado es: " + (numero1 * numero2));
        break;
    case '/':
        console.log("El resultado es: " + (numero1 / numero2));
        break;
    default:
        console.log("Error: Operación inválida");
        break;
}