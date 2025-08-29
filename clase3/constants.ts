/*Actividad 4: Tipos de Exportaciones
Crea un archivo llamado constants.ts que contenga:
• Una constante PI con el valor de π.
• Una constante E con el valor de e.
Exporta ambas constantes usando:
• Exportación directa.
• Exportación separada.
Luego, en main.ts, importa ambas constantes y muestra sus valores en la consola.*/

// 1. Exportación directa 
export const PI = 3.14159;

// 2. Exportación separada 
const E = 2.71828;
export { E };