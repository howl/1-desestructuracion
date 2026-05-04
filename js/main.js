/**
 * Ejercicio 1: Intercambio de valores usando desestructuración
 * Intercambia los valores de dos variables usando desestructuración.
 */
let a = 5, b = 10;

[b, a] = [a, b];

console.log(a); // 10
console.log(b); // 5

/**
 * Ejercicio 2: Obtener el segundo elemento de un array
 * Escribe una función que retorne el segundo elemento de un array.
 */
const segundoElemento = ([primero, segundo, tercero, cuarto]) => segundo;

console.log(segundoElemento([1, 2, 3, 4])); // 2

/**
 * Ejercicio 3: Desestructuración de un objeto con valores por defecto
 * Extrae la propiedad nombre de un objeto. Si no está presente, asigna el valor 'Desconocido'.
 */
const persona = { edad: 25 };

const { nombre = 'Desconocido', edad } = persona;

console.log(nombre); // 'Desconocido'
