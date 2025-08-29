/* Ejercicio 7: Tipos literales
Usa un tipo literal para declarar una variable que solo acepte uno de los valores:
"Lunes", "Martes", "Miercoles". Intenta asignar otros valores y obserba el error 
en TypeScript.*/

let dia: "Lunes" | "Martes" | "Miércoles" = "Lunes";
console.log(`Hoy es: ${dia}`);

