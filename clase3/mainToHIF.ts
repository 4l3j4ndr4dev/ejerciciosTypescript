import createMultiplier from './higherOrderFunctions';

// multiplica por 2
const double = createMultiplier(2);

// multiplica por 5
const timesFive = createMultiplier(5);

// Probamos ambas funciones
console.log('double(10):', double(10));       
console.log('timesFive(6):', timesFive(6));   
console.log('double(7):', double(7));         