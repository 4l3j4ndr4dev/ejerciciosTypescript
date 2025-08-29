namespace Geometry {
 //área de circulo
  export function areaOfCircle(radius: number): number {
    return Math.PI * radius * radius;
  }

  //área de cuadrado
  export function areaOfSquare(side: number): number {
    return side * side;
  }
}

// Exportamos el namespace 
export { Geometry };