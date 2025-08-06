/* Ejercicio 4: Parámetros opcionales simulados
Declara dos variables, una para almacenar un nombre y otra para almacenar una edad. 
Si la edad no se asigna, debes imprimir un mensaje que diga "Edad no proporcionada". 
Si se asigna la edad, imprímela junto al nombre.*/


const elNombre: string = "Alejandra";
let laEdad: number | undefined; 


laEdad = undefined; 


if (laEdad !== undefined) {
    console.log(`Nombre: ${elNombre}, Edad: ${laEdad}`);
} else {
    console.log(`Nombre: ${elNombre}, Edad no proporcionada`);
}