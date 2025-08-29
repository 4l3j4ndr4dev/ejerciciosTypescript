/*Ejercicio 6: Uso de unknown
Declara una variable de tipo unknown. Asigna diferentes tipos de valores a esta variable, 
y utiliza el operador typeof para verificar el tipo antes de imprimir los valores.*/


let otroValor: unknown;

otroValor = "Hola, soy un string";
if (typeof otroValor === "string") {
    console.log("Valor (string):", otroValor.toUpperCase()); 
}
