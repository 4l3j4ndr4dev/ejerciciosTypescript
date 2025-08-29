import { add, subtract, capitalize, reverse, createUser } from './utils';

// Paso 1: Usamos matemáticas
const suma = add(10, 5);
const resta = subtract(10, 5);

console.log('Resultado de suma:', suma);         // 15
console.log('Resultado de resta:', resta);       // 5

// Paso 2: Creamos un usuario con nombre procesado
const nombreOriginal = "ana";
const nombreProcesado = capitalize(nombreOriginal);
const nombreAlReves = reverse(nombreOriginal);

console.log('Nombre original:', nombreOriginal);
console.log('Nombre capitalizado:', nombreProcesado);  // "Ana"
console.log('Nombre al revés:', nombreAlReves);        // "ana"

// Paso 3: Creamos el usuario
const usuario = createUser(nombreProcesado, 28);

// Paso 4: Mostramos todo junto
console.log('\n--- Resumen del flujo ---');
console.log('Usuario creado:', usuario);
console.log('Operaciones matemáticas:', { suma, resta });
console.log('Transformaciones de texto:', { nombreOriginal, nombreProcesado, nombreAlReves });