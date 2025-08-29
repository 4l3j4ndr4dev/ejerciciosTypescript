/*Actividad 7: Cálculo de Áreas
Crea un módulo shapes.ts que contenga las siguientes funciones:
• circleArea(radius: number): number: devuelve el área de un círculo.
• squareArea(side: number): number: devuelve el área de un cuadrado.
Exporta ambas funciones como exportaciones nombradas. En main.ts, importa
las funciones y úsalas para calcular y mostrar las áreas en la consola.*/

// Calcula area circulo
export function circleArea(radius: number): number {
  if (radius < 0) {
    throw new Error("El radio no puede ser negativo.");
  }
  return Math.PI * radius * radius;
}

// Calcula area cuadrado
export function squareArea(side: number): number {
  if (side < 0) {
    throw new Error("El lado no puede ser negativo.");
  }
  return side * side;
}