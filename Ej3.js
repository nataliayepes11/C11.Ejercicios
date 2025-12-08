// Ejercicio 3: ¿Sabes contar?
// Consigna:
// Crea un programa que le pida al usuario un número positivo. El programa deberá contar desde el 1 hasta ese número e imprimir cada valor 
// en la consola. Usa un ciclo for para realizar la tarea.

const prompt = require('prompt-sync')();

let numeroUsuario = prompt("Ingresá un número positivo: ");
console.log("  Comencemos el conteo!!  ");
for (let i = 1; i <=numeroUsuario ; i++){
       console.log(i + ".");
}
console.log("Llegamos a tu número!! ");
