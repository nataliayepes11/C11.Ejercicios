// Ejercicio 10: Adivina el número
// Consigna:
// Crea un programa donde la computadora seleccione un número al azar entre 1 y 10. 
// Luego, pide al usuario que adivine el número hasta 3 intentos. 
// Si el usuario acierta en cualquiera de los intentos, muestra un mensaje de felicitación y detén los intentos restantes. 
// Si no acierta después de los 3 intentos, muestra el número secreto. Usa un for para resolver este ejercicio.

const prompt = require('prompt-sync')();

const numeroSecreto = Math.floor(Math.random() * 10) + 1;
console.log("Pensé un número del 1 al 10! Tenés 3 intentos.");
let ganaste = false; 

for (let i = 1; i <= 3; i++) {
    let intento = parseInt(prompt("Intento " + i + ": ¿Qué número es?: "));

    if (intento === numeroSecreto) {
        console.log("FELICITACIONEEEEEEES, Adivinaste el número!!");
        ganaste = true; 
    break; 

} else {
        console.log("Incorrecto...");
    }
}
if (ganaste === false) { 
    console.log("No adivinaste. El número secreto era: " + numeroSecreto);
}
