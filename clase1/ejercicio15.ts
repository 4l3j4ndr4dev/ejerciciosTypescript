/*Ejercicio 5: Datos nulos y diferenciados
Declara una variable de tipo string | null. Asigna inicialmente un valor de cadena, y 
luego cambia su valor a null. Imprime ambos estados en la consola, explicando el
significado de null en TypeScript*/

let dato: string | null;

dato = "Este es un texto válido";
console.log("Estado 1 - Valor asignado:", dato);

dato = null;
console.log("Estado 2 - Valor nulo:", dato);


console.log("\n🔍 ¿Qué significa 'null' en TypeScript?");
console.log("→ 'null' es un valor especial que representa la ausencia INTENCIONAL de cualquier valor.");
console.log("→ Es distinto de 'undefined', que significa que una variable no ha sido inicializada.");
console.log("→ Al declarar 'string | null', le decimos a TypeScript que aceptamos ambos casos.");
console.log("→ Esto ayuda a escribir código más seguro y predecible.");